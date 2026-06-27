import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Trash2, MessageSquare, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import Loading from '../Loading';

const TrainerMyForumPosts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyPosts = async () => {
    try {
      const res = await axios.get('/api/forum/trainer/my');
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this forum post?')) return;
    try {
      await axios.delete(`/api/forum/${id}`);
      toast.success('Post deleted successfully');
      setPosts(prev => prev.filter(p => p._id !== id));
    } catch (err) {
      toast.error('Failed to delete post');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">My Forum Posts</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Manage articles and community posts created under your author profile.</p>
      </div>

      {posts.length === 0 ? (
        <div className="p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-4">
          <MessageSquare className="w-12 h-12 text-slate-400 mx-auto opacity-40" />
          <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 font-outfit">No forum posts published yet</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div
              key={post._id}
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <img src={post.image} alt={post.title} className="w-full h-44 object-cover" />
                <div className="p-5 space-y-2">
                  <span className="text-[10px] text-slate-400">{new Date(post.createdAt).toLocaleDateString()}</span>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white font-outfit line-clamp-2">
                    {post.title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{post.description}</p>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 mt-auto pt-4">
                <span className="text-xs font-semibold text-slate-400">{post.comments?.length || 0} Comments</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDelete(post._id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <Link
                    to={`/forum/${post._id}`}
                    className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs font-bold hover:bg-rose-600 transition inline-flex items-center gap-1"
                  >
                    <span>View</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TrainerMyForumPosts;
