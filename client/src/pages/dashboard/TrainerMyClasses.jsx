import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import Modal from '../../components/Modal';
import Loading from '../Loading';
import { Edit, Trash2, Users, FolderKanban } from 'lucide-react';

const TrainerMyClasses = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  // Update Modal State
  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState(null);
  const [updateForm, setUpdateForm] = useState({ title: '', price: '', schedule: '', description: '' });

  // View Students Modal State
  const [studentsModalOpen, setStudentsModalOpen] = useState(false);
  const [attendees, setAttendees] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(false);

  const fetchMyClasses = async () => {
    try {
      const res = await axios.get('/api/classes/trainer/my');
      setClasses(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyClasses();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this class? This action cannot be undone.')) return;
    try {
      await axios.delete(`/api/classes/${id}`);
      toast.success('Class deleted successfully');
      setClasses(prev => prev.filter(c => c._id !== id));
    } catch (err) {
      toast.error('Failed to delete class');
    }
  };

  const openUpdateModal = (item) => {
    setSelectedClass(item);
    setUpdateForm({
      title: item.title,
      price: item.price,
      schedule: item.schedule,
      description: item.description
    });
    setUpdateModalOpen(true);
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`/api/classes/${selectedClass._id}`, updateForm);
      toast.success('Class updated successfully!');
      setUpdateModalOpen(false);
      fetchMyClasses();
    } catch (err) {
      toast.error('Failed to update class');
    }
  };

  const openViewStudentsModal = async (classId) => {
    setStudentsModalOpen(true);
    setLoadingStudents(true);
    try {
      const res = await axios.get(`/api/bookings/attendees/${classId}`);
      setAttendees(res.data);
    } catch (err) {
      toast.error('Failed to load enrolled attendees');
    } finally {
      setLoadingStudents(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">My Created Classes</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Manage your listed sessions, edit details, or inspect attendee rosters.</p>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        {classes.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <FolderKanban className="w-12 h-12 mx-auto opacity-40 mb-3" />
            <h3 className="text-lg font-bold">No classes created yet</h3>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 uppercase text-[11px] font-extrabold tracking-wider border-b border-slate-100 dark:border-slate-800">
                  <th className="py-4 px-6">Class Title</th>
                  <th className="py-4 px-6">Category</th>
                  <th className="py-4 px-6">Price</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6">Bookings</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {classes.map((c) => (
                  <tr key={c._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition">
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">{c.title}</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-300 text-xs">{c.category}</td>
                    <td className="py-4 px-6 font-bold text-rose-600 dark:text-rose-400">${c.price}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        c.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-500' :
                        c.status === 'Pending' ? 'bg-amber-500/10 text-amber-500' : 'bg-rose-500/10 text-rose-500'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-semibold text-slate-600 dark:text-slate-400">{c.bookingCount || 0}</td>
                    <td className="py-4 px-6 text-right space-x-2">
                      <button
                        onClick={() => openViewStudentsModal(c._id)}
                        className="px-3 py-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 text-xs font-bold hover:bg-indigo-100 transition inline-flex items-center gap-1"
                      >
                        <Users className="w-3.5 h-3.5" /> View Students
                      </button>
                      <button
                        onClick={() => openUpdateModal(c)}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 transition inline-flex items-center gap-1"
                      >
                        <Edit className="w-3.5 h-3.5" /> Update
                      </button>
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

      {/* Update Class Modal */}
      <Modal isOpen={updateModalOpen} onClose={() => setUpdateModalOpen(false)} title="Update Class Details">
        <form onSubmit={handleUpdateSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase text-slate-500">Class Title</label>
            <input
              type="text"
              value={updateForm.title}
              onChange={(e) => setUpdateForm({ ...updateForm, title: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-500">Price ($)</label>
              <input
                type="number"
                value={updateForm.price}
                onChange={(e) => setUpdateForm({ ...updateForm, price: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase text-slate-500">Schedule</label>
              <input
                type="text"
                value={updateForm.schedule}
                onChange={(e) => setUpdateForm({ ...updateForm, schedule: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm"
                required
              />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase text-slate-500">Description</label>
            <textarea
              rows={3}
              value={updateForm.description}
              onChange={(e) => setUpdateForm({ ...updateForm, description: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm"
              required
            />
          </div>
          <button type="submit" className="w-full py-3 rounded-xl bg-rose-600 text-white font-bold text-sm">
            Save Changes
          </button>
        </form>
      </Modal>

      {/* View Enrolled Students Modal */}
      <Modal isOpen={studentsModalOpen} onClose={() => setStudentsModalOpen(false)} title="Enrolled Students Roster">
        {loadingStudents ? (
          <p className="text-center py-6 text-sm text-slate-400">Loading attendees...</p>
        ) : attendees.length === 0 ? (
          <p className="text-center py-6 text-sm text-slate-500 italic">No students enrolled in this session yet.</p>
        ) : (
          <div className="space-y-3">
            {attendees.map((b) => (
              <div key={b._id} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                <img
                  src={b.userId?.image || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                  alt={b.userId?.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-slate-800 dark:text-white text-sm">{b.userId?.name || b.userEmail}</div>
                  <div className="text-xs text-slate-500">{b.userEmail} • Booked on {new Date(b.bookedAt).toLocaleDateString()}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default TrainerMyClasses;
