import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { FolderKanban, Users, Award, Dumbbell } from 'lucide-react';
import Loading from '../Loading';

const TrainerOverview = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalClasses: 0, totalStudents: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('/api/trainers/stats');
        setStats(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">Trainer Studio Overview</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Manage your class roster and track enrolled students.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-gradient-to-br from-rose-600 to-rose-500 text-white shadow-xl flex items-center justify-between">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-rose-100">Total Classes Created</span>
            <h3 className="text-4xl font-black font-outfit mt-1">{stats.totalClasses}</h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
            <FolderKanban className="w-7 h-7 text-white" />
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-xl flex items-center justify-between border border-slate-700">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-slate-400">Total Students Enrolled</span>
            <h3 className="text-4xl font-black font-outfit mt-1">{stats.totalStudents}</h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-rose-500/20 flex items-center justify-center">
            <Users className="w-7 h-7 text-rose-500" />
          </div>
        </div>
      </div>

      {/* Profile Details Card */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white font-outfit border-b border-slate-100 dark:border-slate-800 pb-4">
          Trainer Profile
        </h3>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <img src={user?.image} alt={user?.name} className="w-24 h-24 rounded-full object-cover ring-4 ring-rose-500/30 shadow-md" />
          <div className="space-y-2 text-center sm:text-left">
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <h4 className="text-2xl font-black text-slate-900 dark:text-white font-outfit">{user?.name}</h4>
              <span className="px-3 py-1 rounded-full bg-rose-500/10 text-rose-500 text-xs font-bold uppercase tracking-wider border border-rose-500/20 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> Trainer Badge
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{user?.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainerOverview;
