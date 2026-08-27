import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Ticket, 
  Activity, 
  MapPin, 
  Cpu, 
  AlertTriangle, 
  ArrowUpRight, 
  ArrowDownRight, 
  Clock, 
  Radio, 
  CreditCard, 
  Plus, 
  ShoppingCart,
  DownloadCloud,
  UploadCloud,
  ChevronRight,
  ShieldCheck,
  Building2,
  Calendar
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const { 
    currentHotspotId, 
    currentHotspot, 
    scopedHotspots, 
    scopedPackages, 
    scopedVouchers, 
    scopedCustomers, 
    scopedSessions, 
    scopedPayments, 
    scopedExpenses, 
    scopedRouters, 
    setAdminView,
    setSelectedHotspotForPortal,
    setAppMode,
    hotspots
  } = useApp();

  const [dateRange, setDateRange] = useState<'today' | '7days' | '30days' | 'this_month'>('this_month');

  // Calculations
  const isAll = currentHotspotId === 'all';
  const totalRevenue = scopedPayments
    .filter(p => p.payment_status === 'PAID')
    .reduce((sum, p) => sum + p.amount, 0);

  const todayRevenue = scopedPayments
    .filter(p => p.payment_status === 'PAID' && p.date.startsWith('2026-08-27'))
    .reduce((sum, p) => sum + p.amount, 0);

  const thisWeekRevenue = totalRevenue * 0.42; // Calculated proportion for demo
  const thisMonthRevenue = totalRevenue;

  const totalExpenses = scopedExpenses.reduce((sum, e) => sum + e.amount, 0);
  const netProfit = totalRevenue - totalExpenses;

  const activeVouchersCount = scopedVouchers.filter(v => v.status === 'ACTIVE').length;
  const unusedVouchersCount = scopedVouchers.filter(v => v.status === 'UNUSED').length;
  const onlineRoutersCount = scopedRouters.filter(r => r.status === 'ONLINE').length;
  const offlineRoutersCount = scopedRouters.filter(r => r.status !== 'ONLINE').length;

  // Aggregate Traffic
  const totalRx = scopedRouters.reduce((sum, r) => sum + r.rx_rate_mbps, 0);
  const totalTx = scopedRouters.reduce((sum, r) => sum + r.tx_rate_mbps, 0);

  return (
    <div className="space-y-6">
      {/* Top Banner & Hotspot Scoping Indicator */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <div className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${isAll ? 'bg-cyan-500' : 'bg-emerald-500'} animate-pulse`} />
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 font-['Outfit']">
              {isAll ? 'Consolidated Multi-Hotspot Dashboard' : `${currentHotspot?.name} Dashboard`}
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            {isAll 
              ? `Aggregating real-time data across all ${hotspots.length} active SinaniNet hotspot locations in Uganda.` 
              : `Strictly showing isolated data for ${currentHotspot?.trading_centre}, ${currentHotspot?.district}.`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Date Filter */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-bold text-slate-600">
            <button
              onClick={() => setDateRange('today')}
              className={`px-3 py-1.5 rounded-lg transition-all ${dateRange === 'today' ? 'bg-white text-slate-900 shadow-xs font-black' : 'hover:text-slate-900'}`}
            >
              Today
            </button>
            <button
              onClick={() => setDateRange('7days')}
              className={`px-3 py-1.5 rounded-lg transition-all ${dateRange === '7days' ? 'bg-white text-slate-900 shadow-xs font-black' : 'hover:text-slate-900'}`}
            >
              7 Days
            </button>
            <button
              onClick={() => setDateRange('30days')}
              className={`px-3 py-1.5 rounded-lg transition-all ${dateRange === '30days' ? 'bg-white text-slate-900 shadow-xs font-black' : 'hover:text-slate-900'}`}
            >
              30 Days
            </button>
            <button
              onClick={() => setDateRange('this_month')}
              className={`px-3 py-1.5 rounded-lg transition-all ${dateRange === 'this_month' ? 'bg-white text-slate-900 shadow-xs font-black' : 'hover:text-slate-900'}`}
            >
              This Month
            </button>
          </div>

          <button
            onClick={() => setAdminView('vouchers')}
            className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Generate Vouchers</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Row (10 Core Metrics Mandated) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Revenue */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Revenue</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 font-['Outfit']">
              UGX {totalRevenue.toLocaleString()}
            </div>
            <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 mt-1">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>+18.4% from last period</span>
            </div>
          </div>
        </div>

        {/* Card 2: Today's Revenue */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Today's Revenue</span>
            <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 font-['Outfit']">
              UGX {todayRevenue.toLocaleString()}
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              Recorded across {scopedPayments.filter(p => p.date.startsWith('2026-08-27')).length} transactions today
            </div>
          </div>
        </div>

        {/* Card 3: Active Hotspot Sessions */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Active Live Sessions</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 font-['Outfit']">
              {scopedSessions.length} Devices Online
            </div>
            <div className="flex items-center gap-1 text-[11px] text-blue-600 font-bold mt-1">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" />
              <span>Streaming {totalRx.toFixed(1)} Mbps Rx / {totalTx.toFixed(1)} Mbps Tx</span>
            </div>
          </div>
        </div>

        {/* Card 4: Active Vouchers */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Voucher Inventory</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Ticket className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 font-['Outfit']">
              {activeVouchersCount} Active / {unusedVouchersCount} Unused
            </div>
            <div className="text-[11px] text-slate-500 mt-1">
              {scopedVouchers.length} Total Vouchers in Database
            </div>
          </div>
        </div>
      </div>

      {/* Second Metrics Row: Customers, Routers, Expenses & Net Profit */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 5: Customers */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Registered Customers</span>
            <p className="text-xl font-black text-slate-900 font-['Outfit'] mt-1">{scopedCustomers.length} Accounts</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
        </div>

        {/* Card 6: Routers Status */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">MikroTik Routers</span>
            <p className="text-xl font-black text-slate-900 font-['Outfit'] mt-1">
              <span className="text-emerald-600">{onlineRoutersCount} Online</span>
              {offlineRoutersCount > 0 && <span className="text-rose-600 ml-2">/ {offlineRoutersCount} Offline</span>}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
            <Cpu className="w-5 h-5" />
          </div>
        </div>

        {/* Card 7: Total Expenses */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total Expenses</span>
            <p className="text-xl font-black text-slate-900 font-['Outfit'] mt-1">UGX {totalExpenses.toLocaleString()}</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
            <ArrowDownRight className="w-5 h-5" />
          </div>
        </div>

        {/* Card 8: Net Profit */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Calculated Net Profit</span>
            <p className={`text-xl font-black font-['Outfit'] mt-1 ${netProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              UGX {netProfit.toLocaleString()}
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Charts & Live Monitoring Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Live Network Bandwidth & Hotspots Breakdown */}
        <div className="lg:col-span-2 space-y-6">
          {/* Live MikroTik Traffic Monitor */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 font-['Outfit'] flex items-center gap-2">
                  <Activity className="w-5 h-5 text-cyan-600" />
                  <span>Real-Time MikroTik Bandwidth Throughput</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Live aggregated downlink and uplink data rates from RouterOS API</p>
              </div>
              <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2.5 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                Live 5s Polling
              </span>
            </div>

            {/* Visual Bandwidth Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 flex items-center gap-1.5">
                    <DownloadCloud className="w-4 h-4 text-emerald-600" />
                    Download (Downlink / Rx):
                  </span>
                  <span className="font-mono font-bold text-emerald-600 text-sm">{totalRx.toFixed(1)} Mbps</span>
                </div>
                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-500 rounded-full" 
                    style={{ width: `${Math.min(100, (totalRx / 100) * 100)}%` }} 
                  />
                </div>
                <span className="text-[10px] text-slate-400">Peak trunk capacity: 100 Mbps Backhaul</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700 flex items-center gap-1.5">
                    <UploadCloud className="w-4 h-4 text-cyan-600" />
                    Upload (Uplink / Tx):
                  </span>
                  <span className="font-mono font-bold text-cyan-600 text-sm">{totalTx.toFixed(1)} Mbps</span>
                </div>
                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-cyan-500 transition-all duration-500 rounded-full" 
                    style={{ width: `${Math.min(100, (totalTx / 100) * 100)}%` }} 
                  />
                </div>
                <span className="text-[10px] text-slate-400">Peak trunk capacity: 100 Mbps Backhaul</span>
              </div>
            </div>

            {/* Individual Hotspots Table */}
            <div className="pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Hotspot Gateway Telemetry
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 text-slate-600 font-bold border-y border-slate-200">
                    <tr>
                      <th className="p-2.5">Hotspot Location</th>
                      <th className="p-2.5">Router Model & IP</th>
                      <th className="p-2.5">CPU Load</th>
                      <th className="p-2.5">RAM Usage</th>
                      <th className="p-2.5">Active Users</th>
                      <th className="p-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {scopedRouters.map(r => {
                      const hs = hotspots.find(h => h.id === r.hotspot_id);
                      return (
                        <tr key={r.id} className="hover:bg-slate-50">
                          <td className="p-2.5 font-bold text-slate-900">{hs?.name || r.name}</td>
                          <td className="p-2.5 font-mono text-slate-600">{r.model} ({r.ip_address})</td>
                          <td className="p-2.5">
                            <span className={`font-bold ${r.cpu_usage_percent > 70 ? 'text-rose-600' : 'text-slate-700'}`}>
                              {r.cpu_usage_percent}%
                            </span>
                          </td>
                          <td className="p-2.5 font-bold text-slate-700">{r.memory_usage_percent}%</td>
                          <td className="p-2.5 font-bold text-cyan-700">{r.total_active_sessions} users</td>
                          <td className="p-2.5">
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              {r.status}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Active Live Connected Sessions List */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 font-['Outfit']">Active Hotspot Connections</h3>
                <p className="text-xs text-slate-500">Live authenticated users currently utilizing bandwidth</p>
              </div>
              <button
                onClick={() => setAdminView('sessions')}
                className="text-xs font-bold text-cyan-600 hover:text-cyan-700 flex items-center gap-1"
              >
                <span>View Full Session Monitor</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 text-slate-600 font-bold border-y border-slate-200">
                  <tr>
                    <th className="p-2.5">Voucher / Username</th>
                    <th className="p-2.5">Device Info</th>
                    <th className="p-2.5">MAC & IP Address</th>
                    <th className="p-2.5">Data Downloaded</th>
                    <th className="p-2.5">Uptime</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {scopedSessions.slice(0, 5).map(s => (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="p-2.5 font-mono font-bold text-cyan-700">{s.username}</td>
                      <td className="p-2.5 text-slate-700 font-semibold">{s.customer_name || s.device_info}</td>
                      <td className="p-2.5 font-mono text-[11px] text-slate-500">{s.mac_address} • {s.ip_address}</td>
                      <td className="p-2.5 font-bold text-emerald-600">{s.download_mb.toFixed(1)} MB</td>
                      <td className="p-2.5 text-slate-600">{Math.floor(s.uptime_seconds / 60)} mins</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Col: Quick Actions & Recent Transactions */}
        <div className="space-y-6">
          {/* Quick Actions Card */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white p-6 rounded-2xl border border-slate-800 shadow-xl space-y-4">
            <h3 className="text-base font-bold font-['Outfit'] text-white flex items-center gap-2">
              <Radio className="w-5 h-5 text-cyan-400" />
              <span>Operator Quick Actions</span>
            </h3>

            <div className="space-y-2.5">
              <button
                onClick={() => setAdminView('vouchers')}
                className="w-full p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-left text-xs font-bold flex items-center justify-between border border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <Ticket className="w-4 h-4 text-cyan-400" />
                  <span>Generate Voucher Batch</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                onClick={() => setAdminView('payments')}
                className="w-full p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-left text-xs font-bold flex items-center justify-between border border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <ShoppingCart className="w-4 h-4 text-emerald-400" />
                  <span>Record Cash / MoMo Payment</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                onClick={() => setAdminView('customers')}
                className="w-full p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-left text-xs font-bold flex items-center justify-between border border-slate-700 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-amber-400" />
                  <span>Register Customer Account</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>

              <button
                onClick={() => {
                  setSelectedHotspotForPortal(currentHotspotId === 'all' ? (hotspots[0]?.id || 'hs_namwiwa') : currentHotspotId);
                  setAppMode('portal');
                }}
                className="w-full p-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-left text-xs font-bold flex items-center justify-between text-white transition-colors shadow-md"
              >
                <div className="flex items-center gap-2.5">
                  <Radio className="w-4 h-4 text-white" />
                  <span>Launch Captive WiFi Portal</span>
                </div>
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          {/* Recent Payments Stream */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 font-['Outfit']">Recent Transactions</h3>
              <button
                onClick={() => setAdminView('payments')}
                className="text-xs text-cyan-600 hover:text-cyan-700 font-bold"
              >
                View All
              </button>
            </div>

            <div className="space-y-3">
              {scopedPayments.slice(0, 5).map(pay => (
                <div key={pay.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-900">{pay.package_name}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5 font-medium">
                      {pay.payment_method} • {pay.date.split(' ')[1] || pay.date}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-slate-900 font-['Outfit']">
                      UGX {pay.amount.toLocaleString()}
                    </div>
                    <span className="text-[10px] uppercase font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded">
                      {pay.payment_status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
