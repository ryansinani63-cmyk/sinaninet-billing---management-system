import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Voucher } from '../../types';
import { 
  Ticket, 
  Plus, 
  Printer, 
  Download, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Ban, 
  Trash2, 
  Copy, 
  QrCode, 
  Radio, 
  CreditCard,
  FileText,
  Sliders,
  DollarSign,
  Grid,
  Receipt
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const VouchersView: React.FC = () => {
  const { 
    scopedVouchers, 
    generateVouchers, 
    updateVoucherStatus, 
    deleteVoucher, 
    scopedPackages, 
    hotspots, 
    currentHotspotId,
    currentUser,
    packages
  } = useApp();

  // Filter & Search states
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'UNUSED' | 'ACTIVE' | 'USED' | 'EXPIRED' | 'DISABLED'>('ALL');
  const [packageFilter, setPackageFilter] = useState<string>('ALL');

  // Generator Modal
  const [generateModalOpen, setGenerateModalOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState(scopedPackages[0]?.id || '');
  const [selectedHotspotId, setSelectedHotspotId] = useState(currentHotspotId === 'all' ? (hotspots[0]?.id || 'hs_namwiwa') : currentHotspotId);
  const [quantity, setQuantity] = useState<number>(20);
  const [prefix, setPrefix] = useState('NAM');
  const [codeLength, setCodeLength] = useState<number>(6);
  const [codeType, setCodeType] = useState<'NUMERIC' | 'ALPHANUMERIC' | 'ALPHABETIC'>('ALPHANUMERIC');

  // Print Template Modal
  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [selectedVouchersForPrint, setSelectedVouchersForPrint] = useState<Voucher[]>([]);
  const [printLayout, setPrintLayout] = useState<'A4_GRID' | 'THERMAL_58MM' | 'THERMAL_80MM' | 'CARD_BADGE'>('A4_GRID');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Filter Vouchers
  const filteredVouchers = scopedVouchers.filter(v => {
    const matchesSearch = v.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          v.package_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          v.batch_id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || v.status === statusFilter;
    const matchesPackage = packageFilter === 'ALL' || v.package_id === packageFilter;
    return matchesSearch && matchesStatus && matchesPackage;
  });

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPackageId || quantity <= 0) return;

    const newBatch = generateVouchers({
      package_id: selectedPackageId,
      hotspot_id: selectedHotspotId,
      quantity,
      prefix: prefix.toUpperCase(),
      code_length: codeLength,
      code_type: codeType
    });

    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.5 }
    });

    setGenerateModalOpen(false);
    setSelectedVouchersForPrint(newBatch);
    setPrintModalOpen(true);
  };

  const handleSelectAllForPrint = () => {
    setSelectedVouchersForPrint(filteredVouchers.slice(0, 100));
    setPrintModalOpen(true);
  };

  const handlePrintTrigger = () => {
    window.print();
  };

  const exportVouchersCSV = () => {
    const headers = ['Voucher Code', 'Package Name', 'Price (UGX)', 'Validity', 'Hotspot', 'Status', 'Batch ID', 'Created At'];
    const rows = filteredVouchers.map(v => [
      v.code,
      `"${v.package_name}"`,
      v.price,
      `"${v.validity_value} ${v.validity_unit}"`,
      `"${hotspots.find(h => h.id === v.hotspot_id)?.name || v.hotspot_id}"`,
      v.status,
      v.batch_id,
      v.created_at
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `SinaniNet_Vouchers_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <Ticket className="w-6 h-6 text-cyan-600" />
            <span>Vouchers Management & POS Printing</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Generate single and bulk voucher batches, track activation lifecycles, and print receipts or A4 cards for retail resellers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={exportVouchersCSV}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={handleSelectAllForPrint}
            className="px-3.5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print Vouchers ({filteredVouchers.length})</span>
          </button>

          <button
            id="open-voucher-generator-btn"
            onClick={() => setGenerateModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Generate Vouchers</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search code, package, or batch ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:border-cyan-600 focus:outline-hidden"
          />
        </div>

        {/* Status Filter Buttons */}
        <div className="flex flex-wrap items-center gap-1 text-xs font-bold text-slate-600">
          {(['ALL', 'UNUSED', 'ACTIVE', 'USED', 'EXPIRED', 'DISABLED'] as const).map(st => (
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

        {/* Package Filter Select */}
        <select
          value={packageFilter}
          onChange={(e) => setPackageFilter(e.target.value)}
          className="bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 focus:outline-hidden"
        >
          <option value="ALL">All Packages</option>
          {packages.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
      </div>

      {/* Vouchers Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Voucher Code</th>
                <th className="p-3.5">Package & Price</th>
                <th className="p-3.5">Validity</th>
                <th className="p-3.5">Hotspot Location</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Used By / Device</th>
                <th className="p-3.5">Batch / Created</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredVouchers.length > 0 ? (
                filteredVouchers.map((v) => {
                  const hs = hotspots.find(h => h.id === v.hotspot_id);
                  const isCopied = copiedCode === v.code;

                  return (
                    <tr key={v.id} className="hover:bg-slate-50">
                      <td className="p-3.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-black text-sm text-cyan-900 tracking-wider bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200">
                            {v.code}
                          </span>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(v.code);
                              setCopiedCode(v.code);
                              setTimeout(() => setCopiedCode(null), 2000);
                            }}
                            title="Copy code"
                            className="text-slate-400 hover:text-cyan-700"
                          >
                            {isCopied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </td>

                      <td className="p-3.5">
                        <div className="font-bold text-slate-900">{v.package_name}</div>
                        <div className="text-emerald-600 font-black font-['Outfit']">UGX {v.price.toLocaleString()}</div>
                      </td>

                      <td className="p-3.5">
                        <span className="font-semibold text-slate-700">{v.validity_value} {v.validity_unit}</span>
                      </td>

                      <td className="p-3.5 text-slate-600 font-semibold">
                        {hs?.name || 'All Hotspots'}
                      </td>

                      <td className="p-3.5">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          v.status === 'UNUSED' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                          v.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                          v.status === 'USED' ? 'bg-slate-100 text-slate-600 border border-slate-200' :
                          v.status === 'DISABLED' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                          'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            v.status === 'ACTIVE' ? 'bg-emerald-500 animate-pulse' :
                            v.status === 'UNUSED' ? 'bg-blue-500' :
                            v.status === 'DISABLED' ? 'bg-rose-500' : 'bg-slate-400'
                          }`} />
                          {v.status}
                        </span>
                      </td>

                      <td className="p-3.5 text-slate-500 text-[11px]">
                        {v.used_by_device || v.customer_name ? (
                          <div>
                            <span className="font-bold text-slate-700">{v.customer_name || 'Anonymous User'}</span>
                            <div className="font-mono text-slate-400">{v.used_by_device}</div>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">Not redeemed yet</span>
                        )}
                      </td>

                      <td className="p-3.5 text-[11px] text-slate-500">
                        <div className="font-mono">{v.batch_id}</div>
                        <div>{v.created_at.split(' ')[0]}</div>
                      </td>

                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => {
                              setSelectedVouchersForPrint([v]);
                              setPrintModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600"
                            title="Print Single Voucher"
                          >
                            <Printer className="w-3.5 h-3.5" />
                          </button>

                          {v.status !== 'DISABLED' ? (
                            <button
                              onClick={() => updateVoucherStatus(v.id, 'DISABLED')}
                              className="p-1.5 rounded-lg border border-slate-200 hover:bg-amber-50 text-amber-600"
                              title="Disable Voucher"
                            >
                              <Ban className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <button
                              onClick={() => updateVoucherStatus(v.id, 'UNUSED')}
                              className="p-1.5 rounded-lg border border-slate-200 hover:bg-emerald-50 text-emerald-600"
                              title="Enable Voucher"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            </button>
                          )}

                          <button
                            onClick={() => {
                              if (confirm(`Delete voucher ${v.code}?`)) {
                                deleteVoucher(v.id);
                              }
                            }}
                            className="p-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-600"
                            title="Delete Voucher"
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
                  <td colSpan={8} className="p-8 text-center text-slate-400">
                    No vouchers found matching your filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* GENERATE VOUCHERS MODAL */}
      {generateModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h2 className="text-xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
                <Ticket className="w-5 h-5 text-cyan-600" />
                <span>Bulk Voucher Generator</span>
              </h2>
              <button onClick={() => setGenerateModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold p-1">✕</button>
            </div>

            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Select Internet Package *</label>
                <select
                  required
                  value={selectedPackageId}
                  onChange={(e) => setSelectedPackageId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden font-bold bg-white"
                >
                  {packages.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} — UGX {p.price.toLocaleString()} ({p.validity_value} {p.validity_unit})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Hotspot Scope *</label>
                <select
                  value={selectedHotspotId}
                  onChange={(e) => setSelectedHotspotId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white"
                >
                  {hotspots.map(h => (
                    <option key={h.id} value={h.id}>{h.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Quantity to Generate</label>
                  <input
                    type="number"
                    required
                    min="1"
                    max="500"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:border-cyan-600 focus:outline-hidden"
                  />
                  <span className="text-[10px] text-slate-400">Max 500 vouchers per batch</span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Code Prefix</label>
                  <input
                    type="text"
                    maxLength={4}
                    placeholder="e.g. NAM"
                    value={prefix}
                    onChange={(e) => setPrefix(e.target.value.toUpperCase())}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono uppercase focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Code Length</label>
                  <select
                    value={codeLength}
                    onChange={(e) => setCodeLength(parseInt(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white"
                  >
                    <option value={5}>5 Characters</option>
                    <option value={6}>6 Characters (Standard)</option>
                    <option value={8}>8 Characters (High Security)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Character Set</label>
                  <select
                    value={codeType}
                    onChange={(e: any) => setCodeType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white"
                  >
                    <option value="NUMERIC">Numbers Only (0-9)</option>
                    <option value="ALPHANUMERIC">Letters & Numbers (A-Z, 0-9)</option>
                    <option value="ALPHABETIC">Letters Only (A-Z)</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setGenerateModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs shadow-xs"
                >
                  Generate {quantity} Vouchers
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* VOUCHER PRINT TEMPLATE MODAL */}
      {printModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[95vh] flex flex-col justify-between">
            {/* Header / Layout Controls */}
            <div className="flex flex-wrap items-center justify-between pb-4 border-b border-slate-200 gap-3">
              <div>
                <h3 className="text-xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
                  <Printer className="w-5 h-5 text-cyan-600" />
                  <span>SinaniNet Voucher Print Studio</span>
                </h3>
                <p className="text-xs text-slate-500">Ready to print {selectedVouchersForPrint.length} vouchers</p>
              </div>

              {/* Layout Switcher */}
              <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-bold text-slate-700">
                <button
                  onClick={() => setPrintLayout('A4_GRID')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                    printLayout === 'A4_GRID' ? 'bg-white text-slate-900 shadow-xs font-black' : ''
                  }`}
                >
                  <Grid className="w-3.5 h-3.5" />
                  <span>A4 Sheet Grid</span>
                </button>
                <button
                  onClick={() => setPrintLayout('THERMAL_58MM')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                    printLayout === 'THERMAL_58MM' ? 'bg-white text-slate-900 shadow-xs font-black' : ''
                  }`}
                >
                  <Receipt className="w-3.5 h-3.5" />
                  <span>58mm Thermal POS</span>
                </button>
                <button
                  onClick={() => setPrintLayout('CARD_BADGE')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                    printLayout === 'CARD_BADGE' ? 'bg-white text-slate-900 shadow-xs font-black' : ''
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Wallet Cards</span>
                </button>
              </div>

              <button onClick={() => setPrintModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold p-1">✕</button>
            </div>

            {/* Printable Preview Stage (Optimized for Printer Output) */}
            <div className="my-6 flex-1 overflow-y-auto bg-slate-100 p-6 rounded-2xl border border-slate-200 print:bg-white print:p-0 print:border-0 custom-scrollbar">
              {/* LAYOUT 1: A4 GRID (12 to 24 Vouchers per page) */}
              {printLayout === 'A4_GRID' && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-white p-4 rounded-xl border border-slate-300 print:border-0 print:p-0">
                  {selectedVouchersForPrint.map((v) => {
                    const hs = hotspots.find(h => h.id === v.hotspot_id);
                    return (
                      <div 
                        key={v.id}
                        className="border-2 border-dashed border-slate-400 rounded-xl p-3 bg-white text-slate-900 flex flex-col justify-between space-y-2 relative overflow-hidden"
                      >
                        {/* Brand header */}
                        <div className="flex items-center justify-between pb-1.5 border-b border-slate-200">
                          <div className="font-['Outfit'] font-black text-xs text-slate-900 tracking-tight">
                            SINANI<span className="text-cyan-600">NET</span> WIFI
                          </div>
                          <span className="text-[10px] font-bold bg-slate-100 px-1.5 py-0.2 rounded text-slate-700">
                            {hs?.name || 'Uganda Hotspot'}
                          </span>
                        </div>

                        {/* Package & Price */}
                        <div className="text-center py-1 bg-slate-50 rounded-lg">
                          <div className="text-xs font-bold text-slate-800">{v.package_name}</div>
                          <div className="text-sm font-black text-cyan-800 font-['Outfit']">
                            UGX {v.price.toLocaleString()} • {v.validity_value} {v.validity_unit}
                          </div>
                        </div>

                        {/* Voucher Code & QR Code */}
                        <div className="flex items-center justify-between gap-2 px-1">
                          <div>
                            <span className="text-[9px] uppercase font-bold text-slate-400 block">VOUCHER CODE:</span>
                            <span className="text-base font-black font-['JetBrains_Mono'] tracking-widest text-slate-950">
                              {v.code}
                            </span>
                          </div>
                          <div className="w-10 h-10 bg-slate-900 text-white rounded flex items-center justify-center shrink-0">
                            <QrCode className="w-7 h-7" />
                          </div>
                        </div>

                        {/* Booster Callout on Voucher */}
                        <div className="pt-1 border-t border-slate-200 text-[9px] text-center text-slate-600 leading-tight">
                          <span className="font-bold text-amber-700 block">★ LOW WIFI SIGNALS? WE INSTALL BOOSTERS ★</span>
                          <span>Helpline / WhatsApp: <strong>+256 702 061 763</strong></span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* LAYOUT 2: 58MM / 80MM THERMAL RECEIPT SLIP */}
              {printLayout === 'THERMAL_58MM' && (
                <div className="max-w-[280px] mx-auto space-y-6">
                  {selectedVouchersForPrint.slice(0, 5).map((v) => (
                    <div 
                      key={v.id}
                      className="bg-white p-4 rounded-xl border border-slate-300 shadow-xs text-center space-y-2 font-mono text-xs text-slate-900"
                    >
                      <div className="font-black text-sm tracking-tight font-['Outfit'] border-b pb-1">
                        SINANINET HIGH-SPEED WIFI
                      </div>
                      <p className="text-[10px] text-slate-500">Official Hotspot Voucher Receipt</p>
                      
                      <div className="py-2 border-y border-dashed border-slate-300 space-y-1">
                        <div className="font-bold text-xs">{v.package_name}</div>
                        <div className="text-base font-black font-['Outfit']">UGX {v.price.toLocaleString()}</div>
                        <div className="text-[10px] text-slate-600">Validity: {v.validity_value} {v.validity_unit} (Unlimited)</div>
                      </div>

                      <div className="py-2 bg-slate-50 rounded">
                        <span className="text-[9px] text-slate-400 block font-sans font-bold">VOUCHER USERNAME / CODE:</span>
                        <div className="text-lg font-black tracking-widest text-slate-950 font-mono">
                          {v.code}
                        </div>
                      </div>

                      <div className="text-[9px] text-slate-600 space-y-0.5 pt-1">
                        <p>1. Connect to "SinaniNet WiFi" SSID</p>
                        <p>2. Open browser login page</p>
                        <p>3. Enter voucher code & click connect</p>
                      </div>

                      <div className="pt-2 border-t border-slate-200 text-[9px] text-slate-700">
                        <p className="font-bold text-amber-700">★ WE INSTALL SIGNAL BOOSTERS ★</p>
                        <p>Tel: +256 702 061 763</p>
                        <p>Thank you for choosing SinaniNet!</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* LAYOUT 3: WALLET CARD BADGE */}
              {printLayout === 'CARD_BADGE' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedVouchersForPrint.map((v) => (
                    <div 
                      key={v.id}
                      className="bg-gradient-to-r from-slate-900 to-slate-950 text-white rounded-2xl p-5 border border-slate-800 shadow-md flex justify-between items-center"
                    >
                      <div className="space-y-2">
                        <div className="text-xs font-black font-['Outfit'] text-cyan-400 tracking-wider">
                          SINANINET INTERNET PASS
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-400 uppercase font-bold block">ACCESS CODE</span>
                          <span className="text-xl font-black font-mono tracking-widest text-white">{v.code}</span>
                        </div>
                        <div className="text-xs text-slate-300">
                          {v.package_name} • <span className="text-emerald-400 font-bold">UGX {v.price.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="w-16 h-16 bg-white text-slate-950 p-1 rounded-xl flex items-center justify-center">
                        <QrCode className="w-14 h-14" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Print Footer Controls */}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">
                Set paper orientation to portrait and enable background graphics for best quality.
              </span>
              <div className="flex gap-2">
                <button
                  onClick={handlePrintTrigger}
                  className="px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs flex items-center gap-2 shadow-xs"
                >
                  <Printer className="w-4 h-4" />
                  <span>Send to Printer (A4 / POS)</span>
                </button>
                <button
                  onClick={() => setPrintModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
