import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import { 
  X, 
  UserCheck, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  LogIn, 
  UserPlus, 
  Wifi, 
  Phone, 
  Mail, 
  Lock, 
  User as UserIcon, 
  CheckCircle2, 
  Store, 
  Wrench, 
  Building2, 
  Radio,
  Layers,
  Zap,
  Globe
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const GetStartedModal: React.FC = () => {
  const { 
    isGetStartedOpen, 
    closeGetStarted, 
    getStartedInitialTab, 
    getStartedPrefillRole,
    registerClientAccount, 
    hotspots, 
    packages, 
    users, 
    loginAsUser,
    setAppMode,
    setAdminView
  } = useApp();

  const [activeTab, setActiveTab] = useState<'register' | 'login' | 'demo'>('register');
  
  // Registration Form State
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('CUSTOMER');
  const [selectedHotspot, setSelectedHotspot] = useState<string>('hs_namwiwa');
  const [selectedPackage, setSelectedPackage] = useState<string>('pkg_2000_24hr');
  const [physicalAddress, setPhysicalAddress] = useState('');
  
  // Login Form State
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isGetStartedOpen) {
      setActiveTab(getStartedInitialTab || 'register');
      if (getStartedPrefillRole) {
        setSelectedRole(getStartedPrefillRole);
      }
      setErrorMessage('');
      setSuccessMessage('');
    }
  }, [isGetStartedOpen, getStartedInitialTab, getStartedPrefillRole]);

  if (!isGetStartedOpen) return null;

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    if (!fullName.trim()) {
      setErrorMessage('Please enter your full name');
      return;
    }
    if (!phoneNumber.trim()) {
      setErrorMessage('Please enter your phone number (e.g., +256 702 061 763)');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = registerClientAccount({
        name: fullName.trim(),
        phone: phoneNumber.trim(),
        email: emailAddress.trim(),
        password: password || '123456',
        role: selectedRole,
        hotspot_id: selectedHotspot,
        package_id: selectedPackage,
        customer_type: selectedRole === 'RESELLER_AGENT' ? 'BUSINESS' : 'INDIVIDUAL',
        address: physicalAddress.trim() || 'Eastern Region, Uganda'
      });

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      setSuccessMessage(result.message);
      
      setTimeout(() => {
        setIsSubmitting(false);
      }, 500);
    } catch (err: any) {
      setIsSubmitting(false);
      setErrorMessage(err?.message || 'Failed to complete registration. Please try again.');
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!loginIdentifier.trim()) {
      setErrorMessage('Please enter your phone number or username');
      return;
    }

    // Search user by username, phone, or email
    const term = loginIdentifier.trim().toLowerCase();
    const foundUser = users.find(u => 
      u.username.toLowerCase() === term || 
      u.phone.replace(/\s+/g, '').includes(term.replace(/\s+/g, '')) ||
      (u.email && u.email.toLowerCase() === term)
    );

    if (foundUser) {
      setIsSubmitting(true);
      loginAsUser(foundUser.id);
      setAppMode('admin');
      setAdminView('dashboard');
      closeGetStarted();
      setIsSubmitting(false);
    } else {
      setErrorMessage('No matching account found with that phone number or username. Try registering a new account or using a demo profile.');
    }
  };

  const handleDemoSelect = (userId: string) => {
    loginAsUser(userId);
    setAppMode('admin');
    setAdminView('dashboard');
    closeGetStarted();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div 
        id="get-started-modal"
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8"
        onClick={e => e.stopPropagation()}
      >
        {/* Top Header Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-cyan-950 to-slate-900 p-6 text-white relative">
          <button
            onClick={closeGetStarted}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-cyan-500 text-slate-950 flex items-center justify-center font-black font-['Outfit'] shadow-lg">
              SN
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold font-['Outfit']">Access SinaniNet Cloud SaaS</h2>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-500/30">
                  Client & Admin Portal
                </span>
              </div>
              <p className="text-xs text-slate-300">
                Register as a client, subscriber, reseller agent, or log in to manage your WiFi operations.
              </p>
            </div>
          </div>

          {/* Tab Switcher */}
          <div className="flex items-center gap-2 mt-4 pt-2 border-t border-slate-800">
            <button
              id="tab-btn-register"
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'register' 
                  ? 'bg-cyan-500 text-slate-950 shadow-md' 
                  : 'bg-slate-800/60 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              1. Register New Account
            </button>
            <button
              id="tab-btn-login"
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'login' 
                  ? 'bg-cyan-500 text-slate-950 shadow-md' 
                  : 'bg-slate-800/60 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <LogIn className="w-4 h-4" />
              2. Sign In
            </button>
            <button
              id="tab-btn-demo"
              onClick={() => setActiveTab('demo')}
              className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                activeTab === 'demo' 
                  ? 'bg-cyan-500 text-slate-950 shadow-md' 
                  : 'bg-slate-800/60 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              3. Quick Demo Roles
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 max-h-[75vh] overflow-y-auto custom-scrollbar">
          {errorMessage && (
            <div className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 shrink-0"></span>
              {errorMessage}
            </div>
          )}

          {successMessage && (
            <div className="mb-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              {successMessage}
            </div>
          )}

          {/* TAB 1: REGISTRATION */}
          {activeTab === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              {/* Account Role Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Select Your Account Type & Role:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div
                    onClick={() => setSelectedRole('CUSTOMER')}
                    className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedRole === 'CUSTOMER'
                        ? 'border-cyan-500 bg-cyan-50/50 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                        <Wifi className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-xs text-slate-900">Client / WiFi Subscriber</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-tight">
                      Monitor your broadband data usage, view active WiFi vouchers & pay via MoMo.
                    </p>
                  </div>

                  <div
                    onClick={() => setSelectedRole('RESELLER_AGENT')}
                    className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedRole === 'RESELLER_AGENT'
                        ? 'border-cyan-500 bg-cyan-50/50 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                        <Store className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-xs text-slate-900">Reseller / Retail Agent</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-tight">
                      Sell vouchers in your shop with POS thermal printing & 20-30% profit margin.
                    </p>
                  </div>

                  <div
                    onClick={() => setSelectedRole('HOTSPOT_ADMIN')}
                    className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedRole === 'HOTSPOT_ADMIN'
                        ? 'border-cyan-500 bg-cyan-50/50 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-xs text-slate-900">Hotspot Node Franchisee</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-tight">
                      Full node administration: manage MikroTik routers, vouchers & revenue.
                    </p>
                  </div>

                  <div
                    onClick={() => setSelectedRole('TECHNICIAN')}
                    className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedRole === 'TECHNICIAN'
                        ? 'border-cyan-500 bg-cyan-50/50 shadow-xs'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                        <Wrench className="w-4 h-4" />
                      </div>
                      <span className="font-bold text-xs text-slate-900">Field Technician / NOC</span>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-tight">
                      Manage live active sessions, router ping status & antenna diagnostics.
                    </p>
                  </div>
                </div>
              </div>

              {/* Personal Details Form */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ryan Sinani or Namwiwa Cafe"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-slate-50 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Mobile Phone Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="tel"
                      required
                      placeholder="+256 702 061 763"
                      value={phoneNumber}
                      onChange={e => setPhoneNumber(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-slate-50 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="email"
                      placeholder="client@sinaninet.ug"
                      value={emailAddress}
                      onChange={e => setEmailAddress(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-slate-50 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Password / Access PIN
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="password"
                      placeholder="Enter a secure password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent bg-slate-50 focus:bg-white transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Location & Package Choice */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Primary Hotspot / Coverage Area:
                  </label>
                  <select
                    value={selectedHotspot}
                    onChange={e => setSelectedHotspot(e.target.value)}
                    className="w-full py-2 px-3 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-slate-50 focus:bg-white font-medium"
                  >
                    {hotspots.map(h => (
                      <option key={h.id} value={h.id}>
                        {h.name} ({h.district} District)
                      </option>
                    ))}
                    <option value="all">All Hotspot Zones (Regional)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Interested Internet Plan:
                  </label>
                  <select
                    value={selectedPackage}
                    onChange={e => setSelectedPackage(e.target.value)}
                    className="w-full py-2 px-3 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-slate-50 focus:bg-white font-medium"
                  >
                    {packages.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name} - UGX {p.price.toLocaleString()} ({p.download_speed_mbps} Mbps)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Physical Address / Trading Centre:
                </label>
                <input
                  type="text"
                  placeholder="e.g. Plot 14 Main Street, Namwiwa Town"
                  value={physicalAddress}
                  onChange={e => setPhysicalAddress(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-slate-50 focus:bg-white transition-colors"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs tracking-wide shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
                >
                  <Sparkles className="w-4 h-4 text-cyan-200" />
                  {isSubmitting ? 'Creating Your Account...' : 'Complete Registration & Open Dashboard'}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-center text-[11px] text-slate-400 mt-2">
                  By registering, you get immediate access to the SinaniNet admin workspace and billing features.
                </p>
              </div>
            </form>
          )}

          {/* TAB 2: SIGN IN */}
          {activeTab === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Phone Number, Username, or Email
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    required
                    placeholder="+256 702 061 763 or ryan_admin"
                    value={loginIdentifier}
                    onChange={e => setLoginIdentifier(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-slate-50 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-slate-50 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs tracking-wide shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <LogIn className="w-4 h-4 text-cyan-400" />
                  {isSubmitting ? 'Signing In...' : 'Sign In to Dashboard'}
                </button>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-center">
                <p className="text-xs text-slate-600">
                  Don't have an account yet?{' '}
                  <button
                    type="button"
                    onClick={() => setActiveTab('register')}
                    className="text-cyan-600 font-bold hover:underline"
                  >
                    Register here for instant access
                  </button>
                </p>
              </div>
            </form>
          )}

          {/* TAB 3: QUICK DEMO PROFILES */}
          {activeTab === 'demo' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500 mb-3">
                Click any role profile below to instantly experience SinaniNet SaaS from that user's perspective:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {users.slice(0, 6).map(u => (
                  <div
                    key={u.id}
                    onClick={() => handleDemoSelect(u.id)}
                    className="p-3 rounded-xl border border-slate-200 hover:border-cyan-500 hover:bg-cyan-50/40 cursor-pointer transition-all flex items-center justify-between group shadow-2xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-slate-900 text-cyan-400 font-black text-xs flex items-center justify-center shrink-0">
                        {u.name?.slice(0, 2).toUpperCase() || 'SN'}
                      </div>
                      <div>
                        <div className="font-bold text-xs text-slate-900 group-hover:text-cyan-700 transition-colors">
                          {u.name}
                        </div>
                        <div className="text-[10px] text-slate-500 font-medium">
                          {u.role.replace('_', ' ')} • {u.phone}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-cyan-600 bg-cyan-100/60 px-2 py-0.5 rounded-md group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                      Switch →
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
