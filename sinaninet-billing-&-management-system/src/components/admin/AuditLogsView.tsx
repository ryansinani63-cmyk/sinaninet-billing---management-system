import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldAlert, 
  Search, 
  Filter, 
  Clock, 
  Terminal, 
  Laptop, 
  FileText,
  Lock
} from 'lucide-react';

export const AuditLogsView: React.FC = () => {
  const { auditLogs } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = auditLogs.filter(log => {
    return log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
           log.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
           log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
           log.ip_address.includes(searchTerm);
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div>
          <h1 className="text-2xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
            <ShieldAlert className="w-6 h-6 text-cyan-600" />
            <span>Security Audit Trail & Activity Logs</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Immutable log of administrative operations, voucher generation, price modifications, system logins, and router API executions.
          </p>
        </div>

        <div className="text-xs text-slate-500 font-mono">
          Total Logs: <strong className="text-slate-900">{auditLogs.length}</strong>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search audit logs by username, action, IP, or details..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:border-cyan-600 focus:outline-hidden"
          />
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="p-3.5">Timestamp</th>
                <th className="p-3.5">User / Operator</th>
                <th className="p-3.5">Action Executed</th>
                <th className="p-3.5">Audit Details</th>
                <th className="p-3.5">Source IP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium font-mono">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="p-3.5 text-slate-500 text-[11px] whitespace-nowrap">
                    {log.timestamp}
                  </td>

                  <td className="p-3.5 font-sans">
                    <span className="font-bold text-slate-900">@{log.username}</span>
                  </td>

                  <td className="p-3.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-cyan-950 border border-slate-200">
                      {log.action}
                    </span>
                  </td>

                  <td className="p-3.5 text-slate-700 font-sans text-xs">
                    {log.details}
                  </td>

                  <td className="p-3.5 text-slate-500 text-[11px]">
                    {log.ip_address}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
