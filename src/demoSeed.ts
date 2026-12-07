// Made-up attendance so the demo has something to show. Runs once per browser.
import { DEFAULT_STAFF, DEFAULT_SETTINGS } from './data/defaultStaff';
import { cafeDate } from './utils/cafeDay';

const KEY = 'mpdemo_seeded';

function seed() {
  const today = cafeDate();
  if (localStorage.getItem(KEY) === today) return;

  const [y, m, d] = today.split('-').map(Number);
  const punches: any[] = [];
  let id = 1;
  const add = (emp: number, date: string, type: string, minutes: number) => {
    const timestamp = new Date(Date.parse(`${date}T00:00:00+05:30`) + minutes * 60000).toISOString();
    punches.push({ id: id++, employee_id: emp, date, type, timestamp, lat: DEFAULT_SETTINGS.store_lat, lng: DEFAULT_SETTINGS.store_lng, accuracy: 12 });
  };

  for (let t = Date.UTC(y, m - 2, 1); t < Date.UTC(y, m - 1, d); t += 86400000) {
    const date = new Date(t).toISOString().slice(0, 10);
    const day = t / 86400000;
    DEFAULT_STAFF.forEach((e) => {
      const r = (day * 7 + e.id * 13) % 29;
      if (r === 0 || r === 11) return; // day off
      const start = 12 * 60 + (r % 9 === 4 ? 25 + r : r % 10); // sometimes late
      add(e.id, date, 'check_in', start);
      if (r % 7 !== 3) {
        add(e.id, date, 'start_break', 16 * 60);
        add(e.id, date, 'end_break', 19 * 60);
      }
      add(e.id, date, 'check_out', 23 * 60 + 40 + (r % 20));
    });
  }

  // Today: a few people are already in; the rest are free to try "Start Shift".
  const ist = new Date(Date.now() + 330 * 60000);
  const now = ist.getUTCHours() * 60 + ist.getUTCMinutes();
  [2, 3, 4, 5, 6].forEach((emp, i) => {
    const start = 12 * 60 + i * 4;
    if (now > start) add(emp, today, 'check_in', start);
  });

  Object.keys(localStorage).filter((k) => k.startsWith('mpdemo_')).forEach((k) => localStorage.removeItem(k));
  // api.ts clears punches once when this marker is missing, so set it first.
  localStorage.setItem('mpdemo_data_version', 'production-1');
  localStorage.setItem('mpdemo_punches_store', JSON.stringify(punches));
  localStorage.setItem(KEY, today);
}

try {
  seed();
} catch {}
