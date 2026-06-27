import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { Award, Send, ShieldAlert } from 'lucide-react';

const UserApplyTrainer = () => {
  const { user } = useAuth();
  const [experience, setExperience] = useState('');
  const [specialty, setSpecialty] = useState('HIIT & Functional Training');
  const [availableTime, setAvailableTime] = useState('Morning (07:00 AM - 12:00 PM)');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (user?.status === 'Blocked') {
      toast.error('Action restricted by Admin: Your account is currently blocked from submitting applications.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await axios.post('/api/trainers/apply', {
        experience,
        specialty,
        availableTime
      });
      toast.success(res.data.message || 'Application submitted successfully!');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to submit application';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">Apply as Trainer</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Join IronPulse's elite fitness coaching team.</p>
      </div>

      {user?.status === 'Blocked' && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-bold flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <span>Action restricted by Admin. Blocked accounts cannot submit new trainer applications.</span>
        </div>
      )}

      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase text-slate-500">Experience (in Years)</label>
            <input
              type="number"
              min="1"
              max="40"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              placeholder="e.g. 5"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase text-slate-500">Fitness Specialty</label>
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
            >
              <option value="HIIT & Functional Training">HIIT & Functional Training</option>
              <option value="Vinyasa & Power Yoga">Vinyasa & Power Yoga</option>
              <option value="Heavy Strength & Powerlifting">Heavy Strength & Powerlifting</option>
              <option value="Core Pilates & Mobility">Core Pilates & Mobility</option>
              <option value="Cardio Endurance Blast">Cardio Endurance Blast</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase text-slate-500">Available Time Slots</label>
            <input
              type="text"
              value={availableTime}
              onChange={(e) => setAvailableTime(e.target.value)}
              placeholder="e.g. Mon-Wed-Fri mornings"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting || user?.status === 'Blocked'}
            className="w-full py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg shadow-rose-600/30 transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>Submit Application</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserApplyTrainer;
