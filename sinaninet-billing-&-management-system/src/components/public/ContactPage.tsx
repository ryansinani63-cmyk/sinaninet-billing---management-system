import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  MessageSquare,
  ShieldCheck
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { websiteSettings, hotspots, addContactMessage } = useApp();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('WiFi Installation');
  const [hotspotLoc, setHotspotLoc] = useState('Namwiwa');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) return;

    addContactMessage({
      name: fullName,
      phone,
      email,
      service_interest: service,
      hotspot_location: hotspotLoc,
      message: message || 'No extra remarks'
    });

    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 bg-cyan-100 px-3 py-1 rounded-full">
            24/7 Customer Care & Engineering Support
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 font-['Outfit']">
            Get in Touch with SinaniNet
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Have questions about WiFi vouchers, business dedicated internet, signal boosters, or CCTV installation? We are here to help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Direct Contact Cards */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-lg font-bold text-slate-900 font-['Outfit']">Direct Contact</h3>
              
              <div className="space-y-3 text-sm">
                <a href="tel:+256702061763" className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-cyan-50 text-slate-800 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Direct Calls & Hotline</div>
                    <div className="font-bold">+256 702 061 763</div>
                  </div>
                </a>

                <a 
                  href="https://wa.me/256702061763?text=Hello%20SinaniNet,%20I%20need%20support." 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-200 text-emerald-800 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-emerald-700 font-medium">WhatsApp Support</div>
                    <div className="font-bold">+256 702 061 763</div>
                  </div>
                </a>

                <a href="mailto:sinaninet@gmail.com" className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 hover:bg-cyan-50 text-slate-800 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Official Email</div>
                    <div className="font-bold">sinaninet@gmail.com</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
              <h3 className="text-lg font-bold text-slate-900 font-['Outfit'] flex items-center gap-2">
                <MapPin className="w-5 h-5 text-cyan-600" />
                <span>Primary Service Areas</span>
              </h3>
              <ul className="text-xs text-slate-600 space-y-2">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                  <span><strong>Namwiwa Town Council:</strong> Main Street & Trading Centre</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                  <span><strong>Kaliro Town Council:</strong> Post Office Rd & Bus Park</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                  <span><strong>Bugiri Municipality:</strong> Highway Commercial Arcades</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                  <span><strong>Iganga Town:</strong> Metro Hub & Surrounding Centers</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-md">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-black text-slate-900 font-['Outfit']">
                    Send Us an Inquiry
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill in your details below and an engineer or support agent will follow up promptly.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Bosco"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Phone Number (WhatsApp / Calls) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +256 702 061 763"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Service of Interest
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white"
                    >
                      <option value="WiFi Installation">WiFi Installation & Signal Booster</option>
                      <option value="Reliable Internet">Home & Business Dedicated Internet</option>
                      <option value="CCTV Installation">CCTV Security Camera Setup</option>
                      <option value="Computer Networking">Computer Networking & Fiber Cabling</option>
                      <option value="Hotspot Management">Hotspot Management & Billing Partnership</option>
                      <option value="Voucher Reseller">Become a Voucher Reseller Agent</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Your Location / District
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Namwiwa, Kaliro, Bugiri, etc."
                      value={hotspotLoc}
                      onChange={(e) => setHotspotLoc(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Your Message / Requirements
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us more about your location, number of users, or any specific requirements..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>SUBMIT INQUIRY</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 font-['Outfit']">Thank You!</h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  Your message has been logged in our system. A SinaniNet representative will reach out via phone or WhatsApp shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
