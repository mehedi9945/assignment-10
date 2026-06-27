import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ShieldCheck, UserMinus } from 'lucide-react';
import Loading from '../Loading';

const AdminManageTrainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTrainers = async () => {
    try {
      const res = await axios.get('/api/trainers/active');
      setTrainers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrainers();
  }, []);

  const demoteTrainer = async (userId) => {
    if (!window.confirm('Are you sure you want to demote this trainer to standard User? They will lose trainer privileges.')) return;
    try {
      await axios.patch(`/api/users/${userId}/role`, { role: 'User' });
      toast.success('Trainer demoted to standard User successfully!');
      setTrainers(prev => prev.filter(t => t._id !== userId));
    } catch (err) {
      toast.error('Failed to demote trainer');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">Active Trainers Roster</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">View active coaching staff or revoke trainer privileges.</p>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        {trainers.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <ShieldCheck className="w-12 h-12 mx-auto opacity-40 mb-3" />
            <h3 className="text-lg font-bold">No active trainers found</h3>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 uppercase text-[11px] font-extrabold tracking-wider border-b border-slate-100 dark:border-slate-800">
                  <th className="py-4 px-6">Trainer</th>
                  <th className="py-4 px-6">Email</th>
                  <th className="py-4 px-6">Badge</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {trainers.map((t) => (
                  <tr key={t._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img src={t.image} alt={t.name} className="w-9 h-9 rounded-full object-cover ring-2 ring-amber-500/40" />
                        <span className="font-bold text-slate-900 dark:text-white">{t.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-300 font-semibold">{t.email}</td>
                    <td className="py-4 px-6">
                      <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-500">
                        Active Trainer
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => demoteTrainer(t._id)}
                        className="px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-xs font-bold hover:bg-rose-100 transition inline-flex items-center gap-1"
                      >
                        <UserMinus className="w-3.5 h-3.5" /> Demote to User
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminManageTrainers;
