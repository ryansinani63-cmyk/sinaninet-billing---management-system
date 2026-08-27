import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sliders, 
  Save, 
  CheckCircle2, 
  Smartphone, 
  Radio, 
  DollarSign, 
  ShieldCheck, 
  Key, 
  Server,
  Zap,
  Globe
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const SystemSettingsView: React.FC = () => {
  const { systemSettings, updateSystemSettings } = useApp();
  const [formData, setFormData] = useState(systemSettings);
  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSystemSettings(formData);
    setSavedToast(true);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <Sliders className="w-6 h-6 text-cyan-600" />
            <span>System Settings & API Gateways</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure currency parameters, MTN Open API & Airtel Money disbursement gateways, SMS alerts, and global MikroTik API timeouts.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors"
        >
          <Save className="w-4 h-4" />
          <span>Save Settings</span>
        </button>
      </div>

      {savedToast && (
        <div className="p-3.5 rounded-xl bg-slate-900 text-cyan-300 text-xs font-bold flex items-center gap-2 shadow-lg border border-slate-800 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>System configuration parameters persisted successfully!</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {/* General & Currency */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-4">
          <h3 className="text-base font-bold text-slate-900 font-['Outfit'] border-b pb-2 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-cyan-600" />
            <span>Billing & Currency Environment</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Currency Code</label>
              <input
                type="text"
                value={formData.currency}
                onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:border-cyan-600 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Currency Symbol</label>
              <input
                type="text"
                value={formData.currency_symbol}
                onChange={(e) => setFormData({ ...formData, currency_symbol: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:border-cyan-600 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Default Tax / VAT (%)</label>
              <input
                type="number"
                value={formData.tax_percentage}
                onChange={(e) => setFormData({ ...formData, tax_percentage: parseFloat(e.target.value) || 0 })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:border-cyan-600 focus:outline-hidden"
              />
            </div>
          </div>
        </div>

        {/* Mobile Money Integration */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-4">
          <h3 className="text-base font-bold text-slate-900 font-['Outfit'] border-b pb-2 flex items-center gap-2">
            <Smartphone className="w-4 h-4 text-cyan-600" />
            <span>Mobile Money API Gateways (Uganda)</span>
          </h3>

          {/* MTN MoMo */}
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs uppercase tracking-wider text-amber-900">MTN Mobile Money Open API</span>
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-amber-900">
                <input
                  type="checkbox"
                  checked={formData.mtn_momo_enabled}
                  onChange={(e) => setFormData({ ...formData, mtn_momo_enabled: e.target.checked })}
                  className="rounded text-amber-600 w-4 h-4"
                />
                <span>Active</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-amber-900 uppercase mb-1">API User ID / Primary Key</label>
                <input
                  type="password"
                  value={formData.mtn_api_key}
                  onChange={(e) => setFormData({ ...formData, mtn_api_key: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-amber-300 text-xs bg-white focus:outline-hidden font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-amber-900 uppercase mb-1">Collection Merchant Number</label>
                <input
                  type="text"
                  value={formData.mtn_merchant_code}
                  onChange={(e) => setFormData({ ...formData, mtn_merchant_code: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-amber-300 text-xs bg-white focus:outline-hidden font-mono"
                />
              </div>
            </div>
          </div>

          {/* Airtel Money */}
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-bold text-xs uppercase tracking-wider text-red-900">Airtel Money Merchant Gateway</span>
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-red-900">
                <input
                  type="checkbox"
                  checked={formData.airtel_money_enabled}
                  onChange={(e) => setFormData({ ...formData, airtel_money_enabled: e.target.checked })}
                  className="rounded text-red-600 w-4 h-4"
                />
                <span>Active</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-red-900 uppercase mb-1">Client Secret Key</label>
                <input
                  type="password"
                  value={formData.airtel_client_secret}
                  onChange={(e) => setFormData({ ...formData, airtel_client_secret: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-red-300 text-xs bg-white focus:outline-hidden font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-red-900 uppercase mb-1">Airtel Merchant Code</label>
                <input
                  type="text"
                  value={formData.airtel_merchant_code}
                  onChange={(e) => setFormData({ ...formData, airtel_merchant_code: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-red-300 text-xs bg-white focus:outline-hidden font-mono"
                />
              </div>
            </div>
          </div>
        </div>

        {/* SMS Gateway & MikroTik Timeouts */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 space-y-4">
          <h3 className="text-base font-bold text-slate-900 font-['Outfit'] border-b pb-2 flex items-center gap-2">
            <Server className="w-4 h-4 text-cyan-600" />
            <span>SMS Notifications & MikroTik Global Polling</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">SMS Sender ID</label>
              <input
                type="text"
                value={formData.sms_sender_id}
                onChange={(e) => setFormData({ ...formData, sms_sender_id: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:border-cyan-600 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">SMS Gateway API Key</label>
              <input
                type="password"
                value={formData.sms_gateway_key}
                onChange={(e) => setFormData({ ...formData, sms_gateway_key: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">MikroTik Polling Frequency (Sec)</label>
              <input
                type="number"
                value={formData.mikrotik_timeout_seconds}
                onChange={(e) => setFormData({ ...formData, mikrotik_timeout_seconds: parseInt(e.target.value) || 5 })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:border-cyan-600 focus:outline-hidden font-mono"
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
