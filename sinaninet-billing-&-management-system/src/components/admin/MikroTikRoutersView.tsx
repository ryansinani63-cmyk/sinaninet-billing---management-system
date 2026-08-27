import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { MikroTikRouter } from '../../types';
import { 
  Cpu, 
  Plus, 
  Radio, 
  Activity, 
  CheckCircle2, 
  AlertTriangle, 
  RefreshCw, 
  Terminal, 
  Copy, 
  Sliders, 
  Server, 
  ShieldCheck, 
  DownloadCloud, 
  UploadCloud,
  Edit,
  Trash2,
  Lock,
  ExternalLink,
  Code
} from 'lucide-react';

export const MikroTikRoutersView: React.FC = () => {
  const { 
    scopedRouters, 
    addRouter, 
    updateRouter, 
    deleteRouter, 
    testRouterConnection, 
    rebootRouter, 
    hotspots, 
    currentHotspotId 
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingRouter, setEditingRouter] = useState<MikroTikRouter | null>(null);
  const [testResult, setTestResult] = useState<{ id: string; success: boolean; message: string } | null>(null);
  const [scriptModalRouter, setScriptModalRouter] = useState<MikroTikRouter | null>(null);
  const [copiedScript, setCopiedScript] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [hotspotId, setHotspotId] = useState(hotspots[0]?.id || 'hs_namwiwa');
  const [ip, setIp] = useState('192.168.88.1');
  const [apiPort, setApiPort] = useState(8728);
  const [winboxPort, setWinboxPort] = useState(8291);
  const [username, setUsername] = useState('sinaninet_api');
  const [password, setPassword] = useState('Sinani@MikroTik2026!');
  const [model, setModel] = useState('RB4011iGS+5HacQ2HnD');
  const [routerOsVer, setRouterOsVer] = useState('7.14.3');
  const [hotspotInterface, setHotspotInterface] = useState('ether2-hotspot');
  const [hotspotServerName, setHotspotServerName] = useState('hs-namwiwa');
  const [dnsName, setDnsName] = useState('login.sinaninet.ug');

  const openAdd = () => {
    setEditingRouter(null);
    setName('');
    setHotspotId(currentHotspotId === 'all' ? (hotspots[0]?.id || 'hs_namwiwa') : currentHotspotId);
    setIp('192.168.88.1');
    setApiPort(8728);
    setWinboxPort(8291);
    setUsername('sinaninet_api');
    setPassword('Sinani@MikroTik2026!');
    setModel('RB4011iGS+5HacQ2HnD');
    setRouterOsVer('7.14.3');
    setHotspotInterface('ether2-hotspot');
    setHotspotServerName('hs-server1');
    setDnsName('login.sinaninet.ug');
    setModalOpen(true);
  };

  const openEdit = (r: MikroTikRouter) => {
    setEditingRouter(r);
    setName(r.name);
    setHotspotId(r.hotspot_id);
    setIp(r.ip_address);
    setApiPort(r.api_port);
    setWinboxPort(r.winbox_port);
    setUsername(r.api_username);
    setPassword(r.api_password);
    setModel(r.model);
    setRouterOsVer(r.routeros_version);
    setHotspotInterface(r.hotspot_interface);
    setHotspotServerName(r.hotspot_server_name);
    setDnsName(r.dns_name);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !ip) return;

    if (editingRouter) {
      updateRouter(editingRouter.id, {
        name,
        hotspot_id: hotspotId,
        ip_address: ip,
        api_port: apiPort,
        winbox_port: winboxPort,
        api_username: username,
        api_password: password,
        model,
        routeros_version: routerOsVer,
        hotspot_interface: hotspotInterface,
        hotspot_server_name: hotspotServerName,
        dns_name: dnsName
      });
    } else {
      addRouter({
        name,
        hotspot_id: hotspotId,
        ip_address: ip,
        api_port: apiPort,
        winbox_port: winboxPort,
        api_username: username,
        api_password: password,
        model,
        routeros_version: routerOsVer,
        status: 'ONLINE',
        cpu_usage_percent: 18,
        memory_usage_percent: 34,
        disk_usage_percent: 12,
        uptime: '28d 14h 22m',
        total_active_sessions: 0,
        hotspot_interface: hotspotInterface,
        hotspot_server_name: hotspotServerName,
        dns_name: dnsName,
        rx_rate_mbps: 12.4,
        tx_rate_mbps: 3.2
      });
    }
    setModalOpen(false);
  };

  const handleTestConnection = (routerId: string) => {
    const res = testRouterConnection(routerId);
    setTestResult({ id: routerId, ...res });
    setTimeout(() => {
      setTestResult(null);
    }, 6000);
  };

  const generateMikroTikScript = (r: MikroTikRouter) => {
    return `# =========================================================
# SINANINET MIKROTIK ROUTEROS CONFIGURATION SCRIPT
# Hotspot Location: ${hotspots.find(h => h.id === r.hotspot_id)?.name || 'SinaniNet'}
# Router Model: ${r.model} (${r.ip_address})
# Generated for: SinaniNet Billing & Management System
# =========================================================

/system identity set name="SINANINET-${r.name.replace(/\s+/g, '-').toUpperCase()}"

# 1. Setup API Service with Secure Port
/ip service set api port=${r.api_port} disabled=no
/ip service set api-ssl disabled=yes
/ip service set winbox port=${r.winbox_port} disabled=no

# 2. Create Dedicated Billing API Admin User
/user group add name=sinani_api_grp policy=api,read,write,test,password,sensitive
/user add name="${r.api_username}" password="${r.api_password}" group=sinani_api_grp comment="SinaniNet SaaS Cloud Billing"

# 3. Configure Hotspot Server Profile & DNS Walled Garden
/ip hotspot profile
set [ find default=yes ] dns-name="${r.dns_name}" hotspot-address=${r.ip_address} html-directory=hotspot login-by=http-chap,http-pap rate-limit=100M/100M name=sinani_profile

# 4. Walled Garden Rules (Allow Mobile Money & Webhooks without login)
/ip hotspot walled-garden ip
add action=accept comment="SinaniNet SaaS Portal" dst-host="*.sinaninet.ug"
add action=accept comment="MTN Mobile Money Gateway" dst-host="*.mtnmomo.ug"
add action=accept comment="Airtel Money Gateway" dst-host="*.airtel.co.ug"
add action=accept comment="WhatsApp Support" dst-host="*.whatsapp.net"

# 5. Enable Hotspot Accounting & Syslog
/ip hotspot set [ find name="${r.hotspot_server_name}" ] profile=sinani_profile disabled=no
/system logging add topics=hotspot,account,info action=memory

# Finished! Router is ready for SinaniNet Cloud Synchronization.
`;
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <Cpu className="w-6 h-6 text-cyan-600" />
            <span>MikroTik RouterOS Infrastructure & Telemetry</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time RouterOS v7 API management (Port 8728), live CPU/RAM meters, bandwidth streaming, queue profiles, and Winbox setup scripts.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add MikroTik Router</span>
        </button>
      </div>

      {/* Routers List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {scopedRouters.map((router) => {
          const hs = hotspots.find(h => h.id === router.hotspot_id);
          const isTesting = testResult?.id === router.id;

          return (
            <div 
              key={router.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs space-y-5 hover:border-slate-300 transition-all"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-950 text-cyan-400 flex items-center justify-center font-mono font-black text-sm shadow-md">
                    <Server className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 font-['Outfit'] flex items-center gap-2">
                      <span>{router.name}</span>
                      <span className="text-[10px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-bold">
                        {router.model}
                      </span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5 font-medium">
                      Location: <strong className="text-cyan-800">{hs?.name || 'Unassigned'}</strong> • IP: <strong className="font-mono text-slate-700">{router.ip_address}</strong>
                    </p>
                  </div>
                </div>

                <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                  router.status === 'ONLINE' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${router.status === 'ONLINE' ? 'bg-emerald-500 animate-ping' : 'bg-rose-500'}`} />
                  {router.status}
                </span>
              </div>

              {/* Real-time Hardware Meters */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">CPU Load</span>
                  <div className="text-base font-black text-slate-900 font-['Outfit']">{router.cpu_usage_percent}%</div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className={`h-full ${router.cpu_usage_percent > 70 ? 'bg-rose-500' : 'bg-cyan-500'}`} style={{ width: `${router.cpu_usage_percent}%` }} />
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">RAM Usage</span>
                  <div className="text-base font-black text-slate-900 font-['Outfit']">{router.memory_usage_percent}%</div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: `${router.memory_usage_percent}%` }} />
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Storage Disk</span>
                  <div className="text-base font-black text-slate-900 font-['Outfit']">{router.disk_usage_percent}%</div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${router.disk_usage_percent}%` }} />
                  </div>
                </div>
              </div>

              {/* Bandwidth Streaming & Active Users */}
              <div className="p-3.5 rounded-xl bg-slate-900 text-white space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                    <span>Real-Time Traffic:</span>
                  </span>
                  <span className="font-bold text-white font-['Outfit']">
                    {router.total_active_sessions} Active Hotspot Users
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 text-[11px] flex items-center gap-1">
                      <DownloadCloud className="w-3.5 h-3.5 text-emerald-400" />
                      Rx Down:
                    </span>
                    <span className="font-mono font-bold text-emerald-400">{router.rx_rate_mbps.toFixed(1)} Mbps</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400 text-[11px] flex items-center gap-1">
                      <UploadCloud className="w-3.5 h-3.5 text-cyan-400" />
                      Tx Up:
                    </span>
                    <span className="font-mono font-bold text-cyan-400">{router.tx_rate_mbps.toFixed(1)} Mbps</span>
                  </div>
                </div>
              </div>

              {/* Router Specs Details */}
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-600 pt-1">
                <div>RouterOS: <strong className="text-slate-800">{router.routeros_version}</strong></div>
                <div>System Uptime: <strong className="text-slate-800 font-mono">{router.uptime}</strong></div>
                <div>API Port: <strong className="text-slate-800 font-mono">{router.api_port}</strong></div>
                <div>Winbox Port: <strong className="text-slate-800 font-mono">{router.winbox_port}</strong></div>
                <div>Hotspot Server: <strong className="text-cyan-800 font-mono">{router.hotspot_server_name}</strong></div>
                <div>DNS Name: <strong className="text-slate-800 font-mono">{router.dns_name}</strong></div>
              </div>

              {/* Test Result Toast */}
              {isTesting && (
                <div className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                  testResult.success ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
                }`}>
                  {testResult.success ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : <AlertTriangle className="w-4 h-4 text-rose-600" />}
                  <span className="font-medium">{testResult.message}</span>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleTestConnection(router.id)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs flex items-center gap-1.5 transition-colors"
                  >
                    <Activity className="w-3.5 h-3.5 text-cyan-600" />
                    <span>Test API Ping</span>
                  </button>

                  <button
                    onClick={() => setScriptModalRouter(router)}
                    className="px-3 py-1.5 rounded-lg bg-cyan-50 hover:bg-cyan-100 text-cyan-800 font-bold text-xs flex items-center gap-1.5 transition-colors border border-cyan-200"
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Winbox Script</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => openEdit(router)}
                    className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600"
                    title="Edit Router"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Reboot router "${router.name}"? Active users will temporarily disconnect for 45s.`)) {
                        rebootRouter(router.id);
                      }
                    }}
                    className="p-2 rounded-lg border border-slate-200 hover:bg-amber-50 text-amber-600"
                    title="Reboot Router"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Remove router "${router.name}" from system?`)) {
                        deleteRouter(router.id);
                      }
                    }}
                    className="p-2 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-600"
                    title="Delete Router"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Winbox Script Generator Modal */}
      {scriptModalRouter && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 text-slate-100 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-800 max-h-[85vh] flex flex-col justify-between">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white font-['Outfit'] flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-cyan-400" />
                  <span>RouterOS v7 Auto-Provisioning Script</span>
                </h3>
                <p className="text-xs text-slate-400">Target Router: {scriptModalRouter.name} ({scriptModalRouter.ip_address})</p>
              </div>
              <button onClick={() => setScriptModalRouter(null)} className="text-slate-400 hover:text-white font-bold p-1">✕</button>
            </div>

            <div className="my-4 flex-1 overflow-y-auto">
              <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-cyan-300 whitespace-pre-wrap select-all leading-relaxed custom-scrollbar">
                {generateMikroTikScript(scriptModalRouter)}
              </pre>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">
                Paste into RouterOS Winbox → Terminal and press Enter.
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(generateMikroTikScript(scriptModalRouter));
                    setCopiedScript(true);
                    setTimeout(() => setCopiedScript(false), 3000);
                  }}
                  className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center gap-2 shadow-xs"
                >
                  <Copy className="w-4 h-4" />
                  <span>{copiedScript ? 'Copied to Clipboard!' : 'Copy Script'}</span>
                </button>
                <button
                  onClick={() => setScriptModalRouter(null)}
                  className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 font-bold text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Router Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h2 className="text-xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-600" />
                <span>{editingRouter ? 'Edit Router Configuration' : 'Register MikroTik Router'}</span>
              </h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold p-1">✕</button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Router Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Namwiwa-Core-RB4011"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Hotspot Location Scope *</label>
                  <select
                    value={hotspotId}
                    onChange={(e) => setHotspotId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white"
                  >
                    {hotspots.map(h => (
                      <option key={h.id} value={h.id}>{h.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">IP Address *</label>
                  <input
                    type="text"
                    required
                    placeholder="192.168.88.1"
                    value={ip}
                    onChange={(e) => setIp(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">API Port (8728)</label>
                  <input
                    type="number"
                    value={apiPort}
                    onChange={(e) => setApiPort(parseInt(e.target.value) || 8728)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Winbox Port</label>
                  <input
                    type="number"
                    value={winboxPort}
                    onChange={(e) => setWinboxPort(parseInt(e.target.value) || 8291)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">API Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">API Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Hardware Model</label>
                  <input
                    type="text"
                    placeholder="RB4011 / CCR2004 / hEX"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">RouterOS Version</label>
                  <input
                    type="text"
                    value={routerOsVer}
                    onChange={(e) => setRouterOsVer(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Hotspot Server Name</label>
                  <input
                    type="text"
                    placeholder="hs-namwiwa"
                    value={hotspotServerName}
                    onChange={(e) => setHotspotServerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">DNS Hostname</label>
                  <input
                    type="text"
                    placeholder="login.sinaninet.ug"
                    value={dnsName}
                    onChange={(e) => setDnsName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs shadow-xs"
                >
                  {editingRouter ? 'Save Router' : 'Connect Router'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
