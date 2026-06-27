import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Shield, ShieldAlert, UserCheck, Lock, Unlock } from 'lucide-react';
import Loading from '../Loading';

const AdminManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    try {
      const res = await axios.get('/api/users/all');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleBlockStatus = async (userId, currentStatus) => {
    const newStatus = currentStatus === 'Active' ? 'Blocked' : 'Active';
    try {
      await axios.patch(`/api/users/${userId}/status`, { status: newStatus });
      toast.success(`User successfully ${newStatus === 'Blocked' ? 'blocked' : 'unblocked'}`);
      setUsers(prev => prev.map(u => u._id === userId ? { ...u, status: newStatus } : u));
    } catch (err) {
      toast.error('Failed to update user status');
    }
  };

  const makeAdmin = async (userId) => {
    if (!window.confirm('Are you sure you want to promote this user to Admin?')) return;
    try {
      await axios.patch(`/api/users/${userId}/role`, { role: 'Admin' });
      toast.success('User promoted to Admin successfully!');
      setUsers(prev => prev.map(u => u._id === userId ? { ...u, role: 'Admin' } : u));
    } catch (err) {
      toast.error('Failed to promote user');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">Manage Platform Users</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Review registered members, toggle soft-blocks, and grant administrative access.</p>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 uppercase text-[11px] font-extrabold tracking-wider border-b border-slate-100 dark:border-slate-800">
                <th className="py-4 px-6">User</th>
                <th className="py-4 px-6">Email</th>
                <th className="py-4 px-6">Role</th>
                <th className="py-4 px-6">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img src={u.image} alt={u.name} className="w-9 h-9 rounded-full object-cover ring-2 ring-slate-200" />
                      <span className="font-bold text-slate-900 dark:text-white">{u.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-slate-600 dark:text-slate-300 font-semibold">{u.email}</td>
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      u.role === 'Admin' ? 'bg-rose-500/10 text-rose-500' :
                      u.role === 'Trainer' ? 'bg-amber-500/10 text-amber-500' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      u.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                    }`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right space-x-2">
                    {u.role !== 'Admin' && (
                      <button
                        onClick={() => makeAdmin(u._id)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold hover:bg-emerald-100 transition inline-flex items-center gap-1"
                      >
                        <UserCheck className="w-3.5 h-3.5" /> Make Admin
                      </button>
                    )}

                    <button
                      onClick={() => toggleBlockStatus(u._id, u.status)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition inline-flex items-center gap-1 ${
                        u.status === 'Active'
                          ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      {u.status === 'Active' ? (
                        <><Lock className="w-3.5 h-3.5" /> Block</>
                      ) : (
                        <><Unlock className="w-3.5 h-3.5" /> Unblock</>
                      )}
                    </button>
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

export default AdminManageUsers;
