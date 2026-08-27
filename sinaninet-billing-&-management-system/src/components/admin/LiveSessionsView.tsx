import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Activity, 
  Search, 
  Radio, 
  LogOut, 
  ShieldAlert, 
  DownloadCloud, 
  UploadCloud, 
  Clock, 
  Laptop, 
  Smartphone, 
  Wifi, 
  RefreshCw,
  Zap,
  CheckCircle2
} from 'lucide-react';

export const LiveSessionsView: React.FC = () => {
  const { 
    scopedSessions, 
    disconnectSession, 
    hotspots, 
    currentHotspotId,
    scopedRouters 
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [disconnectToast, setDisconnectToast] = useState<string | null>(null);

  const filteredSessions = scopedSessions.filter(s => {
    return s.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
           s.mac_address.toLowerCase().includes(searchTerm.toLowerCase()) ||
           s.ip_address.includes(searchTerm) ||
           (s.customer_name && s.customer_name.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  const totalDown = scopedSessions.reduce((sum, s) => sum + s.download_mb, 0);
  const totalUp = scopedSessions.reduce((sum, s) => sum + s.upload_mb, 0);

  const handleDisconnect = (sessionId: string, username: string) => {
    disconnectSession(sessionId);
    setDisconnectToast(`User ${username} disconnected from MikroTik router.`);
    setTimeout(() => setDisconnectToast(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <Activity className="w-6 h-6 text-cyan-600" />
            <span>Live Hotspot Sessions Monitor</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time active connections authenticated via MikroTik `/ip hotspot active` with live bandwidth streaming.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>{scopedSessions.length} Online Connected</span>
          </span>
        </div>
      </div>

      {/* Aggregate Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Active Downlink</span>
            <p className="text-xl font-black text-emerald-600 font-['Outfit'] mt-0.5">{totalDown.toFixed(1)} MB</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <DownloadCloud className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Total Active Uplink</span>
            <p className="text-xl font-black text-cyan-600 font-['Outfit'] mt-0.5">{totalUp.toFixed(1)} MB</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
            <UploadCloud className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Average Session Uptime</span>
            <p className="text-xl font-black text-slate-900 font-['Outfit'] mt-0.5">
              {scopedSessions.length > 0 ? `${Math.floor(scopedSessions.reduce((sum, s) => sum + s.uptime_seconds, 0) / (scopedSessions.length * 60))} mins` : '0 min'}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Disconnect Toast */}
      {disconnectToast && (
        <div className="p-3.5 rounded-xl bg-slate-900 text-cyan-300 text-xs font-bold flex items-center gap-2 shadow-lg border border-slate-800 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{disconnectToast}</span>
        </div>
      )}

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by voucher username, MAC address, IP address, or customer name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:border-cyan-600 focus:outline-hidden"
          />
        </div>
      </div>

      {/* Live Sessions Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Voucher / Username</th>
                <th className="p-3.5">Device & Customer</th>
                <th className="p-3.5">IP & MAC Address</th>
                <th className="p-3.5">Hotspot Location</th>
                <th className="p-3.5">Data Transferred</th>
                <th className="p-3.5">Session Uptime</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredSessions.length > 0 ? (
                filteredSessions.map((s) => {
                  const hs = hotspots.find(h => h.id === s.hotspot_id);
                  const isPhone = s.device_info.toLowerCase().includes('phone') || s.device_info.toLowerCase().includes('android') || s.device_info.toLowerCase().includes('iphone');

                  return (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="p-3.5">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                            {s.username}
                          </span>
                        </div>
                      </td>

                      <td className="p-3.5">
                        <div className="flex items-center gap-2">
                          {isPhone ? <Smartphone className="w-4 h-4 text-slate-400" /> : <Laptop className="w-4 h-4 text-slate-400" />}
                          <div>
                            <div className="font-bold text-slate-800">{s.customer_name || s.device_info}</div>
                            <div className="text-[10px] text-slate-400">{s.device_info}</div>
                          </div>
                        </div>
                      </td>

                      <td className="p-3.5 font-mono text-[11px]">
                        <div className="font-bold text-slate-800">{s.ip_address}</div>
                        <div className="text-slate-400">{s.mac_address}</div>
                      </td>

                      <td className="p-3.5 text-slate-600 font-semibold">
                        {hs?.name || 'All Hotspots'}
                      </td>

                      <td className="p-3.5">
                        <div className="space-y-0.5">
                          <div className="text-emerald-600 font-bold flex items-center gap-1">
                            <DownloadCloud className="w-3 h-3" />
                            <span>{s.download_mb.toFixed(1)} MB</span>
                          </div>
                          <div className="text-cyan-600 font-bold flex items-center gap-1 text-[11px]">
                            <UploadCloud className="w-3 h-3" />
                            <span>{s.upload_mb.toFixed(1)} MB</span>
                          </div>
                        </div>
                      </td>

                      <td className="p-3.5 text-slate-700 font-mono">
                        {Math.floor(s.uptime_seconds / 3600)}h {Math.floor((s.uptime_seconds % 3600) / 60)}m {s.uptime_seconds % 60}s
                      </td>

                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleDisconnect(s.id, s.username)}
                            className="px-2.5 py-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-700 font-bold text-xs flex items-center gap-1 transition-colors"
                            title="Force Disconnect user from MikroTik"
                          >
                            <LogOut className="w-3.5 h-3.5" />
                            <span>Disconnect</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    No active sessions found at this moment.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
