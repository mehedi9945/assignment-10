import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { CalendarCheck, Heart, User, ShieldAlert, CheckCircle2, Clock, XCircle } from 'lucide-react';
import Loading from '../Loading';

const UserOverview = () => {
  const { user } = useAuth();
  const [bookedCount, setBookedCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const [bookedRes, favRes, appRes] = await Promise.all([
          axios.get('/api/bookings/my'),
          axios.get('/api/favorites/my'),
          axios.get('/api/trainers/application/my')
        ]);
        setBookedCount(bookedRes.data.length);
        setFavoriteCount(favRes.data.length);
        setApplication(appRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">Member Overview</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Welcome back to your personalized fitness hub.</p>
      </div>

      {/* Visual Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-3xl bg-gradient-to-br from-rose-600 to-rose-500 text-white shadow-xl flex items-center justify-between">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-rose-100">Total Booked Classes</span>
            <h3 className="text-4xl font-black font-outfit mt-1">{bookedCount}</h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
            <CalendarCheck className="w-7 h-7 text-white" />
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-xl flex items-center justify-between border border-slate-700">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-slate-400">Favorite Saved Routines</span>
            <h3 className="text-4xl font-black font-outfit mt-1">{favoriteCount}</h3>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-rose-500/20 flex items-center justify-center">
            <Heart className="w-7 h-7 text-rose-500" />
          </div>
        </div>
      </div>

      {/* Profile Details Card */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white font-outfit border-b border-slate-100 dark:border-slate-800 pb-4">
          Profile Details
        </h3>
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <img src={user?.image} alt={user?.name} className="w-24 h-24 rounded-full object-cover ring-4 ring-rose-500/30 shadow-md" />
          <div className="space-y-2 text-center sm:text-left">
            <div className="flex items-center gap-3 justify-center sm:justify-start">
              <h4 className="text-2xl font-black text-slate-900 dark:text-white font-outfit">{user?.name}</h4>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold uppercase tracking-wider border border-emerald-500/20">
                {user?.role} Badge
              </span>
            </div>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{user?.email}</p>
            <div className="text-xs font-semibold text-slate-400">
              Account Status: <span className={user?.status === 'Active' ? 'text-emerald-500 font-bold' : 'text-rose-500 font-bold'}>{user?.status}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trainer Application Status Tracker */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg space-y-4">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white font-outfit border-b border-slate-100 dark:border-slate-800 pb-4">
          Trainer Application Status
        </h3>

        {!application ? (
          <p className="text-sm text-slate-500">You haven't applied to become a certified trainer yet. Navigate to "Apply as Trainer" to start!</p>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800">
              <div>
                <span className="text-xs text-slate-400 uppercase font-bold">Specialty & Experience</span>
                <p className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">
                  {application.specialty} ({application.experience} Years Exp)
                </p>
              </div>
              <div className="flex items-center gap-2">
                {application.status === 'Pending' && (
                  <span className="px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-500 text-xs font-bold flex items-center gap-1.5 border border-amber-500/20">
                    <Clock className="w-4 h-4" /> Pending Review
                  </span>
                )}
                {application.status === 'Approved' && (
                  <span className="px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-bold flex items-center gap-1.5 border border-emerald-500/20">
                    <CheckCircle2 className="w-4 h-4" /> Approved Trainer
                  </span>
                )}
                {application.status === 'Rejected' && (
                  <span className="px-4 py-1.5 rounded-full bg-rose-500/10 text-rose-500 text-xs font-bold flex items-center gap-1.5 border border-rose-500/20">
                    <XCircle className="w-4 h-4" /> Application Rejected
                  </span>
                )}
              </div>
            </div>

            {application.status === 'Rejected' && application.adminFeedback && (
              <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-500/20 space-y-1">
                <div className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4" /> Admin Feedback:
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                  "{application.adminFeedback}"
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserOverview;
