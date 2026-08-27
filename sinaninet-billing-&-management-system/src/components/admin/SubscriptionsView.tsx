import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Subscription } from '../../types';
import { 
  CalendarClock, 
  Plus, 
  Search, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  RefreshCw, 
  Trash2, 
  Edit,
  DollarSign
} from 'lucide-react';

export const SubscriptionsView: React.FC = () => {
  const { 
    subscriptions, 
    addSubscription, 
    renewSubscription, 
    cancelSubscription, 
    scopedCustomers, 
    scopedPackages, 
    hotspots, 
    currentHotspotId 
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [modalOpen, setModalOpen] = useState(false);

  // Form State
  const [customerId, setCustomerId] = useState(scopedCustomers[0]?.id || '');
  const [packageId, setPackageId] = useState(scopedPackages[0]?.id || '');
  const [hotspotId, setHotspotId] = useState(currentHotspotId === 'all' ? (hotspots[0]?.id || 'hs_namwiwa') : currentHotspotId);
  const [autoRenew, setAutoRenew] = useState(true);

  const filteredSubs = subscriptions.filter(s => {
    if (currentHotspotId !== 'all' && s.hotspot_id !== currentHotspotId) return false;
    const matchesSearch = s.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.package_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateSub = (e: React.FormEvent) => {
    e.preventDefault();
    const cust = scopedCustomers.find(c => c.id === customerId);
    const pkg = scopedPackages.find(p => p.id === packageId);
    if (!cust || !pkg) return;

    const startDate = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + (pkg.validity_unit === 'MONTHS' ? pkg.validity_value * 30 : pkg.validity_value));
    const expiryDate = expiry.toISOString().replace('T', ' ').substring(0, 19);

    addSubscription({
      customer_id: cust.id,
      customer_name: cust.full_name,
      package_id: pkg.id,
      package_name: pkg.name,
      hotspot_id: hotspotId,
      start_date: startDate,
      expiry_date: expiryDate,
      price: pkg.price,
      status: 'ACTIVE',
      auto_renew: autoRenew
    });

    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <CalendarClock className="w-6 h-6 text-cyan-600" />
            <span>Recurring Subscriptions & Expiry Tracker</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage recurring monthly home broadband and business dedicated internet subscriptions with automated renewal prompts.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Subscription</span>
        </button>
      </div>

      {/* Filter & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by customer name or package..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:border-cyan-600 focus:outline-hidden"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 text-xs font-bold text-slate-600">
          {(['ALL', 'ACTIVE', 'EXPIRED', 'PENDING', 'SUSPENDED'] as const).map(st => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                statusFilter === st ? 'bg-cyan-600 text-white shadow-xs' : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Subscriptions Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Customer Name</th>
                <th className="p-3.5">Package & Price</th>
                <th className="p-3.5">Hotspot Location</th>
                <th className="p-3.5">Start Date</th>
                <th className="p-3.5">Expiry Date</th>
                <th className="p-3.5">Auto Renew</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredSubs.length > 0 ? (
                filteredSubs.map((sub) => {
                  const hs = hotspots.find(h => h.id === sub.hotspot_id);

                  return (
                    <tr key={sub.id} className="hover:bg-slate-50">
                      <td className="p-3.5">
                        <div className="font-bold text-slate-900 text-sm">{sub.customer_name}</div>
                      </td>

                      <td className="p-3.5">
                        <div className="font-bold text-slate-800">{sub.package_name}</div>
                        <div className="text-emerald-600 font-bold">UGX {sub.price.toLocaleString()}</div>
                      </td>

                      <td className="p-3.5 text-slate-600">
                        {hs?.name || 'All Hotspots'}
                      </td>

                      <td className="p-3.5 text-slate-500 font-mono">
                        {sub.start_date.split(' ')[0]}
                      </td>

                      <td className="p-3.5 font-mono font-bold text-slate-900">
                        {sub.expiry_date.split(' ')[0]}
                      </td>

                      <td className="p-3.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          sub.auto_renew ? 'bg-cyan-50 text-cyan-800' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {sub.auto_renew ? 'Enabled' : 'Manual'}
                        </span>
                      </td>

                      <td className="p-3.5">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          sub.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          sub.status === 'EXPIRED' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                          'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${sub.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                          {sub.status}
                        </span>
                      </td>

                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => renewSubscription(sub.id, 30)}
                            className="px-2.5 py-1.5 rounded-lg border border-emerald-200 hover:bg-emerald-50 text-emerald-700 font-bold text-xs flex items-center gap-1"
                            title="Renew for 30 Days"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            <span>Renew</span>
                          </button>

                          {sub.status !== 'CANCELLED' && (
                            <button
                              onClick={() => cancelSubscription(sub.id)}
                              className="p-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-600"
                              title="Cancel Subscription"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-400">
                    No subscriptions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Subscription Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h2 className="text-xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
                <CalendarClock className="w-5 h-5 text-cyan-600" />
                <span>Create New Subscription</span>
              </h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold p-1">✕</button>
            </div>

            <form onSubmit={handleCreateSub} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Select Customer *</label>
                <select
                  value={customerId}
                  onChange={(e) => setCustomerId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden font-bold bg-white"
                >
                  {scopedCustomers.map(c => (
                    <option key={c.id} value={c.id}>{c.full_name} ({c.phone})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Select Internet Package *</label>
                <select
                  value={packageId}
                  onChange={(e) => setPackageId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden font-bold bg-white"
                >
                  {scopedPackages.map(p => (
                    <option key={p.id} value={p.id}>{p.name} — UGX {p.price.toLocaleString()} ({p.validity_value} {p.validity_unit})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Hotspot Node</label>
                <select
                  value={hotspotId}
                  onChange={(e) => setHotspotId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white"
                >
                  {hotspots.map(h => (
                    <option key={h.id} value={h.id}>{h.name}</option>
                  ))}
                </select>
              </div>

              <div className="pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700">
                  <input
                    type="checkbox"
                    checked={autoRenew}
                    onChange={(e) => setAutoRenew(e.target.checked)}
                    className="rounded text-cyan-600 focus:ring-cyan-500 w-4 h-4"
                  />
                  <span>Enable Automatic Monthly Renewal Reminders</span>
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
                  Activate Subscription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
