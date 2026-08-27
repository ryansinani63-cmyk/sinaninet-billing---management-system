import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Hotspot } from '../../types';
import { 
  Building2, 
  Plus, 
  MapPin, 
  Phone, 
  Mail, 
  Edit, 
  Trash2, 
  Radio, 
  CheckCircle2, 
  Layers, 
  Globe,
  Settings,
  ChevronRight,
  ExternalLink,
  DollarSign
} from 'lucide-react';

export const HotspotsView: React.FC = () => {
  const { 
    hotspots, 
    addHotspot, 
    updateHotspot, 
    deleteHotspot, 
    setCurrentHotspotId, 
    currentHotspotId,
    setAppMode,
    setSelectedHotspotForPortal,
    payments,
    vouchers,
    sessions,
    routers
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingHotspot, setEditingHotspot] = useState<Hotspot | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [district, setDistrict] = useState('Kaliro District');
  const [tradingCentre, setTradingCentre] = useState('');
  const [address, setAddress] = useState('');
  const [gps, setGps] = useState('');
  const [phone, setPhone] = useState('+256 702 061 763');
  const [email, setEmail] = useState('sinaninet@gmail.com');
  const [status, setStatus] = useState<'ACTIVE' | 'MAINTENANCE' | 'OFFLINE'>('ACTIVE');
  const [description, setDescription] = useState('');
  const [welcomeMsg, setWelcomeMsg] = useState('Welcome to SinaniNet High-Speed Hotspot!');
  const [portalTheme, setPortalTheme] = useState<'cyan' | 'blue' | 'indigo' | 'emerald' | 'amber'>('cyan');
  const [isPublic, setIsPublic] = useState(true);
  const [boosterNotice, setBoosterNotice] = useState(true);

  const openAddModal = () => {
    setEditingHotspot(null);
    setName('');
    setLocation('');
    setDistrict('Kaliro District');
    setTradingCentre('');
    setAddress('');
    setGps('');
    setPhone('+256 702 061 763');
    setEmail('sinaninet@gmail.com');
    setStatus('ACTIVE');
    setDescription('');
    setWelcomeMsg('Welcome to SinaniNet High-Speed Hotspot! Enter your voucher code to connect.');
    setPortalTheme('cyan');
    setIsPublic(true);
    setBoosterNotice(true);
    setModalOpen(true);
  };

  const openEditModal = (hs: Hotspot) => {
    setEditingHotspot(hs);
    setName(hs.name);
    setLocation(hs.location);
    setDistrict(hs.district);
    setTradingCentre(hs.trading_centre);
    setAddress(hs.address);
    setGps(hs.gps_coordinates);
    setPhone(hs.contact_phone);
    setEmail(hs.contact_email);
    setStatus(hs.status);
    setDescription(hs.description);
    setWelcomeMsg(hs.welcome_message);
    setPortalTheme(hs.portal_theme);
    setIsPublic(hs.is_public);
    setBoosterNotice(hs.booster_notice);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !location) return;

    if (editingHotspot) {
      updateHotspot(editingHotspot.id, {
        name,
        location,
        district,
        trading_centre: tradingCentre,
        address,
        gps_coordinates: gps,
        contact_phone: phone,
        contact_email: email,
        status,
        description,
        welcome_message: welcomeMsg,
        portal_theme: portalTheme,
        is_public: isPublic,
        booster_notice: boosterNotice
      });
    } else {
      addHotspot({
        name,
        location,
        district,
        trading_centre: tradingCentre,
        address,
        gps_coordinates: gps,
        contact_phone: phone,
        contact_email: email,
        status,
        description,
        currency: 'UGX',
        timezone: 'Africa/Kampala',
        welcome_message: welcomeMsg,
        portal_theme: portalTheme,
        is_public: isPublic,
        booster_notice: boosterNotice
      });
    }

    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <Building2 className="w-6 h-6 text-cyan-600" />
            <span>Multi-Hotspot Locations Management</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage completely independent hotspot nodes across Uganda with individual MikroTik routers, packages, vouchers, and local branding.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center gap-2 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Hotspot Location</span>
        </button>
      </div>

      {/* Hotspots Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hotspots.map((hs) => {
          const hsRevenue = payments
            .filter(p => p.hotspot_id === hs.id && p.payment_status === 'PAID')
            .reduce((sum, p) => sum + p.amount, 0);
          const hsVouchersCount = vouchers.filter(v => v.hotspot_id === hs.id).length;
          const hsActiveSessions = sessions.filter(s => s.hotspot_id === hs.id).length;
          const hsRouter = routers.find(r => r.hotspot_id === hs.id);
          const isCurrent = currentHotspotId === hs.id;

          return (
            <div
              key={hs.id}
              className={`bg-white rounded-2xl p-6 border transition-all duration-200 flex flex-col justify-between ${
                isCurrent 
                  ? 'border-2 border-cyan-500 shadow-lg ring-4 ring-cyan-50' 
                  : 'border-slate-200 shadow-2xs hover:shadow-md'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full ${
                    hs.status === 'ACTIVE' 
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                      : 'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${hs.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    {hs.status}
                  </span>
                  <span className="text-xs font-semibold text-slate-400 font-mono">{hs.district}</span>
                </div>

                <div>
                  <h3 className="text-xl font-black text-slate-900 font-['Outfit']">{hs.name}</h3>
                  <p className="text-xs font-bold text-cyan-700 mt-0.5">{hs.trading_centre}</p>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">{hs.description}</p>
                </div>

                {/* Hotspot Financials & Users Snapshot */}
                <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Revenue</span>
                    <span className="text-xs font-black text-slate-900 font-['Outfit'] truncate block">
                      UGX {hsRevenue >= 1000 ? `${(hsRevenue / 1000).toFixed(0)}k` : hsRevenue}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Vouchers</span>
                    <span className="text-xs font-black text-cyan-700">{hsVouchersCount}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Active Users</span>
                    <span className="text-xs font-black text-emerald-600">{hsActiveSessions}</span>
                  </div>
                </div>

                {/* Router & Location Info */}
                <div className="space-y-1.5 text-xs text-slate-600 pt-1">
                  <div className="flex items-center gap-2">
                    <Radio className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                    <span className="truncate">Router: <strong>{hsRouter?.name || 'No router linked'}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{hs.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{hs.contact_phone}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-5 mt-5 border-t border-slate-100 space-y-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentHotspotId(hs.id)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold transition-colors ${
                      isCurrent 
                        ? 'bg-cyan-600 text-white shadow-xs' 
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                    }`}
                  >
                    {isCurrent ? '✓ Active Filter Scope' : 'Switch Scope To This'}
                  </button>

                  <button
                    onClick={() => {
                      setSelectedHotspotForPortal(hs.id);
                      setAppMode('portal');
                    }}
                    title="Launch captive portal preview for this hotspot"
                    className="p-2 rounded-xl border border-slate-200 hover:bg-cyan-50 text-cyan-700 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => openEditModal(hs)}
                    className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors"
                    title="Edit hotspot"
                  >
                    <Edit className="w-4 h-4" />
                  </button>

                  {hotspots.length > 1 && (
                    <button
                      onClick={() => {
                        if (confirm(`Are you sure you want to delete "${hs.name}"? This action cannot be undone.`)) {
                          deleteHotspot(hs.id);
                        }
                      }}
                      className="p-2 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-600 transition-colors"
                      title="Delete hotspot"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Hotspot Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h2 className="text-xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
                <Building2 className="w-5 h-5 text-cyan-600" />
                <span>{editingHotspot ? 'Edit Hotspot Details' : 'Add New Independent Hotspot'}</span>
              </h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold p-1">✕</button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Hotspot Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Namwiwa WiFi Hub"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Location / Town *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Namwiwa Town Council"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">District</label>
                  <input
                    type="text"
                    placeholder="e.g. Kaliro District"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Trading Centre / Coverage</label>
                  <input
                    type="text"
                    placeholder="e.g. Namwiwa Market & Taxi Park"
                    value={tradingCentre}
                    onChange={(e) => setTradingCentre(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Physical Address</label>
                  <input
                    type="text"
                    placeholder="e.g. Plot 14, Main St"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">GPS Coordinates</label>
                  <input
                    type="text"
                    placeholder="e.g. 0.8856° N, 33.5123° E"
                    value={gps}
                    onChange={(e) => setGps(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Contact Phone</label>
                  <input
                    type="text"
                    placeholder="+256 702 061 763"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Operational Status</label>
                  <select
                    value={status}
                    onChange={(e: any) => setStatus(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white"
                  >
                    <option value="ACTIVE">ACTIVE (Online)</option>
                    <option value="MAINTENANCE">MAINTENANCE (Notice)</option>
                    <option value="OFFLINE">OFFLINE (Disabled)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe area coverage, towers, and target audience..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                ></textarea>
              </div>

              <div className="pt-2 border-t border-slate-100">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider mb-2">
                  Captive Portal Configuration
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Welcome Message on Login Screen</label>
                    <input
                      type="text"
                      value={welcomeMsg}
                      onChange={(e) => setWelcomeMsg(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                    />
                  </div>

                  <div className="flex items-center gap-6 pt-1 text-xs font-bold text-slate-700">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isPublic}
                        onChange={(e) => setIsPublic(e.target.checked)}
                        className="rounded text-cyan-600 focus:ring-cyan-500 w-4 h-4"
                      />
                      <span>Visible on Public Website</span>
                    </label>

                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={boosterNotice}
                        onChange={(e) => setBoosterNotice(e.target.checked)}
                        className="rounded text-cyan-600 focus:ring-cyan-500 w-4 h-4"
                      />
                      <span>Show Signal Booster Notice</span>
                    </label>
                  </div>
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
                  {editingHotspot ? 'Save Changes' : 'Create Hotspot'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
