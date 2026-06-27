import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { CalendarCheck, ExternalLink, Dumbbell } from 'lucide-react';
import Loading from '../Loading';

const UserBookedClasses = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await axios.get('/api/bookings/my');
        setBookings(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">My Booked Classes</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Review all sessions you have successfully registered and paid for.</p>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        {bookings.length === 0 ? (
          <div className="p-12 text-center space-y-4">
            <Dumbbell className="w-12 h-12 text-slate-400 mx-auto opacity-40" />
            <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 font-outfit">No booked classes found</h3>
            <Link to="/classes" className="inline-block px-6 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold shadow-md">
              Browse & Book Classes
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 uppercase text-[11px] font-extrabold tracking-wider border-b border-slate-100 dark:border-slate-800">
                  <th className="py-4 px-6">Class Name</th>
                  <th className="py-4 px-6">Trainer Name</th>
                  <th className="py-4 px-6">Schedule</th>
                  <th className="py-4 px-6">Paid Price</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition">
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">{b.classTitle}</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-300 font-semibold">{b.trainerName}</td>
                    <td className="py-4 px-6 text-slate-500 dark:text-slate-400 text-xs">{b.classId?.schedule || 'Scheduled'}</td>
                    <td className="py-4 px-6 font-bold text-rose-600 dark:text-rose-400">${b.price}</td>
                    <td className="py-4 px-6 text-right">
                      <Link
                        to={`/classes/${b.classId?._id || b.classId}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-600 hover:text-white text-slate-700 dark:text-slate-200 text-xs font-bold transition"
                      >
                        <span>View Class</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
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

export default UserBookedClasses;
