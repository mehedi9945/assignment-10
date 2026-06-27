import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FolderKanban, CheckCircle2, XCircle, Trash2 } from 'lucide-react';
import Loading from '../Loading';

const AdminManageClasses = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAdminClasses = async () => {
    try {
      const res = await axios.get('/api/classes/admin/all');
      setClasses(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminClasses();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await axios.patch(`/api/classes/${id}/status`, { status });
      toast.success(`Class status set to ${status}`);
      setClasses(prev => prev.map(c => c._id === id ? { ...c, status } : c));
    } catch (err) {
      toast.error('Failed to update class status');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this class permanently?')) return;
    try {
      await axios.delete(`/api/classes/${id}`);
      toast.success('Class deleted permanently');
      setClasses(prev => prev.filter(c => c._id !== id));
    } catch (err) {
      toast.error('Failed to delete class');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">Manage Submitted Classes</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Review programs submitted by trainers. Approve for public catalog listing or reject/delete.</p>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        {classes.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <FolderKanban className="w-12 h-12 mx-auto opacity-40 mb-3" />
            <h3 className="text-lg font-bold">No classes submitted yet</h3>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 uppercase text-[11px] font-extrabold tracking-wider border-b border-slate-100 dark:border-slate-800">
                  <th className="py-4 px-6">Class Title</th>
                  <th className="py-4 px-6">Trainer</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Price</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {classes.map((c) => (
                  <tr key={c._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition">
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">{c.title}</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-300 font-semibold">{c.trainerName}</td>
                    <td className="py-4 px-6 text-xs font-semibold text-rose-500">{c.category}</td>
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">${c.price}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        c.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-500' :
                        c.status === 'Pending' ? 'bg-amber-500/10 text-amber-500' : 'bg-rose-500/10 text-rose-500'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right space-x-2">
                      {c.status !== 'Approved' && (
                        <button
                          onClick={() => handleUpdateStatus(c._id, 'Approved')}
                          className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 text-xs font-bold hover:bg-emerald-100 transition inline-flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                        </button>
                      )}
                      {c.status !== 'Rejected' && (
                        <button
                          onClick={() => handleUpdateStatus(c._id, 'Rejected')}
                          className="px-3 py-1.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 text-xs font-bold hover:bg-amber-100 transition inline-flex items-center gap-1"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Reject
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(c._id)}
                        className="px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-xs font-bold hover:bg-rose-100 transition inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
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

export default AdminManageClasses;
