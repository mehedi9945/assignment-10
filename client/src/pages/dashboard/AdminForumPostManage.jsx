import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Trash2, MessageSquare, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Loading from '../Loading';

const AdminForumPostManage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAllPosts = async () => {
    try {
      const res = await axios.get('/api/forum', { params: { limit: 50 } });
      setPosts(res.data.posts);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllPosts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to moderate and delete this post?')) return;
    try {
      await axios.delete(`/api/forum/${id}`);
      toast.success('Post removed by Admin moderation');
      setPosts(prev => prev.filter(p => p._id !== id));
    } catch (err) {
      toast.error('Failed to remove post');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">Forum Moderation Panel</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Review published articles across all trainers and admins and purge inappropriate content.</p>
      </div>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
        {posts.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <MessageSquare className="w-12 h-12 mx-auto opacity-40 mb-3" />
            <h3 className="text-lg font-bold">No forum posts found</h3>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 uppercase text-[11px] font-extrabold tracking-wider border-b border-slate-100 dark:border-slate-800">
                  <th className="py-4 px-6">Post Title</th>
                  <th className="py-4 px-6">Author</th>
                  <th className="py-4 px-6">Role</th>
                  <th className="py-4 px-6">Comments</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {posts.map((p) => (
                  <tr key={p._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition">
                    <td className="py-4 px-6 font-bold text-slate-900 dark:text-white">{p.title}</td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-300 font-semibold">{p.authorName}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        p.authorRole === 'Admin' ? 'bg-rose-500/10 text-rose-500' : 'bg-amber-500/10 text-amber-500'
                      }`}>
                        {p.authorRole}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-semibold text-slate-600 dark:text-slate-400">{p.comments?.length || 0}</td>
                    <td className="py-4 px-6 text-right space-x-2">
                      <Link
                        to={`/forum/${p._id}`}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 transition inline-flex items-center gap-1"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Inspect
                      </Link>
                      <button
                        onClick={() => handleDelete(p._id)}
                        className="px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-xs font-bold hover:bg-rose-100 transition inline-flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Purge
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

export default AdminForumPostManage;
