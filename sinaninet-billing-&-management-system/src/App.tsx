import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { PublicNavbar } from './components/layout/PublicNavbar';
import { PublicFooter } from './components/layout/PublicFooter';
import { AdminNavbar } from './components/layout/AdminNavbar';
import { AdminSidebar } from './components/layout/AdminSidebar';

// Public Pages
import { HomePage } from './components/public/HomePage';
import { PackagesPage } from './components/public/PackagesPage';
import { CaptivePortalPage } from './components/public/CaptivePortalPage';
import { ServicesPage } from './components/public/ServicesPage';
import { CoveragePage } from './components/public/CoveragePage';
import { ContactPage } from './components/public/ContactPage';
import { GetStartedModal } from './components/auth/GetStartedModal';

// Admin Views
import { DashboardView } from './components/admin/DashboardView';
import { HotspotsView } from './components/admin/HotspotsView';
import { MikroTikRoutersView } from './components/admin/MikroTikRoutersView';
import { PackagesView } from './components/admin/PackagesView';
import { VouchersView } from './components/admin/VouchersView';
import { CustomersView } from './components/admin/CustomersView';
import { SubscriptionsView } from './components/admin/SubscriptionsView';
import { LiveSessionsView } from './components/admin/LiveSessionsView';
import { PaymentsView } from './components/admin/PaymentsView';
import { ExpensesView } from './components/admin/ExpensesView';
import { ReportsView } from './components/admin/ReportsView';
import { WebsiteCMSView } from './components/admin/WebsiteCMSView';
import { UsersRolesView } from './components/admin/UsersRolesView';
import { AuditLogsView } from './components/admin/AuditLogsView';
import { SystemSettingsView } from './components/admin/SystemSettingsView';
import { BackupRestoreView } from './components/admin/BackupRestoreView';
import { SourceCodeExportView } from './components/admin/SourceCodeExportView';

const MainAppContent: React.FC = () => {
  const { appMode, publicView, adminView, setAppMode, setPublicView } = useApp();
  const [adminSidebarOpen, setAdminSidebarOpen] = useState(false);

  // 1. CAPTIVE PORTAL ONLY MODE
  if (appMode === 'portal') {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col justify-between">
        <div className="bg-slate-950 border-b border-slate-800 p-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-cyan-500 text-slate-950 font-black flex items-center justify-center font-['Outfit']">
                SN
              </div>
              <span className="font-['Outfit'] font-black text-white text-base tracking-tight">
                SinaniNet Captive Portal
              </span>
            </div>
            <button
              onClick={() => {
                setAppMode('public');
                setPublicView('home');
              }}
              className="px-3.5 py-1.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold text-xs transition-colors"
            >
              ← Back to Main Website
            </button>
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center p-4">
          <CaptivePortalPage />
        </div>

        <div className="text-center py-4 text-xs text-slate-500 bg-slate-950 border-t border-slate-800">
          SinaniNet High-Speed Hotspot Authentication Gateway • +256 702 061 763
        </div>
      </div>
    );
  }

  // 2. ADMIN SAAS DASHBOARD MODE
  if (appMode === 'admin') {
    return (
      <div className="min-h-screen bg-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
        {/* Admin Navigation Bar */}
        <AdminNavbar onToggleSidebar={() => setAdminSidebarOpen(!adminSidebarOpen)} />

        <div className="flex-1 flex overflow-hidden">
          {/* Admin Sidebar */}
          <AdminSidebar 
            isOpen={adminSidebarOpen} 
            onClose={() => setAdminSidebarOpen(false)} 
          />

          {/* Main Admin Content Stage */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar">
            <div className="max-w-7xl mx-auto space-y-6">
              {adminView === 'dashboard' && <DashboardView />}
              {adminView === 'hotspots' && <HotspotsView />}
              {adminView === 'routers' && <MikroTikRoutersView />}
              {adminView === 'packages' && <PackagesView />}
              {adminView === 'vouchers' && <VouchersView />}
              {adminView === 'customers' && <CustomersView />}
              {adminView === 'subscriptions' && <SubscriptionsView />}
              {adminView === 'sessions' && <LiveSessionsView />}
              {adminView === 'payments' && <PaymentsView />}
              {adminView === 'expenses' && <ExpensesView />}
              {adminView === 'reports' && <ReportsView />}
              {adminView === 'website_cms' && <WebsiteCMSView />}
              {adminView === 'users_roles' && <UsersRolesView />}
              {adminView === 'audit_logs' && <AuditLogsView />}
              {adminView === 'system_settings' && <SystemSettingsView />}
              {adminView === 'backup_restore' && <BackupRestoreView />}
              {adminView === 'source_code' && <SourceCodeExportView />}
            </div>
          </main>
        </div>
      </div>
    );
  }

  // 3. PUBLIC ISP PORTAL MODE
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Public Header */}
      <PublicNavbar />

      {/* Public Main Body */}
      <main className="flex-1">
        {publicView === 'home' && <HomePage />}
        {publicView === 'packages' && <PackagesPage />}
        {publicView === 'portal' && (
          <div className="py-12 bg-slate-900">
            <CaptivePortalPage />
          </div>
        )}
        {publicView === 'services' && <ServicesPage />}
        {(publicView === 'coverage' || publicView === 'hotspots') && <CoveragePage />}
        {publicView === 'contact' && <ContactPage />}
      </main>

      {/* Public Footer */}
      <PublicFooter />

      {/* Global Client & Staff Registration / Login Modal */}
      <GetStartedModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
