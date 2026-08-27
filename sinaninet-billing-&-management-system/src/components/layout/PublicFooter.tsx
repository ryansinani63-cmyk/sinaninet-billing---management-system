import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Wifi, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  Radio, 
  CheckCircle,
  Lock
} from 'lucide-react';

export const PublicFooter: React.FC = () => {
  const { setPublicView, setAppMode, websiteSettings, hotspots, setSelectedHotspotForPortal } = useApp();

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-10">
      {/* Booster Promotional Callout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-blue-950 border border-cyan-500/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="space-y-2 text-center md:text-left z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
              ★ LOW SIGNAL IN YOUR AREA? WE CAN HELP ★
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white font-['Outfit']">
              Get High-Power WiFi Boosters & CCTV Installed Today
            </h3>
            <p className="text-slate-300 text-sm max-w-2xl">
              We install long-range outdoor CPE antennas, commercial mesh WiFi, and 4K solar/battery-backed CCTV cameras for homes, shops, and institutions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto z-10">
            <a
              href="https://wa.me/256702061763?text=Hello%20SinaniNet,%20I%20need%20a%20WiFi%20signal%20booster%20or%20CCTV%20installed."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm text-center flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 transition-colors"
            >
              WhatsApp Us (+256 702 061 763)
            </a>
            <button
              onClick={() => setPublicView('contact')}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm text-center border border-slate-700 transition-colors"
            >
              Book Site Survey
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-900">
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-md">
              <Wifi className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-2xl font-black text-white tracking-tight font-['Outfit']">SINANI<span className="text-cyan-400">NET</span></span>
              <p className="text-xs text-slate-400">Connecting Uganda with High-Speed Internet</p>
            </div>
          </div>

          <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
            SinaniNet is Uganda's premier provider of high-speed wireless broadband, multi-location commercial hotspot management, fiber networking, and CCTV security installations.
          </p>

          <div className="pt-2 space-y-2 text-sm text-slate-300">
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>+256 702 061 763 (Calls & WhatsApp)</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>sinaninet@gmail.com</span>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Namwiwa & Kaliro, Eastern Uganda</span>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="space-y-3">
          <h4 className="text-white font-bold text-sm tracking-wider uppercase font-['Outfit']">Our Services</h4>
          <ul className="space-y-2 text-sm">
            <li><button onClick={() => setPublicView('services')} className="hover:text-cyan-400 transition-colors">Reliable Internet</button></li>
            <li><button onClick={() => setPublicView('services')} className="hover:text-cyan-400 transition-colors">WiFi Installation & Boosters</button></li>
            <li><button onClick={() => setPublicView('services')} className="hover:text-cyan-400 transition-colors">CCTV Surveillance Systems</button></li>
            <li><button onClick={() => setPublicView('services')} className="hover:text-cyan-400 transition-colors">Computer Networking & Fiber</button></li>
            <li><button onClick={() => setPublicView('services')} className="hover:text-cyan-400 transition-colors">Hotspot Management & Billing</button></li>
            <li><button onClick={() => setPublicView('services')} className="hover:text-cyan-400 transition-colors">Network Support & Maintenance</button></li>
          </ul>
        </div>

        {/* Hotspot Locations */}
        <div className="space-y-3">
          <h4 className="text-white font-bold text-sm tracking-wider uppercase font-['Outfit']">Hotspots in Uganda</h4>
          <ul className="space-y-2 text-sm">
            {hotspots.map(hs => (
              <li key={hs.id}>
                <button 
                  onClick={() => {
                    setSelectedHotspotForPortal(hs.id);
                    setAppMode('portal');
                  }}
                  className="hover:text-cyan-400 transition-colors text-left flex items-center gap-1.5"
                >
                  <Radio className="w-3 h-3 text-cyan-500" />
                  <span>{hs.name}</span>
                </button>
              </li>
            ))}
            <li>
              <button onClick={() => setPublicView('hotspots')} className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1 mt-1">
                <span>View Coverage Maps</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </li>
          </ul>
        </div>

        {/* Quick Links & Portal */}
        <div className="space-y-3">
          <h4 className="text-white font-bold text-sm tracking-wider uppercase font-['Outfit']">Quick Access</h4>
          <ul className="space-y-2 text-sm">
            <li><button onClick={() => setPublicView('packages')} className="hover:text-cyan-400 transition-colors">Voucher Packages</button></li>
            <li><button onClick={() => setPublicView('faq')} className="hover:text-cyan-400 transition-colors">Help & FAQ</button></li>
            <li><button onClick={() => setPublicView('contact')} className="hover:text-cyan-400 transition-colors">Support Desk</button></li>
            <li>
              <button 
                onClick={() => {
                  setSelectedHotspotForPortal(hotspots[0]?.id || 'hs_namwiwa');
                  setAppMode('portal');
                }} 
                className="text-emerald-400 font-semibold hover:text-emerald-300 transition-colors flex items-center gap-1.5"
              >
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>Captive Portal (Login)</span>
              </button>
            </li>
            <li>
              <button 
                onClick={() => setAppMode('admin')} 
                className="text-amber-400 font-semibold hover:text-amber-300 transition-colors flex items-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Admin Billing Portal</span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal & Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div>
          © {new Date().getFullYear()} <span className="text-white font-semibold">SinaniNet Uganda</span>. All rights reserved. Connecting Uganda with High-Speed Internet.
        </div>
        <div className="flex items-center gap-6">
          <span>Uganda Telecom & MikroTik Certified Network</span>
          <span>Currency: UGX (Ugandan Shilling)</span>
        </div>
      </div>
    </footer>
  );
};
