import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Wifi, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Radio, 
  Phone, 
  MapPin, 
  Zap, 
  Users, 
  Layers, 
  DownloadCloud, 
  Clock, 
  ChevronRight, 
  Star, 
  Camera, 
  Network, 
  HelpCircle,
  CreditCard,
  Building,
  Home,
  Sparkles
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const HomePage: React.FC = () => {
  const { 
    websiteSettings, 
    websiteServices, 
    packages, 
    hotspots, 
    websiteProjects, 
    websiteTestimonials, 
    websiteFaqs,
    setPublicView,
    setAppMode,
    setSelectedHotspotForPortal,
    addContactMessage,
    addPayment,
    openGetStarted
  } = useApp();

  const [selectedHotspotFilter, setSelectedHotspotFilter] = useState<string>('all');
  const [activeFaq, setActiveFaq] = useState<string | null>(websiteFaqs[0]?.id || null);
  const [instantBuyModal, setInstantBuyModal] = useState<any | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [paymentProvider, setPaymentProvider] = useState<'MTN_MOMO' | 'AIRTEL_MONEY'>('MTN_MOMO');
  const [purchaseSuccess, setPurchaseSuccess] = useState<any | null>(null);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactService, setContactService] = useState('WiFi Installation');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Filter public packages
  const publicPackages = packages.filter(p => {
    if (!p.is_public || p.status !== 'ACTIVE') return false;
    if (selectedHotspotFilter === 'all') return true;
    return p.hotspot_id === 'all' || p.hotspot_id === selectedHotspotFilter;
  });

  const handleInstantBuy = (pkg: any) => {
    setInstantBuyModal(pkg);
    setPurchaseSuccess(null);
  };

  const executeMobileMoneyPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) return;

    // Simulate instant voucher issuance via MoMo webhook
    const generatedVoucherCode = `SIN${Math.floor(100000 + Math.random() * 900000)}`;
    const newPay = addPayment({
      package_name: instantBuyModal.name,
      package_id: instantBuyModal.id,
      hotspot_id: instantBuyModal.hotspot_id === 'all' ? (hotspots[0]?.id || 'hs_namwiwa') : instantBuyModal.hotspot_id,
      amount: instantBuyModal.price,
      payment_method: paymentProvider,
      payment_status: 'PAID',
      paid_by_phone: phoneNumber,
      reference_number: `${paymentProvider === 'MTN_MOMO' ? 'MOMO' : 'AIR'}-${Math.floor(100000000 + Math.random() * 900000000)}`,
      served_by: 'Online Instant Web Gateway',
      notes: `Voucher code ${generatedVoucherCode} issued instantly to ${phoneNumber}`
    });

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    setPurchaseSuccess({
      voucherCode: generatedVoucherCode,
      packageName: instantBuyModal.name,
      price: instantBuyModal.price,
      phone: phoneNumber,
      transactionId: newPay.transaction_id
    });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactPhone) return;

    addContactMessage({
      name: contactName,
      phone: contactPhone,
      email: '',
      service_interest: contactService,
      hotspot_location: 'General Inquiry',
      message: contactMsg || `Customer requested consultation for ${contactService}.`
    });

    setContactSubmitted(true);
    setContactName('');
    setContactPhone('');
    setContactMsg('');
  };

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white pt-16 pb-24 md:pt-24 md:pb-32">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Live Tagline pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs sm:text-sm font-bold shadow-lg shadow-cyan-950/50">
              <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>SINANINET • CONNECTING UGANDA WITH HIGH-SPEED INTERNET</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white font-['Outfit'] leading-[1.1]">
              Reliable Internet. <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-400 bg-clip-text text-transparent">Smart Networking.</span> Secure Connectivity.
            </h1>

            {/* Supporting description */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl mx-auto">
              Ultra-fast WiFi hotspots, dedicated home & business broadband, CCTV surveillance installations, and turnkey MikroTik network infrastructure across Uganda.
            </p>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5 flex-wrap">
              <button
                id="hero-get-started-btn"
                onClick={() => openGetStarted('register')}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-black text-base shadow-xl shadow-cyan-500/30 hover:scale-[1.02] transition-all flex items-center justify-center gap-2.5 font-['Outfit'] tracking-wide"
              >
                <Sparkles className="w-5 h-5 text-slate-950" />
                <span>GET STARTED / REGISTER</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                id="hero-get-connected-btn"
                onClick={() => {
                  setSelectedHotspotForPortal(hotspots[0]?.id || 'hs_namwiwa');
                  setAppMode('portal');
                }}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-base transition-all flex items-center justify-center gap-2.5"
              >
                <Radio className="w-5 h-5 text-cyan-400" />
                <span>CONNECT TO WIFI</span>
              </button>

              <button
                id="hero-view-packages-btn"
                onClick={() => setPublicView('packages')}
                className="w-full sm:w-auto px-6 py-4 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 font-bold text-base transition-all flex items-center justify-center gap-2"
              >
                <span>VIEW PACKAGES</span>
              </button>
            </div>

            {/* Quick Trust Badges */}
            <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left border-t border-slate-800/60 max-w-4xl mx-auto">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/50 border border-slate-800">
                <Zap className="w-5 h-5 text-cyan-400 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400 font-medium">Uptime Guarantee</div>
                  <div className="text-sm font-bold text-white">99.9% Reliable</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/50 border border-slate-800">
                <MapPin className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400 font-medium">Active Coverage</div>
                  <div className="text-sm font-bold text-white">Namwiwa, Kaliro +</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/50 border border-slate-800">
                <CreditCard className="w-5 h-5 text-amber-400 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400 font-medium">Payment Options</div>
                  <div className="text-sm font-bold text-white">MTN & Airtel MoMo</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/50 border border-slate-800">
                <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0" />
                <div>
                  <div className="text-xs text-slate-400 font-medium">Field Support</div>
                  <div className="text-sm font-bold text-white">24/7 Technician NOC</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section className="py-20 bg-slate-50 border-b border-slate-200" id="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 bg-cyan-100 px-3 py-1 rounded-full">
              Full-Spectrum Telecom & IT
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-['Outfit'] mt-3">
              Professional Internet & Network Services
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              From commercial hotspot billing to CCTV surveillance and fiber cabling, SinaniNet powers Uganda's digital future.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {websiteServices.map((srv) => (
              <div 
                key={srv.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-cyan-400 transition-all duration-200 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white transition-colors duration-200 shadow-xs">
                    <Wifi className="w-7 h-7 stroke-[2]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 font-['Outfit'] group-hover:text-cyan-700 transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {srv.description}
                    </p>
                  </div>

                  {/* Feature Bullets */}
                  <div className="pt-2 space-y-1.5">
                    {srv.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100">
                  <button
                    onClick={() => {
                      setContactService(srv.title);
                      const el = document.getElementById('contact-section');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-xs font-bold text-cyan-700 hover:text-cyan-800 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Request Installation / Inquiry</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERNET PACKAGES & LOCATION FILTER */}
      <section className="py-20 bg-white border-b border-slate-200" id="packages-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
              Affordable & Blazing Fast
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-['Outfit'] mt-3">
              SinaniNet Internet Packages
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Select your hotspot location to view local pricing. Buy vouchers instantly using MTN MoMo or Airtel Money.
            </p>
          </div>

          {/* Hotspot Location Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            <button
              onClick={() => setSelectedHotspotFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                selectedHotspotFilter === 'all'
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              All Packages (Global)
            </button>
            {hotspots.map(hs => (
              <button
                key={hs.id}
                onClick={() => setSelectedHotspotFilter(hs.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 ${
                  selectedHotspotFilter === hs.id
                    ? 'bg-cyan-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Radio className="w-3.5 h-3.5" />
                <span>{hs.name}</span>
              </button>
            ))}
          </div>

          {/* Packages Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {publicPackages.map((pkg) => {
              const isPopular = pkg.price === 1000 || pkg.price === 5000;
              return (
                <div
                  key={pkg.id}
                  className={`rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 relative ${
                    isPopular 
                      ? 'bg-gradient-to-b from-cyan-950 via-slate-900 to-slate-900 text-white shadow-xl border-2 border-cyan-500' 
                      : 'bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-900'
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-[10px] uppercase font-black px-3 py-0.5 rounded-full shadow-md">
                      MOST POPULAR
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md ${
                        isPopular ? 'bg-cyan-900/80 text-cyan-300' : 'bg-slate-200 text-slate-700'
                      }`}>
                        {pkg.validity_value} {pkg.validity_unit}
                      </span>
                      <span className="text-xs font-semibold opacity-70">
                        {pkg.hotspot_id === 'all' ? 'All Hotspots' : (hotspots.find(h => h.id === pkg.hotspot_id)?.name || 'Specific')}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-black font-['Outfit']">{pkg.name}</h3>
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-2xl sm:text-3xl font-black font-['Outfit']">
                          UGX {pkg.price.toLocaleString()}
                        </span>
                      </div>
                      <p className={`text-xs mt-1.5 ${isPopular ? 'text-slate-300' : 'text-slate-600'}`}>
                        {pkg.description}
                      </p>
                    </div>

                    {/* Speed & Specs Badge */}
                    <div className={`p-3 rounded-xl space-y-1 text-xs font-semibold ${
                      isPopular ? 'bg-slate-800/80 border border-slate-700' : 'bg-white border border-slate-200'
                    }`}>
                      <div className="flex items-center justify-between">
                        <span className="opacity-75">Download Speed:</span>
                        <span className="text-cyan-400 font-bold">{pkg.download_speed_mbps} Mbps</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="opacity-75">Upload Speed:</span>
                        <span className="text-cyan-400 font-bold">{pkg.upload_speed_mbps} Mbps</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="opacity-75">Data Quota:</span>
                        <span className="text-emerald-400 font-bold">Unlimited</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="opacity-75">Devices Allowed:</span>
                        <span>{pkg.device_limit} Device</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-200/20 space-y-2">
                    <button
                      id={`buy-package-btn-${pkg.id}`}
                      onClick={() => handleInstantBuy(pkg)}
                      className={`w-full py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md ${
                        isPopular
                          ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>BUY VOUCHER ONLINE</span>
                    </button>
                    <button
                      onClick={() => openGetStarted('register', 'CUSTOMER')}
                      className="w-full py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-cyan-600 hover:bg-slate-100/60 transition-colors flex items-center justify-center gap-1"
                    >
                      <span>Subscribe Plan / Register</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* View All Packages CTA Banner */}
          <div className="mt-12 text-center">
            <button
              id="view-all-packages-full-btn"
              onClick={() => setPublicView('packages')}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-cyan-50 hover:bg-cyan-100 text-cyan-800 font-extrabold text-sm border-2 border-cyan-200 transition-all shadow-xs"
            >
              <span>Explore All Home Fiber & Dedicated Business Plans →</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4. SIGNAL BOOSTER & CCTV CALLOUT */}
      <section className="py-16 bg-gradient-to-r from-blue-900 via-slate-900 to-cyan-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-bold uppercase tracking-wider border border-cyan-400/40">
                ★ TECHNICAL HARDWARE DEPLOYMENTS ★
              </div>
              <h2 className="text-3xl sm:text-4xl font-black font-['Outfit'] text-white">
                Have Low WiFi Signals At Your Home or Shop?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                SinaniNet field engineers install high-gain outdoor wireless CPE radio antennas and high-power dual-band indoor routers. We extend the WiFi signal straight into your bedroom, sitting room, or shop with full signal strength!
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 text-sm text-cyan-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>Ubiquiti & MikroTik Antennas</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-cyan-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>Free Site Signal Testing</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-cyan-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>Same-Day Installation</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-cyan-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>CCTV Mobile Phone Viewing</span>
                </div>
              </div>
              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href="https://wa.me/256702061763?text=Hello%20SinaniNet,%20I%20have%20low%20WiFi%20signals%20and%20need%20a%20booster%20installed."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center gap-2 shadow-lg transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>WhatsApp Technician (+256 702 061 763)</span>
                </a>
              </div>
            </div>

            <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-4">
              <h3 className="text-lg font-bold text-white font-['Outfit'] flex items-center gap-2">
                <Camera className="w-5 h-5 text-cyan-400" />
                <span>CCTV & Home Internet Request</span>
              </h3>
              <p className="text-xs text-slate-300">
                Leave your phone number below and our technical NOC team will call you within 15 minutes.
              </p>
              <form onSubmit={handleContactSubmit} className="space-y-3">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-sm focus:border-cyan-400 focus:outline-hidden"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    required
                    placeholder="Your Phone Number (e.g. 0702 061 763)"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-sm focus:border-cyan-400 focus:outline-hidden"
                  />
                </div>
                <div>
                  <select
                    value={contactService}
                    onChange={(e) => setContactService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-sm focus:border-cyan-400 focus:outline-hidden"
                  >
                    <option value="WiFi Signal Booster">WiFi Signal Booster Antenna</option>
                    <option value="Home Fiber / Wireless">Home Internet Connection</option>
                    <option value="CCTV Security Cameras">CCTV Security Camera Setup</option>
                    <option value="Business Dedicated Line">Business Dedicated 20 Mbps Link</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm transition-colors shadow-md"
                >
                  {contactSubmitted ? '✓ Request Submitted! We will call you.' : 'Request Free Site Survey'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOTSPOT LOCATIONS DIRECTORY */}
      <section className="py-20 bg-slate-50 border-b border-slate-200" id="hotspots-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-800 bg-cyan-100 px-3 py-1 rounded-full">
              Live Network Infrastructure
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-['Outfit'] mt-3">
              SinaniNet Hotspot Locations in Uganda
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Our high-speed wireless hotspots are live across major commercial trading centres and districts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hotspots.map((hs) => (
              <div 
                key={hs.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      {hs.status}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">{hs.district}</span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 font-['Outfit']">{hs.name}</h3>
                    <p className="text-xs text-cyan-700 font-semibold mt-0.5">{hs.trading_centre}</p>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">{hs.description}</p>
                  </div>

                  <div className="pt-2 text-xs text-slate-500 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{hs.address}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Radio className="w-3.5 h-3.5 text-cyan-600" />
                      <span>MikroTik Powered</span>
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100">
                  <button
                    id={`connect-hotspot-btn-${hs.id}`}
                    onClick={() => {
                      setSelectedHotspotForPortal(hs.id);
                      setAppMode('portal');
                    }}
                    className="w-full py-2.5 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-cyan-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors border border-cyan-200"
                  >
                    <Radio className="w-3.5 h-3.5 text-cyan-600" />
                    <span>Open {hs.name} Login Portal</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROJECTS & GALLERY */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
              Proven Track Record
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 font-['Outfit'] mt-3">
              Recent Engineering Deployments
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Explore how we empower businesses, clinics, hotels, and schools across Uganda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {websiteProjects.map((proj) => (
              <div key={proj.id} className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={proj.image_url} 
                    alt={proj.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-md">
                    {proj.category}
                  </div>
                </div>
                <div className="p-6 space-y-2">
                  <div className="text-xs font-semibold text-cyan-700">{proj.location} • {proj.date}</div>
                  <h3 className="text-lg font-bold text-slate-900 font-['Outfit']">{proj.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{proj.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER TESTIMONIALS */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-400 bg-cyan-950 px-3 py-1 rounded-full border border-cyan-800">
              Trusted by Ugandan Businesses
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white font-['Outfit'] mt-3">
              What Our Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {websiteTestimonials.map((t) => (
              <div key={t.id} className="bg-slate-800/90 border border-slate-700 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 italic leading-relaxed">
                  "{t.comment}"
                </p>
                <div className="pt-3 border-t border-slate-700 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-cyan-600 text-white font-bold flex items-center justify-center text-xs">
                    {t.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">{t.name}</div>
                    <div className="text-xs text-slate-400">{t.role} • {t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION */}
      <section className="py-20 bg-slate-50 border-b border-slate-200" id="faq-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 bg-cyan-100 px-3 py-1 rounded-full">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl font-black text-slate-900 font-['Outfit'] mt-3">
              Everything You Need to Know
            </h2>
          </div>

          <div className="space-y-4">
            {websiteFaqs.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <div 
                  key={faq.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                    className="w-full px-5 py-4 text-left font-bold text-sm sm:text-base text-slate-900 flex items-center justify-between hover:bg-slate-50 transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <HelpCircle className="w-4 h-4 text-cyan-600 shrink-0" />
                      {faq.question}
                    </span>
                    <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-90 text-cyan-600' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. INSTANT BUY MODAL (Simulated MoMo Gateway) */}
      {instantBuyModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            {!purchaseSuccess ? (
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-700 bg-cyan-100 px-2 py-0.5 rounded">
                      Instant Mobile Money
                    </span>
                    <h3 className="text-xl font-bold text-slate-900 font-['Outfit'] mt-1">
                      Buy {instantBuyModal.name}
                    </h3>
                  </div>
                  <button 
                    onClick={() => setInstantBuyModal(null)}
                    className="text-slate-400 hover:text-slate-600 text-lg font-bold p-1"
                  >
                    ✕
                  </button>
                </div>

                <div className="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-500">Amount to Pay:</p>
                    <p className="text-2xl font-black text-slate-900 font-['Outfit']">UGX {instantBuyModal.price.toLocaleString()}</p>
                  </div>
                  <div className="text-right text-xs text-slate-600">
                    <p className="font-bold">{instantBuyModal.validity_value} {instantBuyModal.validity_unit}</p>
                    <p className="text-emerald-600 font-bold">Unlimited Data</p>
                  </div>
                </div>

                <form onSubmit={executeMobileMoneyPayment} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Select Mobile Money Provider:</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentProvider('MTN_MOMO')}
                        className={`p-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                          paymentProvider === 'MTN_MOMO'
                            ? 'bg-amber-500 text-slate-950 border-amber-600 shadow-sm font-black'
                            : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-950" />
                        <span>MTN MoMo</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentProvider('AIRTEL_MONEY')}
                        className={`p-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                          paymentProvider === 'AIRTEL_MONEY'
                            ? 'bg-red-600 text-white border-red-700 shadow-sm font-black'
                            : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-white" />
                        <span>Airtel Money</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Enter {paymentProvider === 'MTN_MOMO' ? 'MTN' : 'Airtel'} Phone Number:
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0782 123 456"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl border border-slate-300 text-slate-900 font-semibold focus:border-cyan-600 focus:outline-hidden text-sm"
                    />
                    <p className="text-[11px] text-slate-500 mt-1">
                      A prompt will be sent to your phone to approve the PIN.
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-black text-sm shadow-md transition-all flex items-center justify-center gap-2"
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>PAY UGX {instantBuyModal.price.toLocaleString()}</span>
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="text-center space-y-4 py-2">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900 font-['Outfit']">Payment Successful!</h3>
                  <p className="text-xs text-slate-500 mt-1">Here is your WiFi Voucher Code:</p>
                </div>

                <div className="p-4 rounded-xl bg-cyan-50 border-2 border-cyan-400 text-center space-y-1">
                  <span className="text-[10px] uppercase font-bold text-cyan-800">SINANINET VOUCHER CODE</span>
                  <div className="text-3xl font-black text-cyan-900 tracking-wider font-['JetBrains_Mono']">
                    {purchaseSuccess.voucherCode}
                  </div>
                  <span className="text-xs text-cyan-700 block">{purchaseSuccess.packageName} • UGX {purchaseSuccess.price.toLocaleString()}</span>
                </div>

                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => {
                      setSelectedHotspotForPortal(instantBuyModal.hotspot_id === 'all' ? 'hs_namwiwa' : instantBuyModal.hotspot_id);
                      setAppMode('portal');
                    }}
                    className="w-full py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-sm shadow-sm"
                  >
                    Open WiFi Portal & Connect Now
                  </button>
                  <button
                    onClick={() => setInstantBuyModal(null)}
                    className="w-full py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
