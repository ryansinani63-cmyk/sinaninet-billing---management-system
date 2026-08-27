import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { InternetPackage } from '../../types';
import { 
  Wifi, 
  Check, 
  Zap, 
  ShieldCheck, 
  Clock, 
  ArrowRight, 
  Smartphone, 
  CreditCard, 
  Layers, 
  Home, 
  Building2, 
  Store, 
  Filter, 
  Sparkles, 
  DownloadCloud, 
  CheckCircle2, 
  X,
  PhoneCall
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const PackagesPage: React.FC = () => {
  const { 
    packages, 
    hotspots, 
    openGetStarted, 
    addPayment, 
    setAppMode, 
    setPublicView,
    setSelectedHotspotForPortal 
  } = useApp();

  const [activeCategory, setActiveCategory] = useState<string>('ALL');
  const [selectedHotspot, setSelectedHotspot] = useState<string>('all');
  
  // Instant MoMo Modal
  const [selectedBuyPkg, setSelectedBuyPkg] = useState<InternetPackage | null>(null);
  const [phoneInput, setPhoneInput] = useState('');
  const [paymentProvider, setPaymentProvider] = useState<'MTN_MOMO' | 'AIRTEL_MONEY'>('MTN_MOMO');
  const [isProcessing, setIsProcessing] = useState(false);
  const [receipt, setReceipt] = useState<any | null>(null);

  const categories = [
    { id: 'ALL', label: 'All Packages', icon: Layers },
    { id: 'HOTSPOT_VOUCHER', label: 'Hotspot WiFi Vouchers', icon: Wifi },
    { id: 'HOME_FIBER', label: 'Home Fiber Broadband', icon: Home },
    { id: 'BUSINESS_DEDICATED', label: 'Business & Enterprise', icon: Building2 },
  ];

  const filteredPackages = packages.filter(pkg => {
    if (!pkg.is_public || pkg.status !== 'ACTIVE') return false;
    
    // Category match
    if (activeCategory !== 'ALL' && pkg.category !== activeCategory) {
      return false;
    }

    // Hotspot match
    if (selectedHotspot !== 'all' && pkg.hotspot_id !== 'all' && pkg.hotspot_id !== selectedHotspot) {
      return false;
    }

    return true;
  });

  const handleInstantBuy = (pkg: InternetPackage) => {
    setSelectedBuyPkg(pkg);
    setReceipt(null);
    setPhoneInput('');
  };

  const handleExecutePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneInput || !selectedBuyPkg) return;

    setIsProcessing(true);

    setTimeout(() => {
      const voucherCode = `SIN${Math.floor(100000 + Math.random() * 900000)}`;
      const newPay = addPayment({
        package_name: selectedBuyPkg.name,
        package_id: selectedBuyPkg.id,
        hotspot_id: selectedBuyPkg.hotspot_id === 'all' ? (hotspots[0]?.id || 'hs_namwiwa') : selectedBuyPkg.hotspot_id,
        amount: selectedBuyPkg.price,
        payment_method: paymentProvider,
        payment_status: 'PAID',
        paid_by_phone: phoneInput,
        reference_number: `${paymentProvider === 'MTN_MOMO' ? 'MOMO' : 'AIR'}-${Math.floor(100000000 + Math.random() * 900000000)}`,
        served_by: 'Instant Public Web Gateway',
        notes: `Online purchase of ${selectedBuyPkg.name}. Voucher: ${voucherCode}`
      });

      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 }
      });

      setReceipt({
        voucherCode,
        packageName: selectedBuyPkg.name,
        price: selectedBuyPkg.price,
        phone: phoneInput,
        transactionId: newPay.transaction_id,
        speed: selectedBuyPkg.download_speed_mbps
      });

      setIsProcessing(false);
    }, 1000);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white pt-12 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(6,182,212,0.15),rgba(255,255,255,0))]"></div>
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-bold mb-4">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            Flexible Internet Plans for Every Need in Eastern Uganda
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-['Outfit'] tracking-tight mb-4">
            High-Speed Internet Packages & Rates
          </h1>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            From affordable daily WiFi vouchers starting at only 500 UGX to ultra-fast 50 Mbps Home Fiber and dedicated Corporate Links with 99.9% uptime.
          </p>

          {/* Quick Stats Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto mt-8">
            <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-xs">
              <div className="text-xl sm:text-2xl font-black text-cyan-400 font-['Outfit']">500 UGX</div>
              <div className="text-xs text-slate-400 font-medium">Starting Hotspot Voucher</div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-xs">
              <div className="text-xl sm:text-2xl font-black text-emerald-400 font-['Outfit']">Up to 60 Mbps</div>
              <div className="text-xs text-slate-400 font-medium">Dedicated Speed</div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-xs">
              <div className="text-xl sm:text-2xl font-black text-amber-400 font-['Outfit']">Instant MoMo</div>
              <div className="text-xs text-slate-400 font-medium">MTN & Airtel Supported</div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-xs">
              <div className="text-xl sm:text-2xl font-black text-purple-400 font-['Outfit']">24/7 NOC</div>
              <div className="text-xs text-slate-400 font-medium">Local Field Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Filter & Packages Grid Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        {/* Controls Card */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-lg border border-slate-200 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map(cat => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeCategory === cat.id
                      ? 'bg-cyan-600 text-white shadow-md'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Hotspot Location Filter */}
          <div className="flex items-center gap-2 w-full md:w-auto shrink-0">
            <Filter className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-bold text-slate-600">Location:</span>
            <select
              value={selectedHotspot}
              onChange={e => setSelectedHotspot(e.target.value)}
              className="py-1.5 px-3 text-xs rounded-xl border border-slate-300 bg-slate-50 font-medium focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="all">All Coverage Areas</option>
              {hotspots.map(h => (
                <option key={h.id} value={h.id}>{h.name} ({h.district})</option>
              ))}
            </select>
          </div>
        </div>

        {/* Packages Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPackages.map(pkg => {
            const isPopular = pkg.id === 'pkg_2000_24hr' || pkg.id === 'pkg_home_25mbps' || pkg.id === 'pkg_6000_7day';
            return (
              <div 
                key={pkg.id}
                className={`bg-white rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden relative shadow-sm hover:shadow-xl hover:-translate-y-1 ${
                  isPopular ? 'border-cyan-500 ring-2 ring-cyan-500/20' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                {isPopular && (
                  <div className="bg-cyan-500 text-slate-950 text-[10px] font-black uppercase tracking-wider py-1 text-center font-['Outfit']">
                    ★ Most Popular Choice
                  </div>
                )}

                <div className="p-6">
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                      {pkg.category.replace('_', ' ')}
                    </span>
                    <span className="text-[11px] font-bold text-cyan-600 bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
                      {pkg.validity_value} {pkg.validity_unit.toLowerCase()}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-slate-900 font-['Outfit'] mb-1.5">
                    {pkg.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed min-h-[36px]">
                    {pkg.description}
                  </p>

                  {/* Price Block */}
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-baseline gap-1">
                    <span className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                      UGX {pkg.price.toLocaleString()}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      / {pkg.validity_value === 1 ? pkg.validity_unit.toLowerCase().slice(0, -1) : `${pkg.validity_value} ${pkg.validity_unit.toLowerCase()}`}
                    </span>
                  </div>

                  {/* Specs Features List */}
                  <div className="mt-5 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-slate-700">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <Zap className="w-3 h-3" />
                      </div>
                      <span><strong>{pkg.download_speed_mbps} Mbps</strong> Download Speed</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-700">
                      <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                        <DownloadCloud className="w-3 h-3" />
                      </div>
                      <span><strong>{pkg.upload_speed_mbps} Mbps</strong> Upload Speed</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-700">
                      <div className="w-5 h-5 rounded-full bg-cyan-100 text-cyan-700 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3" />
                      </div>
                      <span><strong>{pkg.quota_type}</strong> Unlimited Data Quota</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-700">
                      <div className="w-5 h-5 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                        <Smartphone className="w-3 h-3" />
                      </div>
                      <span>Up to <strong>{pkg.device_limit} {pkg.device_limit === 1 ? 'device' : 'devices'}</strong> connected</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-slate-700">
                      <div className="w-5 h-5 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-3 h-3" />
                      </div>
                      <span>MikroTik QoS + Low Latency Peering</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="p-6 pt-0 bg-slate-50/50 border-t border-slate-100 flex flex-col gap-2">
                  <button
                    onClick={() => handleInstantBuy(pkg)}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2"
                  >
                    <CreditCard className="w-3.5 h-3.5 text-cyan-400" />
                    Buy Instant Voucher (MoMo)
                  </button>

                  <button
                    onClick={() => openGetStarted('register', pkg.category === 'BUSINESS_DEDICATED' ? 'HOTSPOT_ADMIN' : 'CUSTOMER')}
                    className="w-full py-2 px-4 rounded-xl border border-slate-300 hover:border-cyan-500 hover:bg-white text-slate-700 hover:text-cyan-700 font-bold text-xs transition-all flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
                    Register / Subscribe Plan
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Bandwidth & Corporate CTA */}
        <div className="mt-12 bg-gradient-to-r from-cyan-900 to-slate-900 rounded-3xl p-8 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full border border-cyan-500/30 inline-block mb-3">
              Custom Institutional Solutions
            </span>
            <h3 className="text-2xl font-black font-['Outfit'] mb-2">
              Need 100+ Mbps or Dedicated Point-to-Point Links?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We design custom fiber optic runs, solar-powered wireless repeaters, and multi-user captive portals for schools, hospitals, hotels, and district headquarters across Busoga.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <button
              onClick={() => openGetStarted('register', 'RESELLER_AGENT')}
              className="py-3 px-5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Store className="w-4 h-4" />
              Become a Reseller Agent
            </button>
            <button
              onClick={() => setPublicView('contact')}
              className="py-3 px-5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-all flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-cyan-400" />
              Request Custom Quote
            </button>
          </div>
        </div>
      </div>

      {/* Instant MoMo Purchase Modal */}
      {selectedBuyPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500 text-slate-950 font-black flex items-center justify-center">
                  UG
                </div>
                <div>
                  <h3 className="font-bold text-sm font-['Outfit']">Instant Mobile Money Checkout</h3>
                  <p className="text-[11px] text-slate-400">SinaniNet Automated Voucher Dispenser</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedBuyPkg(null)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6">
              {!receipt ? (
                <form onSubmit={handleExecutePayment} className="space-y-4">
                  {/* Selected Package Details */}
                  <div className="p-3.5 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-between">
                    <div>
                      <div className="font-bold text-xs text-cyan-950">{selectedBuyPkg.name}</div>
                      <div className="text-[11px] text-cyan-700">
                        {selectedBuyPkg.download_speed_mbps} Mbps • {selectedBuyPkg.validity_value} {selectedBuyPkg.validity_unit.toLowerCase()}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-black text-sm text-cyan-950 font-['Outfit']">
                        UGX {selectedBuyPkg.price.toLocaleString()}
                      </div>
                      <div className="text-[10px] text-emerald-600 font-bold">Instant Activation</div>
                    </div>
                  </div>

                  {/* MoMo Provider Selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Select Payment Channel:
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentProvider('MTN_MOMO')}
                        className={`p-2.5 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                          paymentProvider === 'MTN_MOMO'
                            ? 'border-amber-500 bg-amber-50 text-amber-900 shadow-xs'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span className="w-3 h-3 rounded-full bg-amber-500 shrink-0"></span>
                        MTN MoMo (*165#)
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentProvider('AIRTEL_MONEY')}
                        className={`p-2.5 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                          paymentProvider === 'AIRTEL_MONEY'
                            ? 'border-red-500 bg-red-50 text-red-900 shadow-xs'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <span className="w-3 h-3 rounded-full bg-red-500 shrink-0"></span>
                        Airtel Money (*185#)
                      </button>
                    </div>
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Subscriber Phone Number:
                    </label>
                    <div className="relative">
                      <Smartphone className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                      <input
                        type="tel"
                        required
                        placeholder="0702 061 763 or 077..."
                        value={phoneInput}
                        onChange={e => setPhoneInput(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 font-medium"
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">
                      A push prompt will be sent to this line to authorize UGX {selectedBuyPkg.price.toLocaleString()}.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    {isProcessing ? 'Processing MoMo Webhook...' : `Pay UGX ${selectedBuyPkg.price.toLocaleString()} & Get Code`}
                  </button>
                </form>
              ) : (
                /* Success Receipt View */
                <div className="text-center space-y-4 py-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>

                  <div>
                    <h4 className="font-bold text-base text-slate-900 font-['Outfit']">
                      Payment Successful!
                    </h4>
                    <p className="text-xs text-slate-500">
                      Your WiFi voucher is ready to use immediately:
                    </p>
                  </div>

                  {/* Voucher Code Display Box */}
                  <div className="p-4 rounded-xl bg-slate-900 text-white border-2 border-cyan-400">
                    <div className="text-[11px] uppercase tracking-widest text-cyan-300 font-bold mb-1">
                      WiFi Voucher Code
                    </div>
                    <div className="text-2xl sm:text-3xl font-black font-mono tracking-widest text-white">
                      {receipt.voucherCode}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1.5">
                      Speed: {receipt.speed} Mbps • Plan: {receipt.packageName}
                    </div>
                  </div>

                  <div className="text-left text-[11px] text-slate-500 bg-slate-50 p-3 rounded-xl space-y-1">
                    <div><strong>Txn ID:</strong> {receipt.transactionId}</div>
                    <div><strong>Phone:</strong> {receipt.phone}</div>
                    <div><strong>Gateway:</strong> SinaniNet Instant MoMo Dispatcher</div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setSelectedBuyPkg(null);
                        setPublicView('portal');
                      }}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-colors"
                    >
                      Connect on Portal Now →
                    </button>
                    <button
                      onClick={() => setSelectedBuyPkg(null)}
                      className="py-2.5 px-4 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
