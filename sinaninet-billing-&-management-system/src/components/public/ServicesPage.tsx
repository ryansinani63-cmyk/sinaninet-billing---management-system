import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Wifi, 
  CheckCircle2, 
  Phone, 
  ArrowRight, 
  Camera, 
  Network, 
  Radio, 
  CreditCard, 
  ShieldCheck, 
  Globe,
  Sliders,
  Award
} from 'lucide-react';

export const ServicesPage: React.FC = () => {
  const { websiteServices, setPublicView } = useApp();
  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-slate-950 text-white py-16 sm:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950 border border-cyan-800 text-cyan-300 text-xs font-bold uppercase tracking-wider">
            Enterprise & Retail Solutions
          </div>
          <h1 className="text-4xl sm:text-5xl font-black font-['Outfit']">
            Our Telecommunication & IT Services
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
            From rural town hotspot connectivity to enterprise fiber, high-resolution CCTV security, and MikroTik network engineering across Uganda.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {websiteServices.map((srv, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div 
                key={srv.id}
                className={`bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm flex flex-col ${
                  isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'
                } gap-10 items-center`}
              >
                <div className="w-full lg:w-1/2 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-cyan-50 text-cyan-700 text-xs font-bold uppercase tracking-wider">
                    Service 0{idx + 1}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 font-['Outfit']">
                    {srv.title}
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {srv.description}
                  </p>

                  <div className="space-y-2 pt-2">
                    {srv.features.map((f, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm text-slate-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 flex items-center gap-4">
                    <a
                      href={`https://wa.me/256702061763?text=Hello%20SinaniNet,%20I%20want%20to%20inquire%20about%20${encodeURIComponent(srv.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center gap-2 shadow-md"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Get Instant Quote</span>
                    </a>
                    <button
                      onClick={() => setPublicView('contact')}
                      className="px-5 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-xs"
                    >
                      Book Site Survey
                    </button>
                  </div>
                </div>

                <div className="w-full lg:w-1/2 h-72 sm:h-96 rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                  <img 
                    src={srv.image_url} 
                    alt={srv.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
