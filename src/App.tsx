import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';
import { NetworkProvider } from './context/NetworkContext';
import { StaffNamePicker } from './components/employee/StaffNamePicker';
import { EmployeeApp } from './components/employee/EmployeeApp';
import { OwnerDashboard } from './components/owner/OwnerDashboard';
import { OwnerPasswordModal } from './components/common/OwnerPasswordModal';

const AppContent: React.FC = () => {
  const { role, currentStaff, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAFAF8] flex flex-col items-center justify-center space-y-3">
        <div className="w-8 h-8 rounded-full border-2 border-[#0A0A0A] border-t-transparent animate-spin" />
        <p className="text-xs font-semibold text-[#6E6E6A]">
          Loading Meats &amp; Plants...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#0A0A0A] antialiased">
      <div className="bg-[#FFF1C2] text-[#5C4300] text-center text-xs font-semibold px-3 py-2 border-b border-[#E5C766]">
        DEMO ONLY · Sample staff and figures · Nothing is saved online · Owner password: demo
      </div>
      <div style={{ position: 'fixed', left: 8, bottom: 84, zIndex: 9999, pointerEvents: 'none' }} className="bg-[#0A0A0A]/80 text-white text-[10px] font-bold tracking-widest rounded-full px-2.5 py-1">
        DEMO
      </div>

      {/* Main App View: Owner Dashboard OR Staff Flow (Name Picker / Employee App) */}
      <div>
        {role === 'owner' ? (
          <OwnerDashboard />
        ) : !currentStaff ? (
          <div className="min-h-screen flex flex-col justify-start">
            <StaffNamePicker />
          </div>
        ) : (
          <EmployeeApp />
        )}
      </div>

      {/* Owner password sheet: mounted once so the Owner button works on every screen */}
      <OwnerPasswordModal />
    </div>
  );
};

export function App() {
  return (
    <LocationProvider>
      <NetworkProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </NetworkProvider>
    </LocationProvider>
  );
}

export default App;
