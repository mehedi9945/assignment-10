import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { ThumbsUp, ThumbsDown, MessageSquare, Trash2, Send, ArrowLeft, Shield } from 'lucide-react';
import Loading from './Loading';

const ForumPostDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  const fetchPostDetails = async () => {
    try {
      const res = await axios.get(`/api/forum/${id}`);
      setPost(res.data);
    } catch (err) {
      toast.error('Failed to load post details');
      navigate('/forum');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPostDetails();
  }, [id]);

  const handleVote = async (type) => {
    if (!user) {
      toast.error('Please login to vote');
      return;
    }
    try {
      const res = await axios.patch(`/api/forum/${id}/vote`, { type });
      setPost(res.data.post);
      toast.success(res.data.message);
    } catch (err) {
      const msg = err.response?.data?.message || 'Voting failed';
      toast.error(msg);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    setSubmittingComment(true);
    try {
      const res = await axios.post(`/api/forum/${id}/comments`, { content: commentText });
      setPost(res.data.post);
      setCommentText('');
      toast.success('Comment published!');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to add comment';
      toast.error(msg);
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) return;
    try {
      const res = await axios.delete(`/api/forum/${id}/comments/${commentId}`);
      setPost(res.data.post);
      toast.success('Comment deleted');
    } catch (err) {
      toast.error('Failed to delete comment');
    }
  };

  if (loading) return <Loading />;
  if (!post) return null;

  const hasLiked = user && post.likes?.includes(user.id);
  const hasDisliked = user && post.dislikes?.includes(user.id);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <button
        onClick={() => navigate('/forum')}
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Community Forum
      </button>

      <article className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl">
        <div className="relative h-96">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent"></div>
          
          <div className="absolute bottom-8 left-8 right-8 text-white space-y-3">
            <div className="flex items-center gap-3 text-xs font-bold">
              <span className="px-3 py-1 rounded-full bg-rose-600 text-white">{post.authorRole}</span>
              <span>By {post.authorName}</span>
              <span>•</span>
              <span>{new Date(post.createdAt).toLocaleDateString()}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black font-outfit leading-tight">{post.title}</h1>
          </div>
        </div>

        <div className="p-8 sm:p-10 space-y-8">
          {/* Post Description */}
          <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-base leading-relaxed">
            <p>{post.description}</p>
          </div>

          {/* Like / Dislike Bar */}
          <div className="flex items-center gap-4 pt-6 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => handleVote('like')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition ${
                hasLiked
                  ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <ThumbsUp className={`w-4 h-4 ${hasLiked ? 'fill-white' : ''}`} />
              <span>Like ({post.likes?.length || 0})</span>
            </button>

            <button
              onClick={() => handleVote('dislike')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition ${
                hasDisliked
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <ThumbsDown className={`w-4 h-4 ${hasDisliked ? 'fill-white' : ''}`} />
              <span>Dislike ({post.dislikes?.length || 0})</span>
            </button>
          </div>

          {/* Comments Section */}
          <div className="space-y-6 pt-8 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white font-outfit flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-rose-500" />
              <span>Comments ({post.comments?.length || 0})</span>
            </h3>

            {/* Add Comment Form */}
            <form onSubmit={handleAddComment} className="flex gap-3">
              <input
                type="text"
                placeholder="Share your thoughts or ask a question..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                required
              />
              <button
                type="submit"
                disabled={submittingComment}
                className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-md transition flex items-center gap-2 disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>Post</span>
              </button>
            </form>

            {/* Comment List */}
            <div className="space-y-4 pt-4">
              {post.comments?.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No comments yet. Be the first to start the discussion!</p>
              ) : (
                post.comments?.map((comment) => (
                  <div
                    key={comment._id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={comment.userImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'}
                        alt={comment.userName}
                        className="w-9 h-9 rounded-full object-cover mt-1 shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-900 dark:text-white">{comment.userName}</span>
                          <span className="text-[10px] text-slate-400">{new Date(comment.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                          {comment.content}
                        </p>
                      </div>
                    </div>

                    {(user?.role === 'Admin' || user?.id === comment.userId) && (
                      <button
                        onClick={() => handleDeleteComment(comment._id)}
                        title="Delete Comment"
                        className="text-slate-400 hover:text-rose-500 transition p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

export default ForumPostDetails;
