import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Wifi, 
  Building2, 
  ChevronDown, 
  Bell, 
  UserCheck, 
  ExternalLink, 
  Radio, 
  LogOut, 
  PlusCircle, 
  Check, 
  Clock, 
  ShieldAlert, 
  Search,
  ShoppingCart,
  Layers
} from 'lucide-react';
import { UserRole } from '../../types';

interface AdminNavbarProps {
  onOpenQuickPOS?: () => void;
}

export const AdminNavbar: React.FC<AdminNavbarProps> = ({ onOpenQuickPOS }) => {
  const { 
    currentUser, 
    users, 
    loginAsUser, 
    logout, 
    currentHotspotId, 
    setCurrentHotspotId, 
    hotspots, 
    notifications, 
    markNotificationRead, 
    markAllNotificationsRead,
    setAppMode,
    setSelectedHotspotForPortal,
    setAdminView
  } = useApp();

  const [hotspotDropdownOpen, setHotspotDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const unreadNotifs = notifications.filter(n => !n.read);
  const currentHotspotObj = hotspots.find(h => h.id === currentHotspotId);

  // Determine allowed hotspots for current user
  const allowedHotspots = currentUser.assigned_hotspots.includes('all') || currentUser.role === 'SUPER_ADMIN'
    ? hotspots
    : hotspots.filter(h => currentUser.assigned_hotspots.includes(h.id));

  const roleBadges: Record<UserRole, { label: string; color: string }> = {
    SUPER_ADMIN: { label: 'Super Admin', color: 'bg-purple-100 text-purple-800 border-purple-200' },
    HOTSPOT_ADMIN: { label: 'Hotspot Admin', color: 'bg-blue-100 text-blue-800 border-blue-200' },
    HOTSPOT_MANAGER: { label: 'Hotspot Manager', color: 'bg-cyan-100 text-cyan-800 border-cyan-200' },
    OPERATOR: { label: 'Operator / POS', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    POS_CASHIER: { label: 'POS Cashier', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    TECHNICIAN: { label: 'Technician / NOC', color: 'bg-amber-100 text-amber-800 border-amber-200' },
    FIELD_TECHNICIAN: { label: 'Field Technician', color: 'bg-amber-100 text-amber-800 border-amber-200' },
    ACCOUNTANT: { label: 'Accountant', color: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
    RESELLER_AGENT: { label: 'Reseller Agent', color: 'bg-amber-100 text-amber-800 border-amber-200' },
    CUSTOMER: { label: 'Client / Subscriber', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    CLIENT: { label: 'Client / Subscriber', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
    VIEWER: { label: 'Viewer (Read-only)', color: 'bg-slate-100 text-slate-700 border-slate-200' },
    READ_ONLY_AUDITOR: { label: 'Auditor (Read-only)', color: 'bg-slate-100 text-slate-700 border-slate-200' }
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-40 shadow-2xs">
      {/* Left: Hotspot Switcher (CRITICAL REQUIREMENT) */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block -mb-0.5">
            Active Hotspot Scope:
          </label>
          <button
            id="admin-hotspot-switcher-btn"
            onClick={() => {
              setHotspotDropdownOpen(!hotspotDropdownOpen);
              setUserDropdownOpen(false);
              setNotifDropdownOpen(false);
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-300 hover:border-cyan-500 bg-slate-50 hover:bg-white text-slate-900 font-bold text-sm transition-colors shadow-2xs group"
          >
            <div className={`w-2.5 h-2.5 rounded-full ${currentHotspotId === 'all' ? 'bg-cyan-500 ring-4 ring-cyan-100' : 'bg-emerald-500 ring-4 ring-emerald-100'}`} />
            <span className="font-['Outfit'] font-bold truncate max-w-[140px] sm:max-w-[200px]">
              {currentHotspotId === 'all' ? '🌐 All Hotspots (Consolidated)' : currentHotspotObj?.name || 'Selected Hotspot'}
            </span>
            <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-transform" />
          </button>

          {/* Hotspot Dropdown */}
          {hotspotDropdownOpen && (
            <div className="absolute left-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3 py-1.5 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 flex items-center justify-between">
                <span>Select Hotspot Location</span>
                <span className="text-[10px] lowercase font-normal text-slate-400">Strict Data Scoping</span>
              </div>

              {(currentUser.assigned_hotspots.includes('all') || currentUser.role === 'SUPER_ADMIN') && (
                <button
                  id="hotspot-select-all"
                  onClick={() => {
                    setCurrentHotspotId('all');
                    setHotspotDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 text-sm flex items-center justify-between hover:bg-cyan-50 transition-colors ${
                    currentHotspotId === 'all' ? 'bg-cyan-50 text-cyan-900 font-bold' : 'text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Layers className="w-4 h-4 text-cyan-600" />
                    <div>
                      <div className="font-semibold">All Hotspots (Consolidated)</div>
                      <div className="text-xs text-slate-500">View aggregate revenue, vouchers & routers</div>
                    </div>
                  </div>
                  {currentHotspotId === 'all' && <Check className="w-4 h-4 text-cyan-600" />}
                </button>
              )}

              <div className="border-t border-slate-100 my-1"></div>

              {allowedHotspots.map((hs) => {
                const isSelected = currentHotspotId === hs.id;
                return (
                  <button
                    key={hs.id}
                    id={`hotspot-select-${hs.id}`}
                    onClick={() => {
                      setCurrentHotspotId(hs.id);
                      setHotspotDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-2.5 text-sm flex items-center justify-between hover:bg-slate-50 transition-colors ${
                      isSelected ? 'bg-cyan-50/80 text-cyan-900 font-bold' : 'text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`w-2.5 h-2.5 rounded-full ${hs.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      <div>
                        <div className="font-semibold">{hs.name}</div>
                        <div className="text-xs text-slate-500">{hs.district} • {hs.location}</div>
                      </div>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-cyan-600" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick POS Voucher Button for Operators & Admins */}
        <button
          id="quick-pos-voucher-btn"
          onClick={() => {
            setAdminView('vouchers');
            if (onOpenQuickPOS) onOpenQuickPOS();
          }}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors"
        >
          <ShoppingCart className="w-3.5 h-3.5" />
          <span>Quick Voucher POS</span>
        </button>
      </div>

      {/* Right Controls: Portal Link, Public Site, Notifications & User Switcher */}
      <div className="flex items-center gap-3">
        {/* Captive Portal Test Shortcut */}
        <button
          id="header-test-portal-btn"
          onClick={() => {
            setSelectedHotspotForPortal(currentHotspotId === 'all' ? (hotspots[0]?.id || 'hs_namwiwa') : currentHotspotId);
            setAppMode('portal');
          }}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-50 hover:bg-cyan-100 text-cyan-800 text-xs font-bold border border-cyan-200 transition-colors"
          title="Preview captive login page for currently active hotspot"
        >
          <Radio className="w-3.5 h-3.5 text-cyan-600" />
          <span>WiFi Captive Portal</span>
        </button>

        {/* Public Website Button */}
        <button
          id="header-view-website-btn"
          onClick={() => setAppMode('public')}
          className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 text-xs font-semibold border border-slate-200 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>Public Website</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            id="admin-notifications-btn"
            onClick={() => {
              setNotifDropdownOpen(!notifDropdownOpen);
              setHotspotDropdownOpen(false);
              setUserDropdownOpen(false);
            }}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 relative transition-colors"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadNotifs.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                {unreadNotifs.length}
              </span>
            )}
          </button>

          {notifDropdownOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-2xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-4 py-2.5 border-b border-slate-100 flex items-center justify-between">
                <div className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <span>Notifications</span>
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-semibold">{notifications.length}</span>
                </div>
                {unreadNotifs.length > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-xs text-cyan-600 hover:text-cyan-700 font-semibold"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500">No notifications</div>
                ) : (
                  notifications.map((n) => (
                    <div 
                      key={n.id} 
                      onClick={() => markNotificationRead(n.id)}
                      className={`p-3 text-xs hover:bg-slate-50 cursor-pointer transition-colors ${!n.read ? 'bg-cyan-50/40' : ''}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-bold text-slate-800">{n.title}</div>
                        <span className="text-[10px] text-slate-400 whitespace-nowrap">{n.created_at.split(' ')[1] || n.created_at}</span>
                      </div>
                      <p className="text-slate-600 mt-0.5">{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Profile & RBAC Switcher */}
        <div className="relative">
          <button
            id="admin-user-profile-btn"
            onClick={() => {
              setUserDropdownOpen(!userDropdownOpen);
              setHotspotDropdownOpen(false);
              setNotifDropdownOpen(false);
            }}
            className="flex items-center gap-2.5 p-1.5 pl-2 pr-3 rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-600 to-blue-700 text-white font-bold flex items-center justify-center text-xs shadow-xs">
              {currentUser.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-xs font-bold text-slate-900 leading-tight">{currentUser.name}</div>
              <div className="text-[10px] text-slate-500 font-medium">{roleBadges[currentUser.role]?.label || currentUser.role}</div>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {userDropdownOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-4 py-3 border-b border-slate-100">
                <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">Logged In As</p>
                <p className="text-sm font-bold text-slate-900">{currentUser.name}</p>
                <p className="text-xs text-slate-500">{currentUser.email}</p>
                <div className="mt-2">
                  <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded border ${roleBadges[currentUser.role]?.color}`}>
                    {roleBadges[currentUser.role]?.label}
                  </span>
                </div>
              </div>

              {/* RBAC Role Switcher (Allows testing all 6 user roles in demo) */}
              <div className="px-3 py-2 bg-slate-50/80 border-b border-slate-100">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
                  <UserCheck className="w-3 h-3 text-cyan-600" />
                  <span>Switch Role / User Demo:</span>
                </p>
                <div className="space-y-1">
                  {users.map(u => (
                    <button
                      key={u.id}
                      onClick={() => {
                        loginAsUser(u.id);
                        setUserDropdownOpen(false);
                      }}
                      className={`w-full text-left px-2 py-1.5 rounded text-xs flex items-center justify-between transition-colors ${
                        currentUser.id === u.id ? 'bg-cyan-100 text-cyan-900 font-bold' : 'text-slate-700 hover:bg-white'
                      }`}
                    >
                      <div className="truncate">
                        <span className="font-semibold">{u.name}</span>
                        <span className="text-[10px] text-slate-500 block">{roleBadges[u.role]?.label}</span>
                      </div>
                      {currentUser.id === u.id && <Check className="w-3.5 h-3.5 text-cyan-600 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-2">
                <button
                  onClick={logout}
                  className="w-full px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out to Public Portal</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
