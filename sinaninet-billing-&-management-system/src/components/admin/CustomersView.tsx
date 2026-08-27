import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Customer } from '../../types';
import { 
  Users, 
  Plus, 
  Search, 
  Phone, 
  MessageSquare, 
  Mail, 
  MapPin, 
  Edit, 
  Trash2, 
  CreditCard, 
  CheckCircle2, 
  Building, 
  Home, 
  Store,
  DollarSign
} from 'lucide-react';

export const CustomersView: React.FC = () => {
  const { 
    scopedCustomers, 
    addCustomer, 
    updateCustomer, 
    deleteCustomer, 
    hotspots, 
    currentHotspotId,
    payments 
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [accountTypeFilter, setAccountTypeFilter] = useState<string>('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  // Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [accountType, setAccountType] = useState<'HOTSPOT_VOUCHER' | 'HOME_BROADBAND' | 'BUSINESS_DEDICATED' | 'RESELLER_AGENT' | 'STAFF'>('HOTSPOT_VOUCHER');
  const [hotspotId, setHotspotId] = useState(currentHotspotId === 'all' ? (hotspots[0]?.id || 'hs_namwiwa') : currentHotspotId);
  const [address, setAddress] = useState('');
  const [status, setStatus] = useState<'ACTIVE' | 'SUSPENDED' | 'INACTIVE'>('ACTIVE');
  const [balance, setBalance] = useState<number>(0);
  const [notes, setNotes] = useState('');

  const filteredCustomers = scopedCustomers.filter(c => {
    const matchesSearch = c.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.phone.includes(searchTerm) ||
                          c.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = accountTypeFilter === 'ALL' || c.account_type === accountTypeFilter;
    return matchesSearch && matchesType;
  });

  const openAdd = () => {
    setEditingCustomer(null);
    setFullName('');
    setPhone('+256 7');
    setEmail('');
    setAccountType('HOTSPOT_VOUCHER');
    setHotspotId(currentHotspotId === 'all' ? (hotspots[0]?.id || 'hs_namwiwa') : currentHotspotId);
    setAddress('');
    setStatus('ACTIVE');
    setBalance(0);
    setNotes('');
    setModalOpen(true);
  };

  const openEdit = (c: Customer) => {
    setEditingCustomer(c);
    setFullName(c.full_name);
    setPhone(c.phone);
    setEmail(c.email);
    setAccountType(c.account_type);
    setHotspotId(c.hotspot_id);
    setAddress(c.address);
    setStatus(c.status);
    setBalance(c.balance);
    setNotes(c.notes);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) return;

    if (editingCustomer) {
      updateCustomer(editingCustomer.id, {
        full_name: fullName,
        phone,
        email,
        account_type: accountType,
        hotspot_id: hotspotId,
        address,
        status,
        balance,
        notes
      });
    } else {
      addCustomer({
        full_name: fullName,
        phone,
        email,
        account_type: accountType,
        hotspot_id: hotspotId,
        address,
        status,
        balance,
        notes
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
            <Users className="w-6 h-6 text-cyan-600" />
            <span>Customers & Resellers Directory</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage Hotspot Retail Users, Home Broadband Clients, Dedicated Enterprise Accounts, and Voucher Reseller Agents.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Customer</span>
        </button>
      </div>

      {/* Filter & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, phone number, or address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:border-cyan-600 focus:outline-hidden"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 text-xs font-bold text-slate-600">
          {(['ALL', 'HOTSPOT_VOUCHER', 'HOME_BROADBAND', 'BUSINESS_DEDICATED', 'RESELLER_AGENT'] as const).map(t => (
            <button
              key={t}
              onClick={() => setAccountTypeFilter(t)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                accountTypeFilter === t ? 'bg-cyan-600 text-white shadow-xs' : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              {t.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Customer Cards & Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Customer Name & Contacts</th>
                <th className="p-3.5">Account Type</th>
                <th className="p-3.5">Assigned Hotspot</th>
                <th className="p-3.5">Physical Address</th>
                <th className="p-3.5">Wallet / Balance</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((c) => {
                  const hs = hotspots.find(h => h.id === c.hotspot_id);
                  const cleanPhone = c.phone.replace(/[^0-9]/g, '');

                  return (
                    <tr key={c.id} className="hover:bg-slate-50">
                      <td className="p-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-slate-900 text-white font-bold flex items-center justify-center text-xs">
                            {c.full_name.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 text-sm">{c.full_name}</div>
                            <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                              <span className="font-mono">{c.phone}</span>
                              {c.email && <span>• {c.email}</span>}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="p-3.5">
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                          c.account_type === 'BUSINESS_DEDICATED' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                          c.account_type === 'HOME_BROADBAND' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                          c.account_type === 'RESELLER_AGENT' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {c.account_type.replace('_', ' ')}
                        </span>
                      </td>

                      <td className="p-3.5 text-slate-700 font-semibold">
                        {hs?.name || 'All Hotspots'}
                      </td>

                      <td className="p-3.5 text-slate-600">
                        {c.address || '—'}
                      </td>

                      <td className="p-3.5">
                        <span className={`font-black font-['Outfit'] ${c.balance >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                          UGX {c.balance.toLocaleString()}
                        </span>
                      </td>

                      <td className="p-3.5">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          c.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          c.status === 'SUSPENDED' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                          'bg-slate-100 text-slate-600'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${c.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                          {c.status}
                        </span>
                      </td>

                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* WhatsApp Shortcut */}
                          <a
                            href={`https://wa.me/${cleanPhone.startsWith('0') ? '256' + cleanPhone.substring(1) : cleanPhone}?text=Hello%20${encodeURIComponent(c.full_name)},%20SinaniNet%20Hotspot%20team%20contacting%20you.`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg border border-emerald-200 hover:bg-emerald-50 text-emerald-700"
                            title="Chat on WhatsApp"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                          </a>

                          <button
                            onClick={() => openEdit(c)}
                            className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600"
                            title="Edit Customer"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => {
                              if (confirm(`Delete customer profile "${c.full_name}"?`)) {
                                deleteCustomer(c.id);
                              }
                            }}
                            className="p-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-600"
                            title="Delete Customer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    No customers found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Customer Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h2 className="text-xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
                <Users className="w-5 h-5 text-cyan-600" />
                <span>{editingCustomer ? 'Edit Customer Profile' : 'Register Customer Account'}</span>
              </h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold p-1">✕</button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Juliet Namaganda"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Phone Number (MoMo / Calls) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+256 702 123 456"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Account Category</label>
                  <select
                    value={accountType}
                    onChange={(e: any) => setAccountType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white"
                  >
                    <option value="HOTSPOT_VOUCHER">Hotspot Voucher User</option>
                    <option value="HOME_BROADBAND">Home Broadband Client</option>
                    <option value="BUSINESS_DEDICATED">Business Dedicated Internet</option>
                    <option value="RESELLER_AGENT">Voucher Retail Reseller Agent</option>
                    <option value="STAFF">Internal Staff</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Hotspot Location</label>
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="juliet@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Physical Address / Shop</label>
                  <input
                    type="text"
                    placeholder="e.g. Shop 4, Namwiwa Market"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Opening Balance (UGX)</label>
                  <input
                    type="number"
                    value={balance}
                    onChange={(e) => setBalance(parseInt(e.target.value) || 0)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e: any) => setStatus(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white"
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="SUSPENDED">SUSPENDED</option>
                    <option value="INACTIVE">INACTIVE</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Internal Notes</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Notes about signal booster antenna, equipment loaned, or reseller commission terms..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                ></textarea>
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
                  {editingCustomer ? 'Save Customer' : 'Register Customer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
