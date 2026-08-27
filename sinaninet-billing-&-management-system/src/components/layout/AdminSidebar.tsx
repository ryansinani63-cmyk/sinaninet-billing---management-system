import React from 'react';
import { useApp, AdminViewType } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  MapPin, 
  Cpu, 
  Activity, 
  Package, 
  Ticket, 
  Users, 
  CalendarClock, 
  CreditCard, 
  Receipt, 
  BarChart3, 
  Globe, 
  ShieldCheck, 
  FileText, 
  Settings, 
  Database, 
  Code2, 
  Wifi, 
  ChevronRight,
  Radio
} from 'lucide-react';

export const AdminSidebar: React.FC = () => {
  const { adminView, setAdminView, currentUser, hasPermission, currentHotspotId, hotspots, setSelectedHotspotForPortal, setAppMode } = useApp();

  interface NavItem {
    id: AdminViewType;
    label: string;
    icon: React.ElementType;
    module: string;
    badge?: string;
  }

  interface NavGroup {
    title: string;
    items: NavItem[];
  }

  const navGroups: NavGroup[] = [
    {
      title: 'OVERVIEW',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, module: 'dashboard' },
      ]
    },
    {
      title: 'NETWORK & HOTSPOTS',
      items: [
        { id: 'hotspots', label: 'Hotspot Locations', icon: MapPin, module: 'hotspots', badge: `${hotspots.length}` },
        { id: 'routers', label: 'MikroTik Routers', icon: Cpu, module: 'routers' },
        { id: 'sessions', label: 'Live Sessions Monitor', icon: Activity, module: 'sessions' },
      ]
    },
    {
      title: 'BILLING & VOUCHERS',
      items: [
        { id: 'packages', label: 'Internet Packages', icon: Package, module: 'packages' },
        { id: 'vouchers', label: 'Vouchers & POS Print', icon: Ticket, module: 'vouchers' },
        { id: 'customers', label: 'Customers', icon: Users, module: 'customers' },
        { id: 'subscriptions', label: 'Subscriptions', icon: CalendarClock, module: 'subscriptions' },
        { id: 'payments', label: 'Payments & Transactions', icon: CreditCard, module: 'payments' },
        { id: 'expenses', label: 'Expense Tracker', icon: Receipt, module: 'expenses' },
      ]
    },
    {
      title: 'ANALYTICS',
      items: [
        { id: 'reports', label: 'Financial Reports', icon: BarChart3, module: 'reports' },
      ]
    },
    {
      title: 'ADMINISTRATION',
      items: [
        { id: 'website_cms', label: 'Public Website CMS', icon: Globe, module: 'website_cms' },
        { id: 'users_roles', label: 'Staff & RBAC Roles', icon: ShieldCheck, module: 'users_roles' },
        { id: 'audit_logs', label: 'Security Audit Logs', icon: FileText, module: 'audit_logs' },
        { id: 'settings', label: 'System Settings', icon: Settings, module: 'settings' },
        { id: 'backup_restore', label: 'Database Backup', icon: Database, module: 'backup_restore' },
        { id: 'source_code', label: 'PHP / MySQL Engine', icon: Code2, module: 'source_code', badge: 'XAMPP' },
      ]
    }
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 border-r border-slate-800 select-none min-h-screen">
      {/* Brand Header */}
      <div className="h-16 px-5 flex items-center gap-3 border-b border-slate-800/80 bg-slate-950/40">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md shadow-cyan-500/20">
          <Wifi className="w-5 h-5 stroke-[2.5]" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="text-lg font-black text-white tracking-tight font-['Outfit']">SINANI<span className="text-cyan-400">NET</span></span>
            <span className="text-[9px] uppercase font-bold tracking-widest bg-cyan-950 text-cyan-400 border border-cyan-800 px-1 py-0.2 rounded">SaaS</span>
          </div>
          <p className="text-[10px] text-slate-400 font-medium">ISP Hotspot Billing v1.0</p>
        </div>
      </div>

      {/* Navigation Links with Permission Scoping */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5 custom-scrollbar">
        {navGroups.map((group) => {
          // Filter items based on RBAC permissions
          const visibleItems = group.items.filter(item => hasPermission(item.module, 'read'));
          if (visibleItems.length === 0) return null;

          return (
            <div key={group.title} className="space-y-1">
              <div className="px-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-300">
                {group.title}
              </div>
              <div className="space-y-0.5 mt-1">
                {visibleItems.map((item) => {
                  const isActive = adminView === item.id;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      id={`admin-nav-${item.id}`}
                      onClick={() => setAdminView(item.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold rounded-lg transition-all duration-150 ${
                        isActive
                          ? 'bg-cyan-600 text-white shadow-md shadow-cyan-900/40 font-bold'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge && (
                        <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-md ${
                          isActive 
                            ? 'bg-cyan-700 text-cyan-100' 
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Active Hotspot Status Footer */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/60">
        <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs">
          <div className="flex items-center justify-between text-[11px] mb-1">
            <span className="text-slate-400 font-medium">Current Scope:</span>
            <span className="flex items-center gap-1 text-emerald-400 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Live
            </span>
          </div>
          <p className="font-bold text-white truncate text-xs">
            {currentHotspotId === 'all' ? 'All Hotspot Networks' : (hotspots.find(h => h.id === currentHotspotId)?.name || currentHotspotId)}
          </p>
          <div className="mt-2 pt-2 border-t border-slate-800 flex items-center justify-between">
            <button
              onClick={() => {
                setSelectedHotspotForPortal(currentHotspotId === 'all' ? (hotspots[0]?.id || 'hs_namwiwa') : currentHotspotId);
                setAppMode('portal');
              }}
              className="text-[10px] text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1"
            >
              <Radio className="w-3 h-3" />
              <span>Test Hotspot Portal</span>
            </button>
            <span className="text-[10px] text-slate-300">UGX / MikroTik</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
