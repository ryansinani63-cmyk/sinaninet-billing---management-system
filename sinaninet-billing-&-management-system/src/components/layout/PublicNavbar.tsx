import React, { useState } from 'react';
import { useApp, PublicViewType } from '../../context/AppContext';
import { 
  Wifi, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Radio, 
  Menu, 
  X, 
  Lock, 
  ChevronRight,
  ExternalLink,
  Sparkles
} from 'lucide-react';

export const PublicNavbar: React.FC = () => {
  const { 
    publicView, 
    setPublicView, 
    setAppMode, 
    websiteSettings, 
    setSelectedHotspotForPortal, 
    hotspots, 
    openGetStarted 
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: PublicViewType; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'packages', label: 'Internet Packages' },
    { id: 'services', label: 'Services' },
    { id: 'coverage', label: 'Hotspot Coverage' },
    { id: 'contact', label: 'Contact & Support' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Notification & Contact Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs px-4 py-2 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              SinaniNet High-Speed Hotspots Live in Uganda
            </span>
            <span className="hidden sm:inline text-slate-600">|</span>
            <a href="tel:+256702061763" className="hover:text-white flex items-center gap-1 transition-colors">
              <Phone className="w-3.5 h-3.5 text-cyan-400" />
              <span>+256 702 061 763</span>
            </a>
            <a href="mailto:sinaninet@gmail.com" className="hidden md:flex items-center gap-1 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>sinaninet@gmail.com</span>
            </a>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button 
              id="topbar-portal-btn"
              onClick={() => {
                setSelectedHotspotForPortal(hotspots[0]?.id || 'hs_namwiwa');
                setAppMode('portal');
              }}
              className="text-cyan-300 hover:text-cyan-200 font-semibold flex items-center gap-1 transition-colors px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/60"
            >
              <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              WiFi Login Portal
            </button>
            <button 
              id="topbar-admin-btn"
              onClick={() => setAppMode('admin')}
              className="text-slate-300 hover:text-white font-medium flex items-center gap-1 transition-colors px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700"
            >
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              Admin SaaS Login
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo */}
          <div 
            onClick={() => setPublicView('home')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-600 via-sky-600 to-blue-700 flex items-center justify-center text-white shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-200">
              <Wifi className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-black tracking-tight text-slate-900 font-['Outfit']">SINANI<span className="text-cyan-600">NET</span></span>
                <span className="text-[10px] uppercase font-bold tracking-widest bg-cyan-100 text-cyan-800 px-1.5 py-0.5 rounded">UG</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium tracking-tight -mt-0.5">Connecting Uganda with High-Speed Internet</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = publicView === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => setPublicView(link.id)}
                  className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-all duration-150 ${
                    isActive 
                      ? 'text-cyan-700 bg-cyan-50 font-bold' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              id="cta-get-started-btn"
              onClick={() => openGetStarted('register')}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-black uppercase tracking-wider shadow-md shadow-cyan-600/25 hover:shadow-lg transition-all duration-150 flex items-center gap-1.5 font-['Outfit']"
            >
              <Sparkles className="w-4 h-4 text-cyan-200 animate-pulse" />
              Get Started
            </button>
            <button
              id="cta-connect-wifi-btn"
              onClick={() => {
                setSelectedHotspotForPortal(hotspots[0]?.id || 'hs_namwiwa');
                setAppMode('portal');
              }}
              className="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all duration-150 flex items-center gap-1.5"
            >
              <Radio className="w-3.5 h-3.5 text-cyan-400" />
              WiFi Portal
            </button>
            <button
              id="cta-admin-saas-btn"
              onClick={() => setAppMode('admin')}
              className="px-3 py-2.5 rounded-xl border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold transition-all duration-150 flex items-center gap-1"
            >
              <Lock className="w-3.5 h-3.5 text-slate-500" />
              Admin Portal
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                id={`mobile-nav-link-${link.id}`}
                onClick={() => {
                  setPublicView(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold flex items-center justify-between ${
                  publicView === link.id
                    ? 'bg-cyan-50 text-cyan-700 font-bold'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-2">
            <button
              id="mobile-get-started-btn"
              onClick={() => {
                openGetStarted('register');
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 shadow-md font-['Outfit']"
            >
              <Sparkles className="w-4 h-4 text-cyan-200" />
              Get Started / Register Account
            </button>
            <button
              id="mobile-connect-wifi-btn"
              onClick={() => {
                setSelectedHotspotForPortal(hotspots[0]?.id || 'hs_namwiwa');
                setAppMode('portal');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs text-center flex items-center justify-center gap-2"
            >
              <Radio className="w-4 h-4 text-cyan-400" />
              Connect to SinaniNet WiFi Portal
            </button>
            <button
              id="mobile-admin-btn"
              onClick={() => {
                setAppMode('admin');
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl border border-slate-300 text-slate-800 font-bold text-xs text-center flex items-center justify-center gap-2 bg-slate-50"
            >
              <Lock className="w-4 h-4 text-amber-500" />
              Admin SaaS Dashboard
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
