import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  MapPin, 
  Radio, 
  Wifi, 
  Phone, 
  MessageSquare, 
  CheckCircle2, 
  ArrowRight, 
  Signal, 
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react';

export const CoveragePage: React.FC = () => {
  const { hotspots, websiteSettings, setAppMode, setPublicView } = useApp();
  const [selectedHotspot, setSelectedHotspot] = useState(hotspots[0]);

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Header */}
      <section className="relative pt-12 pb-16 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#00f2ff_1px,transparent_1px)] [background-size:20px_20px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>High-Gain Wireless Grid Coverage</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-['Outfit'] tracking-tight max-w-3xl mx-auto">
            Live Hotspot Coverage Nodes Across <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-300">Eastern Uganda</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Our multi-gigabit wireless transmission nodes provide uninterrupted broadband in town centers, markets, and institutions across Kaliro, Namwiwa, and Bugiri.
          </p>
        </div>
      </section>

      {/* Interactive Coverage Hub */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Hotspot List */}
          <div className="space-y-3 bg-white p-5 rounded-3xl border border-slate-200 shadow-2xs">
            <h2 className="text-base font-bold text-slate-900 font-['Outfit'] flex items-center justify-between">
              <span>Operational Nodes</span>
              <span className="text-xs text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded font-mono">{hotspots.length} Active</span>
            </h2>

            <div className="space-y-2 pt-2">
              {hotspots.map((hs) => {
                const isSelected = selectedHotspot?.id === hs.id;
                return (
                  <div
                    key={hs.id}
                    onClick={() => setSelectedHotspot(hs)}
                    className={`p-4 rounded-2xl cursor-pointer border transition-all ${
                      isSelected 
                        ? 'border-cyan-500 bg-cyan-50/60 shadow-xs' 
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm text-slate-900">{hs.name}</h3>
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {hs.status}
                      </span>
                    </div>

                    <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{hs.location_area}, {hs.district}</span>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-[11px] text-slate-600 pt-2 border-t border-slate-100">
                      <span>Radius: <strong>{hs.coverage_radius_meters}m</strong></span>
                      <span className="text-cyan-700 font-bold">Connect WiFi →</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Node Detail & Signal Booster Installation Prompt */}
          <div className="lg:col-span-2 space-y-6">
            {selectedHotspot && (
              <div className="bg-white rounded-3xl border border-slate-200 shadow-2xs p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div>
                    <span className="text-xs font-mono font-bold text-cyan-600 uppercase">Selected Coverage Node</span>
                    <h2 className="text-2xl font-black text-slate-900 font-['Outfit']">{selectedHotspot.name}</h2>
                    <p className="text-xs text-slate-500 mt-0.5">{selectedHotspot.location_area}, {selectedHotspot.district} District</p>
                  </div>

                  <button
                    onClick={() => {
                      setAppMode('portal');
                      setPublicView('portal');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors"
                  >
                    <Wifi className="w-4 h-4" />
                    <span>Connect at this Hotspot</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Coverage Radius</span>
                    <div className="text-xl font-black text-slate-900 font-['Outfit'] mt-1">{selectedHotspot.coverage_radius_meters} Meters</div>
                    <span className="text-[11px] text-slate-500">Omni-directional high gain</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Node Station Contact</span>
                    <div className="text-sm font-bold text-slate-900 mt-1">{selectedHotspot.contact_person || 'Station Admin'}</div>
                    <span className="text-[11px] font-mono text-cyan-700 font-bold">{selectedHotspot.contact_phone}</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Node Status</span>
                    <div className="text-xl font-black text-emerald-600 font-['Outfit'] mt-1">ONLINE 100%</div>
                    <span className="text-[11px] text-slate-500">Solar + Umeme Backup</span>
                  </div>
                </div>

                {/* Signal Booster Banner in Node Details */}
                <div className="p-6 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-white space-y-3">
                  <div className="flex items-center gap-2 font-black text-base font-['Outfit']">
                    <Signal className="w-5 h-5" />
                    <span>Live Further Away or Experiencing Low WiFi Signal?</span>
                  </div>
                  <p className="text-xs text-amber-50 leading-relaxed">
                    If your home, shop, clinic, or school is slightly outside our direct line-of-sight or you receive weak bars indoors, <strong>SinaniNet installs external client antennas (CPE) & indoor signal boosters</strong> at low cost to bring full 5-bar ultra-speed WiFi straight to your living room.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`https://wa.me/256702061763?text=Hello%20SinaniNet,%20I%20am%20near%20${encodeURIComponent(selectedHotspot.name)}%20and%20need%20a%20WiFi%20Signal%20Booster%20installation.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl bg-white text-slate-950 font-bold text-xs flex items-center gap-2 shadow-xs hover:bg-amber-50"
                    >
                      <MessageSquare className="w-4 h-4 text-emerald-600" />
                      <span>Request Booster on WhatsApp</span>
                    </a>
                    <a
                      href="tel:+256702061763"
                      className="px-4 py-2 rounded-xl bg-slate-900/40 text-white font-bold text-xs flex items-center gap-2 hover:bg-slate-900/60"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call +256 702 061 763</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
