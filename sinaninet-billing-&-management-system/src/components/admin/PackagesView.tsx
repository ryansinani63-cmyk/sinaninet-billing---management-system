import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { InternetPackage } from '../../types';
import { 
  Package, 
  Plus, 
  Edit, 
  Trash2, 
  Zap, 
  Clock, 
  CheckCircle2, 
  Sliders, 
  Radio, 
  DownloadCloud, 
  UploadCloud, 
  Copy,
  Layers,
  Sparkles
} from 'lucide-react';

export const PackagesView: React.FC = () => {
  const { 
    scopedPackages, 
    addPackage, 
    updatePackage, 
    deletePackage, 
    hotspots, 
    currentHotspotId,
    vouchers 
  } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingPkg, setEditingPkg] = useState<InternetPackage | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [hotspotId, setHotspotId] = useState('all');
  const [price, setPrice] = useState<number>(1000);
  const [validityVal, setValidityVal] = useState<number>(24);
  const [validityUnit, setValidityUnit] = useState<'MINUTES' | 'HOURS' | 'DAYS' | 'WEEKS' | 'MONTHS'>('HOURS');
  const [downloadMbps, setDownloadMbps] = useState<number>(10);
  const [uploadMbps, setUploadMbps] = useState<number>(5);
  const [quotaMb, setQuotaMb] = useState<number>(0); // 0 = unlimited
  const [deviceLimit, setDeviceLimit] = useState<number>(1);
  const [sharedUsers, setSharedUsers] = useState<number>(1);
  const [burstDownload, setBurstDownload] = useState<number>(15);
  const [burstUpload, setBurstUpload] = useState<number>(8);
  const [mikrotikProfile, setMikrotikProfile] = useState('prof_24h_10m');
  const [description, setDescription] = useState('');
  const [isPublic, setIsPublic] = useState(true);
  const [status, setStatus] = useState<'ACTIVE' | 'INACTIVE'>('ACTIVE');

  const openAdd = () => {
    setEditingPkg(null);
    setName('');
    setHotspotId(currentHotspotId === 'all' ? 'all' : currentHotspotId);
    setPrice(1000);
    setValidityVal(24);
    setValidityUnit('HOURS');
    setDownloadMbps(10);
    setUploadMbps(5);
    setQuotaMb(0);
    setDeviceLimit(1);
    setSharedUsers(1);
    setBurstDownload(15);
    setBurstUpload(8);
    setMikrotikProfile('prof_standard_10m');
    setDescription('High-speed unlimited WiFi for browsing, WhatsApp, YouTube, and downloads.');
    setIsPublic(true);
    setStatus('ACTIVE');
    setModalOpen(true);
  };

  const openEdit = (pkg: InternetPackage) => {
    setEditingPkg(pkg);
    setName(pkg.name);
    setHotspotId(pkg.hotspot_id);
    setPrice(pkg.price);
    setValidityVal(pkg.validity_value);
    setValidityUnit(pkg.validity_unit);
    setDownloadMbps(pkg.download_speed_mbps);
    setUploadMbps(pkg.upload_speed_mbps);
    setQuotaMb(pkg.data_quota_mb || 0);
    setDeviceLimit(pkg.device_limit);
    setSharedUsers(pkg.shared_users_limit);
    setBurstDownload(pkg.burst_download_mbps || 0);
    setBurstUpload(pkg.burst_upload_mbps || 0);
    setMikrotikProfile(pkg.mikrotik_profile_name);
    setDescription(pkg.description);
    setIsPublic(pkg.is_public);
    setStatus(pkg.status);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || price <= 0) return;

    if (editingPkg) {
      updatePackage(editingPkg.id, {
        name,
        hotspot_id: hotspotId,
        price,
        validity_value: validityVal,
        validity_unit: validityUnit,
        download_speed_mbps: downloadMbps,
        upload_speed_mbps: uploadMbps,
        data_quota_mb: quotaMb,
        device_limit: deviceLimit,
        shared_users_limit: sharedUsers,
        burst_download_mbps: burstDownload,
        burst_upload_mbps: burstUpload,
        mikrotik_profile_name: mikrotikProfile || `prof_${validityVal}${validityUnit[0]}_${downloadMbps}m`,
        description,
        is_public: isPublic,
        status
      });
    } else {
      addPackage({
        name,
        hotspot_id: hotspotId,
        price,
        currency: 'UGX',
        validity_value: validityVal,
        validity_unit: validityUnit,
        download_speed_mbps: downloadMbps,
        upload_speed_mbps: uploadMbps,
        data_quota_mb: quotaMb,
        device_limit: deviceLimit,
        shared_users_limit: sharedUsers,
        burst_download_mbps: burstDownload,
        burst_upload_mbps: burstUpload,
        mikrotik_profile_name: mikrotikProfile || `prof_${validityVal}${validityUnit[0]}_${downloadMbps}m`,
        description,
        is_public: isPublic,
        status
      });
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <Package className="w-6 h-6 text-cyan-600" />
            <span>Internet Packages & Bandwidth Profiles</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure time-based and volume-based packages, prices in UGX, MikroTik rate-limits (Burst/QoS), and public portal visibility.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create Internet Package</span>
        </button>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {scopedPackages.map((pkg) => {
          const pkgVouchersCount = vouchers.filter(v => v.package_id === pkg.id).length;
          const hs = hotspots.find(h => h.id === pkg.hotspot_id);

          return (
            <div 
              key={pkg.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md ${
                    pkg.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {pkg.status}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    {pkg.hotspot_id === 'all' ? 'All Hotspots (Global)' : (hs?.name || 'Local')}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 font-['Outfit']">{pkg.name}</h3>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="text-2xl font-black text-slate-900 font-['Outfit']">
                      UGX {pkg.price.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{pkg.description}</p>
                </div>

                {/* Specs Box */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5 font-medium">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Validity Period:</span>
                    <span className="font-bold text-slate-900">{pkg.validity_value} {pkg.validity_unit}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Speed (Down / Up):</span>
                    <span className="font-bold text-cyan-700">{pkg.download_speed_mbps}M / {pkg.upload_speed_mbps}M</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Data Quota:</span>
                    <span className="font-bold text-emerald-600">
                      {pkg.data_quota_mb === 0 ? 'Unlimited' : `${(pkg.data_quota_mb / 1024).toFixed(1)} GB`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Device Limit:</span>
                    <span className="font-bold text-slate-900">{pkg.device_limit} Device</span>
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-slate-200 text-[11px]">
                    <span className="text-slate-400">MikroTik Profile:</span>
                    <span className="font-mono text-slate-600 truncate max-w-[120px]">{pkg.mikrotik_profile_name}</span>
                  </div>
                </div>

                <div className="text-[11px] text-slate-500 flex items-center justify-between">
                  <span>Issued Vouchers: <strong>{pkgVouchersCount}</strong></span>
                  <span>{pkg.is_public ? '✓ Public on Website' : 'Hidden / Private'}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => openEdit(pkg)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-1.5"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Edit Package</span>
                </button>

                <button
                  onClick={() => {
                    if (confirm(`Delete package "${pkg.name}"?`)) {
                      deletePackage(pkg.id);
                    }
                  }}
                  className="p-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-600"
                  title="Delete Package"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Package Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h2 className="text-xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
                <Package className="w-5 h-5 text-cyan-600" />
                <span>{editingPkg ? 'Edit Internet Package' : 'Create Internet Package'}</span>
              </h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold p-1">✕</button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Package Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 24 Hours Unlimited"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Hotspot Scope</label>
                  <select
                    value={hotspotId}
                    onChange={(e) => setHotspotId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white"
                  >
                    <option value="all">All Hotspots (Global)</option>
                    {hotspots.map(h => (
                      <option key={h.id} value={h.id}>{h.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Price (UGX) *</label>
                  <input
                    type="number"
                    required
                    min="100"
                    step="100"
                    value={price}
                    onChange={(e) => setPrice(parseInt(e.target.value) || 0)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Validity Duration</label>
                  <input
                    type="number"
                    min="1"
                    value={validityVal}
                    onChange={(e) => setValidityVal(parseInt(e.target.value) || 1)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Duration Unit</label>
                  <select
                    value={validityUnit}
                    onChange={(e: any) => setValidityUnit(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white"
                  >
                    <option value="MINUTES">Minutes</option>
                    <option value="HOURS">Hours</option>
                    <option value="DAYS">Days</option>
                    <option value="WEEKS">Weeks</option>
                    <option value="MONTHS">Months</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Download Speed (Mbps)</label>
                  <input
                    type="number"
                    min="1"
                    value={downloadMbps}
                    onChange={(e) => setDownloadMbps(parseInt(e.target.value) || 1)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Upload Speed (Mbps)</label>
                  <input
                    type="number"
                    min="1"
                    value={uploadMbps}
                    onChange={(e) => setUploadMbps(parseInt(e.target.value) || 1)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Quota (MB) [0=Unlimited]</label>
                  <input
                    type="number"
                    value={quotaMb}
                    onChange={(e) => setQuotaMb(parseInt(e.target.value) || 0)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Max Devices</label>
                  <input
                    type="number"
                    min="1"
                    value={deviceLimit}
                    onChange={(e) => setDeviceLimit(parseInt(e.target.value) || 1)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">MikroTik Profile Name</label>
                  <input
                    type="text"
                    value={mikrotikProfile}
                    onChange={(e) => setMikrotikProfile(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Package Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                ></textarea>
              </div>

              <div className="flex items-center gap-6 pt-1 text-xs font-bold text-slate-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublic}
                    onChange={(e) => setIsPublic(e.target.checked)}
                    className="rounded text-cyan-600 focus:ring-cyan-500 w-4 h-4"
                  />
                  <span>Show in Public Website & Buy Portal</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={status === 'ACTIVE'}
                    onChange={(e) => setStatus(e.target.checked ? 'ACTIVE' : 'INACTIVE')}
                    className="rounded text-cyan-600 focus:ring-cyan-500 w-4 h-4"
                  />
                  <span>Active for Sales</span>
                </label>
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
                  {editingPkg ? 'Save Changes' : 'Create Package'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
