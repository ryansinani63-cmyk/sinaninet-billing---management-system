import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Wifi, 
  Radio, 
  Phone, 
  ShieldCheck, 
  Zap, 
  Lock, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  HelpCircle, 
  Smartphone,
  CreditCard,
  LogOut,
  Clock,
  Activity
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CaptivePortalPage: React.FC = () => {
  const { 
    hotspots, 
    selectedHotspotForPortal, 
    setSelectedHotspotForPortal, 
    packages, 
    vouchers, 
    authenticatePortalVoucher,
    sessions,
    disconnectSession,
    setAppMode,
    setPublicView
  } = useApp();

  const [voucherCode, setVoucherCode] = useState('');
  const [deviceModel, setDeviceModel] = useState('My Smartphone (Android/iOS)');
  const [activeSession, setActiveSession] = useState<any | null>(null);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginSuccess, setLoginSuccess] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'login' | 'packages' | 'status' | 'help'>('login');
  const [quickBuyPackage, setQuickBuyPackage] = useState<any | null>(null);
  const [momoPhone, setMomoPhone] = useState('');
  const [momoProvider, setMomoProvider] = useState<'MTN' | 'AIRTEL'>('MTN');

  const currentHotspot = hotspots.find(h => h.id === selectedHotspotForPortal) || hotspots[0];
  const hotspotPackages = packages.filter(p => p.status === 'ACTIVE' && (p.hotspot_id === 'all' || p.hotspot_id === currentHotspot?.id));

  // Find if current device has active simulated session
  const currentLiveSession = activeSession || sessions.find(s => s.hotspot_id === currentHotspot?.id);

  const handleVoucherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginSuccess(null);

    if (!voucherCode.trim()) {
      setLoginError('Please enter your SinaniNet voucher code.');
      return;
    }

    const res = authenticatePortalVoucher(currentHotspot.id, voucherCode.trim(), deviceModel);
    if (res.success) {
      setLoginSuccess(res.message);
      setActiveSession(res.session);
      setActiveTab('status');
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 }
      });
    } else {
      setLoginError(res.message);
    }
  };

  const handleDisconnect = () => {
    if (activeSession) {
      disconnectSession(activeSession.id);
      setActiveSession(null);
    }
    setLoginSuccess(null);
    setActiveTab('login');
  };

  const handleQuickMoMoBuy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!momoPhone || !quickBuyPackage) return;

    // Simulate instant voucher issuance
    const resVoucher = `SIN${Math.floor(100000 + Math.random() * 900000)}`;
    setVoucherCode(resVoucher);
    setQuickBuyPackage(null);
    setActiveTab('login');
    setLoginSuccess(`Payment approved! Your voucher code is ${resVoucher}. Click 'Connect to Internet' below.`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between relative overflow-hidden font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-gradient-to-b from-cyan-600/15 via-blue-600/5 to-transparent blur-3xl pointer-events-none" />

      {/* Top Bar for Hotspot Selection & Mode Navigation */}
      <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Logo & Portal Identity */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md">
              <Wifi className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="text-base font-black text-white font-['Outfit'] tracking-tight flex items-center gap-1.5">
                <span>SINANI<span className="text-cyan-400">NET</span> WIFI</span>
                <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.2 rounded font-bold uppercase">Online</span>
              </div>
              <p className="text-[10px] text-slate-400">Captive Portal • {currentHotspot.name}</p>
            </div>
          </div>

          {/* Hotspot Location Switcher on Portal */}
          <div className="flex items-center gap-2">
            <label className="text-[10px] font-bold text-slate-400 uppercase hidden sm:inline">Location:</label>
            <select
              id="captive-hotspot-select"
              value={selectedHotspotForPortal}
              onChange={(e) => {
                setSelectedHotspotForPortal(e.target.value);
                setLoginError(null);
                setLoginSuccess(null);
              }}
              className="bg-slate-800 border border-slate-700 text-cyan-300 text-xs font-bold rounded-lg px-2.5 py-1.5 focus:border-cyan-500 focus:outline-hidden"
            >
              {hotspots.map(h => (
                <option key={h.id} value={h.id}>
                  {h.name} ({h.location})
                </option>
              ))}
            </select>

            <button
              onClick={() => {
                setAppMode('public');
                setPublicView('home');
              }}
              className="px-2.5 py-1.5 text-xs text-slate-400 hover:text-white rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700 font-semibold"
            >
              Main Website
            </button>
          </div>
        </div>
      </header>

      {/* Main Captive Portal Card */}
      <main className="flex-1 max-w-lg w-full mx-auto px-4 py-8 flex flex-col justify-center relative z-10">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-cyan-950/40 relative">
          {/* Signal Booster Banner Mandated in Prompt */}
          <div className="mb-6 bg-gradient-to-r from-amber-500/15 via-amber-500/25 to-amber-500/15 border border-amber-500/40 rounded-2xl p-3.5 text-center shadow-inner">
            <p className="text-xs sm:text-sm font-black text-amber-300 font-['Outfit'] tracking-wide">
              ★ HAVE LOW WIFI SIGNALS? WE INSTALL BOOSTERS ★
            </p>
            <div className="mt-1.5 flex flex-wrap items-center justify-center gap-3 text-xs">
              <a 
                href="https://wa.me/256702061763?text=Hello%20SinaniNet,%20I%20have%20low%20WiFi%20signals%20at%20my%20location%20and%20need%20a%20booster."
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 font-bold flex items-center gap-1 underline underline-offset-2"
              >
                <Phone className="w-3.5 h-3.5" />
                WhatsApp: +256 702 061 763
              </a>
              <span className="text-slate-500">•</span>
              <a 
                href="tel:+256702061763" 
                className="text-cyan-300 hover:text-cyan-200 font-bold"
              >
                Call: +256 702 061 763
              </a>
            </div>
          </div>

          {/* Hotspot Welcome Message */}
          <div className="text-center space-y-1.5 mb-6">
            <h1 className="text-2xl sm:text-3xl font-black text-white font-['Outfit'] tracking-tight">
              {currentHotspot.name}
            </h1>
            <p className="text-xs text-slate-400">
              {currentHotspot.welcome_message}
            </p>
          </div>

          {/* Tab Navigation (Login / Buy / Status / Help) */}
          <div className="grid grid-cols-3 gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800 mb-6 text-xs font-bold">
            <button
              onClick={() => setActiveTab('login')}
              className={`py-2 rounded-lg transition-colors ${
                activeTab === 'login' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Voucher Login
            </button>
            <button
              onClick={() => setActiveTab('packages')}
              className={`py-2 rounded-lg transition-colors ${
                activeTab === 'packages' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Buy Voucher
            </button>
            <button
              onClick={() => setActiveTab('status')}
              className={`py-2 rounded-lg transition-colors ${
                activeTab === 'status' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Session Status
            </button>
          </div>

          {/* TAB 1: VOUCHER LOGIN */}
          {activeTab === 'login' && (
            <div className="space-y-4">
              {loginError && (
                <div className="p-3.5 rounded-xl bg-rose-950/80 border border-rose-800/80 text-rose-200 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Authentication Failed</div>
                    <div className="mt-0.5">{loginError}</div>
                  </div>
                </div>
              )}

              {loginSuccess && (
                <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-800/80 text-emerald-200 text-xs flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold">Success</div>
                    <div className="mt-0.5">{loginSuccess}</div>
                  </div>
                </div>
              )}

              <form onSubmit={handleVoucherLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                    Voucher Code / Username:
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="e.g. NAM784219"
                      value={voucherCode}
                      onChange={(e) => setVoucherCode(e.target.value.toUpperCase())}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono text-base tracking-widest uppercase focus:border-cyan-400 focus:outline-hidden font-bold"
                    />
                    <Zap className="w-4 h-4 text-cyan-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Enter the code printed on your paper voucher or SMS.
                  </p>
                </div>

                {/* Demo quick code autofill helper */}
                <div className="bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/80 text-[11px] text-slate-400">
                  <span className="font-bold text-cyan-400">Quick Test Vouchers: </span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    <button
                      type="button"
                      onClick={() => setVoucherCode('NAM784219')}
                      className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 hover:bg-cyan-900 hover:text-cyan-200 font-mono text-[10px]"
                    >
                      NAM784219 (24h)
                    </button>
                    <button
                      type="button"
                      onClick={() => setVoucherCode('NAM79921')}
                      className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 hover:bg-cyan-900 hover:text-cyan-200 font-mono text-[10px]"
                    >
                      NAM79921 (7 Days)
                    </button>
                    <button
                      type="button"
                      onClick={() => setVoucherCode('KAL642190')}
                      className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 hover:bg-cyan-900 hover:text-cyan-200 font-mono text-[10px]"
                    >
                      KAL642190 (2h)
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  id="portal-connect-submit-btn"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black text-base shadow-lg shadow-cyan-900/40 transition-all flex items-center justify-center gap-2"
                >
                  <Wifi className="w-5 h-5" />
                  <span>CONNECT TO INTERNET</span>
                </button>
              </form>

              <div className="pt-2 text-center">
                <button
                  onClick={() => setActiveTab('packages')}
                  className="text-xs text-cyan-400 hover:text-cyan-300 font-bold"
                >
                  Don't have a voucher? Buy online with MTN / Airtel MoMo →
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: BUY VOUCHER PACKAGES */}
          {activeTab === 'packages' && (
            <div className="space-y-4">
              {!quickBuyPackage ? (
                <div className="space-y-3">
                  <p className="text-xs text-slate-400">
                    Select a package to buy instantly with Mobile Money:
                  </p>
                  <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                    {hotspotPackages.map(pkg => (
                      <div 
                        key={pkg.id}
                        className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-500 transition-all flex items-center justify-between"
                      >
                        <div>
                          <div className="font-bold text-white text-sm">{pkg.name}</div>
                          <div className="text-xs text-cyan-400 font-semibold mt-0.5">
                            {pkg.download_speed_mbps} Mbps • Unlimited Quota
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-base font-black text-white font-['Outfit']">
                            UGX {pkg.price.toLocaleString()}
                          </div>
                          <button
                            onClick={() => setQuickBuyPackage(pkg)}
                            className="mt-1 px-3 py-1 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold shadow-xs"
                          >
                            Buy MoMo
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickMoMoBuy} className="space-y-3 bg-slate-950 p-4 rounded-2xl border border-cyan-500/40">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <span className="text-xs font-bold text-cyan-400">{quickBuyPackage.name}</span>
                    <span className="text-sm font-black text-white">UGX {quickBuyPackage.price.toLocaleString()}</span>
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-bold block mb-1">Network Provider:</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setMomoProvider('MTN')}
                        className={`py-2 rounded-lg text-xs font-bold ${
                          momoProvider === 'MTN' ? 'bg-amber-500 text-slate-950 font-black' : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        MTN MoMo
                      </button>
                      <button
                        type="button"
                        onClick={() => setMomoProvider('AIRTEL')}
                        className={`py-2 rounded-lg text-xs font-bold ${
                          momoProvider === 'AIRTEL' ? 'bg-red-600 text-white font-black' : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        Airtel Money
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs text-slate-300 font-bold block mb-1">Phone Number:</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0702061763"
                      value={momoPhone}
                      onChange={(e) => setMomoPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white text-sm focus:border-cyan-500 focus:outline-hidden"
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs"
                    >
                      Confirm Payment & Get Code
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuickBuyPackage(null)}
                      className="px-3 py-2.5 rounded-lg border border-slate-700 text-slate-400 text-xs font-bold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 3: SESSION STATUS */}
          {activeTab === 'status' && (
            <div className="space-y-4">
              {currentLiveSession ? (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/40 text-left space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        Connected & Active
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{currentLiveSession.ip_address}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                      <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-slate-400 block text-[10px]">Voucher / Username</span>
                        <span className="font-mono font-bold text-cyan-300">{currentLiveSession.username}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-slate-400 block text-[10px]">Connected Device</span>
                        <span className="font-semibold text-slate-200 truncate block">{currentLiveSession.device_info}</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-slate-400 block text-[10px]">Downloaded</span>
                        <span className="font-bold text-emerald-400">{currentLiveSession.download_mb.toFixed(1)} MB</span>
                      </div>
                      <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                        <span className="text-slate-400 block text-[10px]">Uploaded</span>
                        <span className="font-bold text-cyan-400">{currentLiveSession.upload_mb.toFixed(1)} MB</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-900">
                      <span>Uptime:</span>
                      <span className="font-mono font-bold text-white">
                        {Math.floor(currentLiveSession.uptime_seconds / 3600)}h {Math.floor((currentLiveSession.uptime_seconds % 3600) / 60)}m {currentLiveSession.uptime_seconds % 60}s
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={handleDisconnect}
                    className="w-full py-3 rounded-xl bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-800 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Disconnect Internet Session</span>
                  </button>
                </div>
              ) : (
                <div className="p-8 text-center space-y-3 bg-slate-950 rounded-2xl border border-slate-800">
                  <Wifi className="w-8 h-8 text-slate-600 mx-auto" />
                  <p className="text-xs text-slate-400">
                    No active session found on this browser. Please login with a valid voucher to get online.
                  </p>
                  <button
                    onClick={() => setActiveTab('login')}
                    className="px-4 py-2 rounded-xl bg-cyan-600 text-white font-bold text-xs"
                  >
                    Go to Voucher Login
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Customer Support Footer */}
          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span>Customer Care: <strong className="text-white">+256 702 061 763</strong></span>
            <a 
              href="https://wa.me/256702061763" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 font-bold"
            >
              WhatsApp Support →
            </a>
          </div>
        </div>
      </main>

      {/* Portal Footer */}
      <footer className="py-4 text-center text-xs text-slate-500 border-t border-slate-900">
        © {new Date().getFullYear()} SinaniNet Hotspot Portal • MikroTik RouterOS v7 Integration • Uganda
      </footer>
    </div>
  );
};
