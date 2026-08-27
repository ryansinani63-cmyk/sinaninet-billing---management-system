import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PaymentRecord } from '../../types';
import { 
  CreditCard, 
  Plus, 
  Search, 
  Printer, 
  Download, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  DollarSign, 
  Receipt, 
  ArrowUpRight,
  Phone,
  MessageSquare
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const PaymentsView: React.FC = () => {
  const { 
    scopedPayments, 
    addPayment, 
    hotspots, 
    scopedPackages, 
    currentHotspotId, 
    currentUser 
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [methodFilter, setMethodFilter] = useState<string>('ALL');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<PaymentRecord | null>(null);

  // Form State
  const [packageName, setPackageName] = useState(scopedPackages[0]?.name || '24 Hours Unlimited');
  const [packageId, setPackageId] = useState(scopedPackages[0]?.id || '');
  const [hotspotId, setHotspotId] = useState(currentHotspotId === 'all' ? (hotspots[0]?.id || 'hs_namwiwa') : currentHotspotId);
  const [amount, setAmount] = useState<number>(1000);
  const [paymentMethod, setPaymentMethod] = useState<'CASH' | 'MTN_MOMO' | 'AIRTEL_MONEY' | 'BANK_TRANSFER'>('CASH');
  const [payerName, setPayerName] = useState('');
  const [payerPhone, setPayerPhone] = useState('+256 7');
  const [refNumber, setRefNumber] = useState(`REF-${Math.floor(10000000 + Math.random() * 90000000)}`);
  const [notes, setNotes] = useState('Counter voucher sales');

  const filteredPayments = scopedPayments.filter(p => {
    const matchesSearch = p.transaction_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.package_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.reference_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (p.customer_name && p.customer_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
                          (p.paid_by_phone && p.paid_by_phone.includes(searchTerm));
    const matchesMethod = methodFilter === 'ALL' || p.payment_method === methodFilter;
    return matchesSearch && matchesMethod;
  });

  const totalCollected = scopedPayments.filter(p => p.payment_status === 'PAID').reduce((sum, p) => sum + p.amount, 0);
  const mtnTotal = scopedPayments.filter(p => p.payment_method === 'MTN_MOMO' && p.payment_status === 'PAID').reduce((sum, p) => sum + p.amount, 0);
  const airtelTotal = scopedPayments.filter(p => p.payment_method === 'AIRTEL_MONEY' && p.payment_status === 'PAID').reduce((sum, p) => sum + p.amount, 0);
  const cashTotal = scopedPayments.filter(p => p.payment_method === 'CASH' && p.payment_status === 'PAID').reduce((sum, p) => sum + p.amount, 0);

  const handleRecordPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0) return;

    const newPay = addPayment({
      package_name: packageName,
      package_id: packageId,
      hotspot_id: hotspotId,
      amount,
      payment_method: paymentMethod,
      payment_status: 'PAID',
      paid_by_phone: payerPhone,
      customer_name: payerName,
      reference_number: refNumber || `PAY-${Math.floor(10000000 + Math.random() * 90000000)}`,
      served_by: currentUser.full_name,
      notes
    });

    confetti({
      particleCount: 60,
      spread: 60,
      origin: { y: 0.5 }
    });

    setModalOpen(false);
    setSelectedReceipt(newPay);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-cyan-600" />
            <span>Payments & Cashier Register</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time ledger of Cash POS, MTN MoMo, Airtel Money, and bank transactions with automated receipt generation.
          </p>
        </div>

        <button
          onClick={() => {
            setRefNumber(`POS-${Math.floor(10000000 + Math.random() * 90000000)}`);
            setModalOpen(true);
          }}
          className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Record Counter Payment</span>
        </button>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Total Collected</span>
          <p className="text-2xl font-black text-slate-900 font-['Outfit']">UGX {totalCollected.toLocaleString()}</p>
          <span className="text-[11px] text-emerald-600 font-bold">100% Accounted</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">MTN Mobile Money</span>
          <p className="text-2xl font-black text-amber-600 font-['Outfit']">UGX {mtnTotal.toLocaleString()}</p>
          <span className="text-[11px] text-slate-500">Auto API Settlement</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Airtel Money</span>
          <p className="text-2xl font-black text-red-600 font-['Outfit']">UGX {airtelTotal.toLocaleString()}</p>
          <span className="text-[11px] text-slate-500">Auto API Settlement</span>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-1">
          <span className="text-[10px] uppercase font-bold text-slate-400">Cash at Hotspots</span>
          <p className="text-2xl font-black text-emerald-700 font-['Outfit']">UGX {cashTotal.toLocaleString()}</p>
          <span className="text-[11px] text-slate-500">Cashier POS Register</span>
        </div>
      </div>

      {/* Filter & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search transaction ID, reference, phone, or package..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:border-cyan-600 focus:outline-hidden"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 text-xs font-bold text-slate-600">
          {(['ALL', 'CASH', 'MTN_MOMO', 'AIRTEL_MONEY', 'BANK_TRANSFER'] as const).map(m => (
            <button
              key={m}
              onClick={() => setMethodFilter(m)}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                methodFilter === m ? 'bg-cyan-600 text-white shadow-xs' : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              {m.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Payments Ledger Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Tx ID & Date</th>
                <th className="p-3.5">Package Purchased</th>
                <th className="p-3.5">Customer / Phone</th>
                <th className="p-3.5">Payment Method</th>
                <th className="p-3.5">Amount (UGX)</th>
                <th className="p-3.5">Hotspot Location</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredPayments.length > 0 ? (
                filteredPayments.map((p) => {
                  const hs = hotspots.find(h => h.id === p.hotspot_id);

                  return (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="p-3.5">
                        <div className="font-mono font-bold text-slate-900">{p.transaction_id}</div>
                        <div className="text-[11px] text-slate-400">{p.date}</div>
                      </td>

                      <td className="p-3.5">
                        <div className="font-bold text-slate-900">{p.package_name}</div>
                        <div className="font-mono text-[10px] text-slate-400">Ref: {p.reference_number}</div>
                      </td>

                      <td className="p-3.5">
                        <div className="font-bold text-slate-800">{p.customer_name || 'Anonymous User'}</div>
                        <div className="font-mono text-[11px] text-slate-500">{p.paid_by_phone || '—'}</div>
                      </td>

                      <td className="p-3.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                          p.payment_method === 'MTN_MOMO' ? 'bg-amber-100 text-amber-900' :
                          p.payment_method === 'AIRTEL_MONEY' ? 'bg-red-100 text-red-900' :
                          'bg-emerald-100 text-emerald-900'
                        }`}>
                          {p.payment_method.replace('_', ' ')}
                        </span>
                      </td>

                      <td className="p-3.5">
                        <span className="text-sm font-black text-slate-900 font-['Outfit']">
                          UGX {p.amount.toLocaleString()}
                        </span>
                      </td>

                      <td className="p-3.5 text-slate-600 font-semibold">
                        {hs?.name || 'All Hotspots'}
                      </td>

                      <td className="p-3.5">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          p.payment_status === 'PAID' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${p.payment_status === 'PAID' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                          {p.payment_status}
                        </span>
                      </td>

                      <td className="p-3.5 text-right">
                        <button
                          onClick={() => setSelectedReceipt(p)}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-1.5 ml-auto"
                        >
                          <Receipt className="w-3.5 h-3.5 text-cyan-600" />
                          <span>View Receipt</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-400">
                    No transactions found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Payment Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h2 className="text-xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-cyan-600" />
                <span>Record Counter Payment</span>
              </h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold p-1">✕</button>
            </div>

            <form onSubmit={handleRecordPayment} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Select Internet Package</label>
                <select
                  value={packageId}
                  onChange={(e) => {
                    setPackageId(e.target.value);
                    const selected = scopedPackages.find(p => p.id === e.target.value);
                    if (selected) {
                      setPackageName(selected.name);
                      setAmount(selected.price);
                    }
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden font-bold bg-white"
                >
                  {scopedPackages.map(p => (
                    <option key={p.id} value={p.id}>{p.name} — UGX {p.price.toLocaleString()}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Amount (UGX) *</label>
                  <input
                    type="number"
                    required
                    min="100"
                    step="100"
                    value={amount}
                    onChange={(e) => setAmount(parseInt(e.target.value) || 0)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-black focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Payment Method</label>
                  <select
                    value={paymentMethod}
                    onChange={(e: any) => setPaymentMethod(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white font-bold"
                  >
                    <option value="CASH">Cash POS</option>
                    <option value="MTN_MOMO">MTN Mobile Money</option>
                    <option value="AIRTEL_MONEY">Airtel Money</option>
                    <option value="BANK_TRANSFER">Bank / Centenary Agent</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Payer Name</label>
                  <input
                    type="text"
                    placeholder="e.g. John Doe"
                    value={payerName}
                    onChange={(e) => setPayerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Payer Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+256 702 123 456"
                    value={payerPhone}
                    onChange={(e) => setPayerPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Hotspot Scope Location</label>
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

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Reference / Note</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                />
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
                  Save & Issue Receipt
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* POS RECEIPT MODAL */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-200">
            <div className="text-center pb-3 border-b border-dashed border-slate-300 space-y-1">
              <h3 className="text-lg font-black text-slate-900 font-['Outfit']">SINANINET UGANDA</h3>
              <p className="text-[10px] text-slate-500">Official Hotspot Payment Receipt</p>
              <div className="text-xs font-mono font-bold text-slate-700">{selectedReceipt.transaction_id}</div>
            </div>

            <div className="py-4 space-y-2 text-xs text-slate-700 border-b border-dashed border-slate-300 font-mono">
              <div className="flex justify-between">
                <span className="text-slate-500">Date/Time:</span>
                <span>{selectedReceipt.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Package:</span>
                <span className="font-bold text-slate-900">{selectedReceipt.package_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Method:</span>
                <span>{selectedReceipt.payment_method.replace('_', ' ')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Reference:</span>
                <span>{selectedReceipt.reference_number}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Served By:</span>
                <span>{selectedReceipt.served_by}</span>
              </div>
              <div className="pt-2 flex justify-between text-sm font-black text-slate-950 font-['Outfit']">
                <span>AMOUNT PAID:</span>
                <span>UGX {selectedReceipt.amount.toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-3 text-center text-[10px] text-slate-500 space-y-1">
              <p className="font-bold text-amber-800">★ HAVE LOW SIGNALS? WE INSTALL BOOSTERS ★</p>
              <p>Helpline: +256 702 061 763</p>
              <p>Thank you for choosing SinaniNet!</p>
            </div>

            <div className="mt-5 flex gap-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Receipt</span>
              </button>
              <button
                onClick={() => setSelectedReceipt(null)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
