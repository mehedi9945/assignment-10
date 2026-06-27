import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Users, FolderKanban, CalendarCheck, ShieldCheck, DollarSign } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend } from 'recharts';
import Loading from '../Loading';

const COLORS = ['#e11d48', '#f59e0b', '#10b981', '#6366f1'];

const AdminOverview = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalClasses: 0,
    totalBookings: 0,
    totalRevenue: 0,
    userRoles: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const res = await axios.get('/api/users/stats');
        setStats(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminStats();
  }, []);

  if (loading) return <Loading />;

  const chartData = [
    { name: 'Users', count: stats.totalUsers },
    { name: 'Classes', count: stats.totalClasses },
    { name: 'Bookings', count: stats.totalBookings }
  ];

  const pieData = stats.userRoles?.map(r => ({
    name: r._id || 'User',
    value: r.count
  })) || [];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">Admin Control Center</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Real-time telemetry and overall operational performance metrics.</p>
      </div>

      {/* Visual Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-slate-400">Total Registered Users</span>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white font-outfit mt-1">{stats.totalUsers}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-slate-400">Total Fitness Classes</span>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white font-outfit mt-1">{stats.totalClasses}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
            <FolderKanban className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg flex items-center justify-between">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-slate-400">Total Class Bookings</span>
            <h3 className="text-3xl font-black text-slate-900 dark:text-white font-outfit mt-1">{stats.totalBookings}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <CalendarCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-br from-rose-600 to-rose-500 text-white shadow-xl flex items-center justify-between">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-rose-100">Total Revenue</span>
            <h3 className="text-3xl font-black font-outfit mt-1">${stats.totalRevenue}</h3>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>

      {/* Recharts Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Bar Chart */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white font-outfit">Platform Distribution Volume</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                <Bar dataKey="count" fill="#e11d48" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white font-outfit">User Role Demographics</h3>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Profile Card */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg flex items-center gap-6">
        <img src={user?.image} alt={user?.name} className="w-20 h-20 rounded-full object-cover ring-4 ring-rose-500/30" />
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-2xl font-black text-slate-900 dark:text-white font-outfit">{user?.name}</h4>
            <span className="px-3 py-1 rounded-full bg-rose-500/10 text-rose-500 text-xs font-bold uppercase tracking-wider border border-rose-500/20 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Admin Badge
            </span>
          </div>
          <p className="text-sm font-semibold text-slate-500 mt-1">{user?.email}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;
