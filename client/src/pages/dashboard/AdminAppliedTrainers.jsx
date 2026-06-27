import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import Modal from '../../components/Modal';
import Loading from '../Loading';
import { Award, CheckCircle2, XCircle, Eye } from 'lucide-react';

const AdminAppliedTrainers = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal details state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchApplications = async () => {
    try {
      const res = await axios.get('/api/trainers/applications');
      setApplications(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const openDetailsModal = (app) => {
    setSelectedApp(app);
    setFeedback(app.adminFeedback || '');
    setModalOpen(true);
  };

  const handleReview = async (status) => {
    setActionLoading(true);
    try {
      await axios.patch(`/api/trainers/applications/${selectedApp._id}`, {
        status,
        adminFeedback: feedback
      });
      toast.success(`Application ${status.toLowerCase()} successfully!`);
      setModalOpen(false);
      fetchApplications();
    } catch (err) {
      toast.error('Failed to review application');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">Pending Trainer Applications</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Review incoming applicant qualifications and issue approval or rejection with feedback.</p>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        {applications.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <Award className="w-12 h-12 mx-auto opacity-40 mb-3" />
            <h3 className="text-lg font-bold">No trainer applications submitted yet</h3>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 uppercase text-[11px] font-extrabold tracking-wider border-b border-slate-100 dark:border-slate-800">
                  <th className="py-4 px-6">Applicant</th>
                  <th className="py-4 px-6">Email</th>
                  <th className="py-4 px-6">Specialty</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {applications.map((app) => (
                  <tr key={app._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition">
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">{app.userName}</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-300 font-semibold">{app.userEmail}</td>
                    <td className="py-4 px-6 text-xs font-semibold text-rose-600 dark:text-rose-400">{app.specialty}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        app.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-500' :
                        app.status === 'Pending' ? 'bg-amber-500/10 text-amber-500' : 'bg-rose-500/10 text-rose-500'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => openDetailsModal(app)}
                        className="px-3.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-bold hover:bg-rose-600 transition inline-flex items-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" /> Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Details & Action Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Application Details & Review">
        {selectedApp && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 text-sm">
              <div>
                <span className="text-xs text-slate-400 font-bold uppercase">Experience</span>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5">{selectedApp.experience} Years</p>
              </div>
              <div>
                <span className="text-xs text-slate-400 font-bold uppercase">Specialty</span>
                <p className="font-bold text-rose-600 dark:text-rose-400 mt-0.5">{selectedApp.specialty}</p>
              </div>
              <div className="col-span-2">
                <span className="text-xs text-slate-400 font-bold uppercase">Available Time Slots</span>
                <p className="font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{selectedApp.availableTime}</p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-500">Admin Feedback (Provided to applicant if rejected)</label>
              <textarea
                rows={3}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Write feedback notes regarding application decision..."
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <button
                disabled={actionLoading}
                onClick={() => handleReview('Approved')}
                className="py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition"
              >
                <CheckCircle2 className="w-4 h-4" /> Approve Trainer
              </button>
              <button
                disabled={actionLoading}
                onClick={() => handleReview('Rejected')}
                className="py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition"
              >
                <XCircle className="w-4 h-4" /> Reject Application
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default AdminAppliedTrainers;
