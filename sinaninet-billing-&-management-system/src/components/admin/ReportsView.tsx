import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  BarChart3, 
  Download, 
  Printer, 
  Calendar, 
  TrendingUp, 
  DollarSign, 
  Ticket, 
  Users, 
  ArrowUpRight,
  Filter,
  PieChart
} from 'lucide-react';

export const ReportsView: React.FC = () => {
  const { 
    scopedPayments, 
    scopedExpenses, 
    scopedVouchers, 
    hotspots, 
    currentHotspotId,
    packages 
  } = useApp();

  const [timePeriod, setTimePeriod] = useState<'today' | 'this_week' | 'this_month' | 'year'>('this_month');

  const totalRev = scopedPayments.filter(p => p.payment_status === 'PAID').reduce((sum, p) => sum + p.amount, 0);
  const totalExp = scopedExpenses.reduce((sum, e) => sum + e.amount, 0);
  const netMargin = totalRev - totalExp;

  // Breakdown by Hotspots
  const hotspotReport = hotspots.map(h => {
    const rev = scopedPayments
      .filter(p => p.hotspot_id === h.id && p.payment_status === 'PAID')
      .reduce((sum, p) => sum + p.amount, 0);
    const exp = scopedExpenses
      .filter(e => e.hotspot_id === h.id)
      .reduce((sum, e) => sum + e.amount, 0);
    const vouchersCount = scopedVouchers.filter(v => v.hotspot_id === h.id).length;
    return {
      id: h.id,
      name: h.name,
      district: h.district,
      revenue: rev,
      expenses: exp,
      net: rev - exp,
      vouchersSold: vouchersCount
    };
  });

  // Breakdown by Package
  const packageReport = packages.map(p => {
    const sales = scopedPayments
      .filter(pay => pay.package_id === p.id && pay.payment_status === 'PAID')
      .reduce((sum, pay) => sum + pay.amount, 0);
    const count = scopedPayments.filter(pay => pay.package_id === p.id && pay.payment_status === 'PAID').length;
    return {
      id: p.id,
      name: p.name,
      price: p.price,
      unitsSold: count,
      grossTotal: sales
    };
  }).filter(p => p.grossTotal > 0);

  const exportReportCSV = () => {
    const rows = [
      ['SinaniNet Billing & Management System Financial Report'],
      ['Generated On', new Date().toISOString()],
      ['Time Scope', timePeriod],
      ['Total Gross Revenue', totalRev],
      ['Total Operating Expenses', totalExp],
      ['Net Profit Margin', netMargin],
      [],
      ['HOTSPOT PERFORMANCE BREAKDOWN'],
      ['Hotspot Name', 'District', 'Revenue (UGX)', 'Expenses (UGX)', 'Net Profit (UGX)', 'Vouchers Sold'],
      ...hotspotReport.map(h => [h.name, h.district, h.revenue, h.expenses, h.net, h.vouchersSold])
    ];

    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map(e => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `SinaniNet_Financial_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-cyan-600" />
            <span>Financial Reports & Performance Analytics</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Consolidated Profit & Loss, Hotspot node ROI, Package popularity metrics, and official CSV/Print statement exports.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportReportCSV}
            className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV Report</span>
          </button>

          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* P&L Executive Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Gross Inflow (Revenue)</span>
          <div className="text-3xl font-black text-slate-900 font-['Outfit']">UGX {totalRev.toLocaleString()}</div>
          <div className="text-xs text-emerald-600 font-bold flex items-center gap-1">
            <ArrowUpRight className="w-4 h-4" />
            <span>+24.1% over previous month</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Operating Outflow (Expenses)</span>
          <div className="text-3xl font-black text-rose-600 font-['Outfit']">UGX {totalExp.toLocaleString()}</div>
          <div className="text-xs text-slate-500">Bandwidth, power tokens, tower rent & fuel</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Net Operating Profit</span>
          <div className={`text-3xl font-black font-['Outfit'] ${netMargin >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            UGX {netMargin.toLocaleString()}
          </div>
          <div className="text-xs text-emerald-600 font-bold">
            {totalRev > 0 ? `${((netMargin / totalRev) * 100).toFixed(1)}% Net EBITDA Margin` : '0%'}
          </div>
        </div>
      </div>

      {/* Hotspots Financial Breakdown Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 font-['Outfit']">
          Hotspot Node Performance & Profitability
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 font-bold border-y border-slate-200">
              <tr>
                <th className="p-3">Hotspot Location</th>
                <th className="p-3">District</th>
                <th className="p-3">Vouchers Sold</th>
                <th className="p-3">Total Revenue</th>
                <th className="p-3">Total Expenses</th>
                <th className="p-3">Net Profit</th>
                <th className="p-3">Profit Margin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {hotspotReport.map(h => {
                const margin = h.revenue > 0 ? (h.net / h.revenue) * 100 : 0;
                return (
                  <tr key={h.id} className="hover:bg-slate-50">
                    <td className="p-3 font-bold text-slate-900">{h.name}</td>
                    <td className="p-3 text-slate-600">{h.district}</td>
                    <td className="p-3 font-bold text-cyan-700">{h.vouchersSold}</td>
                    <td className="p-3 font-black text-slate-900 font-['Outfit']">UGX {h.revenue.toLocaleString()}</td>
                    <td className="p-3 text-rose-600 font-bold">UGX {h.expenses.toLocaleString()}</td>
                    <td className="p-3 font-black font-['Outfit'] text-emerald-600">UGX {h.net.toLocaleString()}</td>
                    <td className="p-3 font-bold text-emerald-700">{margin.toFixed(1)}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Package Sales Distribution */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 font-['Outfit']">
          Package Popularity & Revenue Contribution
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {packageReport.map(p => (
            <div key={p.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">{p.name}</span>
                <span className="text-xs font-bold text-cyan-700 bg-cyan-100 px-2 py-0.5 rounded">
                  {p.unitsSold} sales
                </span>
              </div>
              <div className="text-xl font-black text-slate-900 font-['Outfit']">
                UGX {p.grossTotal.toLocaleString()}
              </div>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-cyan-600 rounded-full" 
                  style={{ width: `${Math.min(100, (p.grossTotal / totalRev) * 100)}%` }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
