import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserAccount, RolePermission } from '../../types';
import { 
  ShieldCheck, 
  UserCheck, 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  Lock,
  Mail,
  Phone,
  Building
} from 'lucide-react';

export const UsersRolesView: React.FC = () => {
  const { 
    users, 
    roles, 
    addUser, 
    updateUser, 
    deleteUser, 
    hotspots, 
    currentUser 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'USERS' | 'ROLES'>('USERS');
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserAccount | null>(null);

  // Form State
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+256 7');
  const [role, setRole] = useState<RolePermission>('HOTSPOT_MANAGER');
  const [hotspotId, setHotspotId] = useState('hs_namwiwa');
  const [status, setStatus] = useState<'ACTIVE' | 'INACTIVE'>('ACTIVE');

  const filteredUsers = users.filter(u => {
    return u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
           u.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           u.email.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const openAdd = () => {
    setEditingUser(null);
    setUsername('');
    setFullName('');
    setEmail('');
    setPhone('+256 7');
    setRole('HOTSPOT_MANAGER');
    setHotspotId('hs_namwiwa');
    setStatus('ACTIVE');
    setModalOpen(true);
  };

  const openEdit = (u: UserAccount) => {
    setEditingUser(u);
    setUsername(u.username);
    setFullName(u.full_name);
    setEmail(u.email);
    setPhone(u.phone);
    setRole(u.role);
    setHotspotId(u.hotspot_id || 'hs_namwiwa');
    setStatus(u.status);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !fullName) return;

    if (editingUser) {
      updateUser(editingUser.id, {
        username,
        full_name: fullName,
        email,
        phone,
        role,
        hotspot_id: role === 'SUPER_ADMIN' ? undefined : hotspotId,
        status
      });
    } else {
      addUser({
        username,
        full_name: fullName,
        email,
        phone,
        role,
        hotspot_id: role === 'SUPER_ADMIN' ? undefined : hotspotId,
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
            <ShieldCheck className="w-6 h-6 text-cyan-600" />
            <span>Staff Accounts & Granular RBAC Permissions</span>
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Role-Based Access Control: Super Admin, Hotspot Manager, POS Cashier, Field Technician, Reseller Agent, and Read-Only Auditor.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create Staff Account</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setActiveTab('USERS')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'USERS' ? 'bg-slate-900 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          System Users ({users.length})
        </button>
        <button
          onClick={() => setActiveTab('ROLES')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'ROLES' ? 'bg-slate-900 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          RBAC Role Permission Matrix
        </button>
      </div>

      {/* TAB 1: USERS LIST */}
      {activeTab === 'USERS' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
          <div className="p-4 border-b border-slate-100">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search staff accounts by name, username, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:border-cyan-600 focus:outline-hidden"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-600 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Staff Name & Username</th>
                  <th className="p-3.5">Assigned Role</th>
                  <th className="p-3.5">Hotspot Node Scope</th>
                  <th className="p-3.5">Contact Details</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Last Login</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredUsers.map((u) => {
                  const hs = hotspots.find(h => h.id === u.hotspot_id);
                  const isCurrent = u.id === currentUser.id;

                  return (
                    <tr key={u.id} className={`hover:bg-slate-50 ${isCurrent ? 'bg-cyan-50/50' : ''}`}>
                      <td className="p-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
                            {u.full_name.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-bold text-slate-900 flex items-center gap-1.5">
                              <span>{u.full_name}</span>
                              {isCurrent && <span className="text-[10px] bg-cyan-600 text-white px-1.5 py-0.2 rounded font-mono font-bold">YOU</span>}
                            </div>
                            <div className="text-[11px] text-slate-500 font-mono">@{u.username}</div>
                          </div>
                        </div>
                      </td>

                      <td className="p-3.5">
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                          u.role === 'SUPER_ADMIN' ? 'bg-purple-100 text-purple-800' :
                          u.role === 'HOTSPOT_MANAGER' ? 'bg-cyan-100 text-cyan-800' :
                          u.role === 'POS_CASHIER' ? 'bg-emerald-100 text-emerald-800' :
                          'bg-slate-100 text-slate-700'
                        }`}>
                          {u.role.replace('_', ' ')}
                        </span>
                      </td>

                      <td className="p-3.5 text-slate-700 font-semibold">
                        {u.role === 'SUPER_ADMIN' ? (
                          <span className="text-purple-700 font-bold">★ Full Global Access</span>
                        ) : (
                          hs?.name || 'Assigned Hotspot'
                        )}
                      </td>

                      <td className="p-3.5 text-slate-600 text-[11px]">
                        <div>{u.email}</div>
                        <div className="font-mono text-slate-400">{u.phone}</div>
                      </td>

                      <td className="p-3.5">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                          u.status === 'ACTIVE' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${u.status === 'ACTIVE' ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                          {u.status}
                        </span>
                      </td>

                      <td className="p-3.5 text-slate-400 text-[11px] font-mono">
                        {u.last_login}
                      </td>

                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => openEdit(u)}
                            className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600"
                            title="Edit User"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>

                          {!isCurrent && (
                            <button
                              onClick={() => {
                                if (confirm(`Delete staff account @${u.username}?`)) {
                                  deleteUser(u.id);
                                }
                              }}
                              className="p-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-600"
                              title="Delete User"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: RBAC MATRIX */}
      {activeTab === 'ROLES' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {roles.map(r => (
              <div key={r.role} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <h3 className="font-bold text-sm text-slate-900 font-['Outfit']">{r.name}</h3>
                  <span className="text-[10px] font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-600">{r.role}</span>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">{r.description}</p>

                <div className="space-y-1.5 pt-2">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Assigned Permissions:</span>
                  <div className="flex flex-wrap gap-1">
                    {r.permissions.map(p => (
                      <span key={p} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add / Edit User Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h2 className="text-xl font-black text-slate-900 font-['Outfit'] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-cyan-600" />
                <span>{editingUser ? 'Edit Staff Account' : 'Create New Staff Account'}</span>
              </h2>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold p-1">✕</button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Username *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. jnamwiwa"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Bosco"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="staff@sinaninet.ug"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Phone</label>
                  <input
                    type="tel"
                    placeholder="+256 702 123 456"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Assigned Role</label>
                  <select
                    value={role}
                    onChange={(e: any) => setRole(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white font-bold"
                  >
                    <option value="SUPER_ADMIN">SUPER ADMIN (Global Access)</option>
                    <option value="HOTSPOT_MANAGER">HOTSPOT MANAGER</option>
                    <option value="POS_CASHIER">POS CASHIER</option>
                    <option value="FIELD_TECHNICIAN">FIELD TECHNICIAN</option>
                    <option value="RESELLER_AGENT">RESELLER AGENT</option>
                    <option value="READ_ONLY_AUDITOR">READ-ONLY AUDITOR</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Hotspot Node Scope</label>
                  <select
                    disabled={role === 'SUPER_ADMIN'}
                    value={hotspotId}
                    onChange={(e) => setHotspotId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white disabled:bg-slate-100"
                  >
                    {hotspots.map(h => (
                      <option key={h.id} value={h.id}>{h.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Account Status</label>
                <select
                  value={status}
                  onChange={(e: any) => setStatus(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:border-cyan-600 focus:outline-hidden bg-white"
                >
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="INACTIVE">INACTIVE / SUSPENDED</option>
                </select>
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
                  {editingUser ? 'Save User Account' : 'Create Staff Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
