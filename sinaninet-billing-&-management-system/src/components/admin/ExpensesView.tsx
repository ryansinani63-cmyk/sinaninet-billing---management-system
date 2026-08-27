import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ExpenseRecord } from '../../types';
import { 
  Receipt, 
  Plus, 
  Search, 
  Trash2, 
  DollarSign, 
  TrendingDown, 
  FileText, 
  Calendar, 
  Building,
  CheckCircle2
} from 'lucide-react';

export const ExpensesView: React.FC = () => {
  const { 
    scopedExpenses, 
    addExpense, 
    deleteExpense, 
    hotspots, 
    currentHotspotId,
    currentUser,
    scopedPayments 
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [modalOpen, setModalOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'BANDWIDTH_UPSTREAM' | 'ELECTRICITY_UMEME' | 'TOWER_RENT' | 'GENERATOR_FUEL' | 'HARDWARE_EQUIPMENT' | 'SALARIES_COMMISSION' | 'MARKETING' | 'MISCELLANEOUS'>('BANDWIDTH_UPSTREAM');
  const [hotspotId, setHotspotId] = useState(currentHotspotId === 'all' ? (hotspots[0]?.id || 'hs_namwiwa') : currentHotspotId);
  const [amount, setAmount] = useState<number>(50000);
  const [vendor, setVendor] = useState('Liquid Intelligent / Airtel Fiber');
  const [receiptRef, setReceiptRef] = useState(`EXP-${Math.floor(100000 + Math.random() * 900000)}`);
  const [description, setDescription] = useState('');

  const filteredExpenses = scopedExpenses.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          e.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          e.receipt_ref.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'ALL' || e.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const totalExpenseAmt = scopedExpenses.reduce((sum, e) => sum + e.amount, 0);
  const totalRevenueAmt = scopedPayments.filter(p => p.payment_status === 'PAID').reduce((sum, p) => sum + p.amount, 0);
  const netOperatingProfit = totalRevenueAmt - totalExpenseAmt;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || amount <= 0) return;

    addExpense({
      title,
      category,
      hotspot_id: hotspotId,
      amount,
      date: new Date().toISOString().replace('T', ' ').substring(0, 19),
      vendor,
      receipt_ref: receiptRef,
      recorded_by: currentUser.full_name,
      description
    });

    setModalOpen(false);
    setTitle('');
    setAmount(50000);
    setDescription('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <Receipt className="w-6 h-6 text-cyan-600" />
            <span>Operating Expense Tracker</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Record bandwidth wholesale uplink bills, Umeme power tokens, tower rent, technician commissions, and hardware assets.
          </p>
        </div>

        <button
          onClick={() => {
            setReceiptRef(`EXP-${Math.floor(100000 + Math.random() * 900000)}`);
            setModalOpen(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Record New Expense</span>
        </button>
      </div>

      {/* Financial Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Operating Expenses</span>
          <p className="text-2xl font-black text-rose-600 font-['Outfit']">UGX {totalExpenseAmt.toLocaleString()}</p>
          <span className="text-[11px] text-slate-500">{scopedExpenses.length} Expense vouchers recorded</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Gross Hotspot Revenue</span>
          <p className="text-2xl font-black text-slate-900 font-['Outfit']">UGX {totalRevenueAmt.toLocaleString()}</p>
          <span className="text-[11px] text-slate-500">From vouchers and subscriptions</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Net Calculated Margin</span>
          <p className={`text-2xl font-black font-['Outfit'] ${netOperatingProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            UGX {netOperatingProfit.toLocaleString()}
          </p>
          <span className="text-[11px] font-bold text-emerald-600">
            {totalRevenueAmt > 0 ? `${((netOperatingProfit / totalRevenueAmt) * 100).toFixed(1)}% Net Margin` : '0%'}
          </span>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search expenses by title, vendor, or receipt ref..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:border-cyan-600 focus:outline-hidden"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 focus:outline-hidden"
        >
          <option value="ALL">All Categories</option>
          <option value="BANDWIDTH_UPSTREAM">Bandwidth Upstream</option>
          <option value="ELECTRICITY_UMEME">Electricity (Umeme / Solar)</option>
          <option value="TOWER_RENT">Tower & Roof Rent</option>
          <option value="GENERATOR_FUEL">Generator Fuel</option>
          <option value="HARDWARE_EQUIPMENT">Hardware & Antennas</option>
          <option value="SALARIES_COMMISSION">Staff Salaries & Commissions</option>
        </select>
      </div>

      {/* Expenses Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Expense Item & Ref</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Vendor / Payee</th>
                <th className="p-3.5">Hotspot Location</th>
                <th className="p-3.5">Amount (UGX)</th>
                <th className="p-3.5">Recorded By & Date</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredExpenses.length > 0 ? (
                filteredExpenses.map((exp) => {
                  const hs = hotspots.find(h => h.id === exp.hotspot_id);

                  return (
                    <tr key={exp.id} className="hover:bg-slate-50">
                      <td className="p-3.5">
                        <div className="font-bold text-slate-900">{exp.title}</div>
                        <div className="font-mono text-[10px] text-slate-400">{exp.receipt_ref}</div>
                      </td>

                      <td className="p-3.5">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {exp.category.replace('_', ' ')}
                        </span>
                      </td>

                      <td className="p-3.5 text-slate-800 font-semibold">
                        {exp.vendor}
                      </td>

                      <td className="p-3.5 text-slate-600">
                        {hs?.name || 'All Hotspots'}
                      </td>

                      <td className="p-3.5">
                        <span className="text-sm font-black text-rose-600 font-['Outfit']">
                          UGX {exp.amount.toLocaleString()}
                        </span>
                      </td>

                      <td className="p-3.5 text-slate-500 text-[11px]">
                        <div>{exp.recorded_by}</div>
                        <div className="text-slate-400">{exp.date.split(' ')[0]}</div>
                      </td>

                      <td className="p-3.5 text-right">
                        <button
                          onClick={() => {
                            if (confirm(`Delete expense "${exp.title}"?`)) {
                              deleteExpense(exp.id);
                            }
                          }}
                          className="p-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-600"
                          title="Delete Expense"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    No expense records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Expense Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h2 className="text-xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
                <Receipt className="w-5 h-5 text-cyan-600" />
                <span>Record Operational Expense</span>
              </h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold p-1">✕</button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Expense Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Namwiwa 50Mbps Dedicated Uplink"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden font-bold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Expense Category</label>
                  <select
                    value={category}
                    onChange={(e: any) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white"
                  >
                    <option value="BANDWIDTH_UPSTREAM">Bandwidth Upstream Link</option>
                    <option value="ELECTRICITY_UMEME">Umeme Power / Solar Backup</option>
                    <option value="TOWER_RENT">Tower & Roof Rent</option>
                    <option value="GENERATOR_FUEL">Generator Fuel / Transport</option>
                    <option value="HARDWARE_EQUIPMENT">Hardware Antennas & Routers</option>
                    <option value="SALARIES_COMMISSION">Staff Salaries & Commissions</option>
                    <option value="MISCELLANEOUS">Miscellaneous / Taxes</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Hotspot Scope</label>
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
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Amount (UGX) *</label>
                  <input
                    type="number"
                    required
                    min="1000"
                    step="1000"
                    value={amount}
                    onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-black focus:border-cyan-600 focus:outline-hidden text-rose-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Vendor / Payee</label>
                  <input
                    type="text"
                    placeholder="e.g. Umeme Ltd"
                    value={vendor}
                    onChange={(e) => setVendor(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Receipt / Invoice Ref</label>
                <input
                  type="text"
                  value={receiptRef}
                  onChange={(e) => setReceiptRef(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Description / Notes</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Additional remarks or equipment serial numbers..."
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
                  Record Expense
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
