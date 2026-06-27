import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { FileText, Send, ShieldAlert } from 'lucide-react';

const TrainerAddForumPost = () => {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (user?.status === 'Blocked') {
      toast.error('Action restricted by Admin: Your account is restricted from posting.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await axios.post('/api/forum', { title, image, description });
      toast.success(res.data.message || 'Forum post published successfully!');
      setTitle('');
      setImage('');
      setDescription('');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to publish post';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">Add Forum Post</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Share valuable fitness, nutrition, and workout advice with the community.</p>
      </div>

      {user?.status === 'Blocked' && (
        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-500/30 text-rose-600 dark:text-rose-400 text-xs font-bold flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 shrink-0" />
          <span>Action restricted by Admin. Blocked accounts cannot post content.</span>
        </div>
      )}

      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase text-slate-500">Post Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 5 Essential Recovery Secrets for Lifters"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase text-slate-500">Image URL</label>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase text-slate-500">Content / Description</label>
            <textarea
              rows={6}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write your detailed article, workout breakdown, or nutrition guidance..."
              className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting || user?.status === 'Blocked'}
            className="w-full py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg shadow-rose-600/30 transition flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>Publish Article</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default TrainerAddForumPost;
