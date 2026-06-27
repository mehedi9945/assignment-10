import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Heart, Trash2, ExternalLink, Dumbbell } from 'lucide-react';
import Loading from '../Loading';

const UserFavoriteClasses = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFavorites = async () => {
    try {
      const res = await axios.get('/api/favorites/my');
      setFavorites(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handleRemove = async (classId) => {
    try {
      await axios.delete(`/api/favorites/${classId}`);
      setFavorites(prev => prev.filter(f => f.classId?._id !== classId));
      toast.success('Removed from favorites');
    } catch (err) {
      toast.error('Failed to remove favorite');
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit">Favorite Classes</h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Manage all saved classes and quick access your preferred workouts.</p>
      </div>

      {favorites.length === 0 ? (
        <div className="p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl text-center space-y-4">
          <Heart className="w-12 h-12 text-slate-400 mx-auto opacity-40" />
          <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 font-outfit">No favorite classes saved</h3>
          <Link to="/classes" className="inline-block px-6 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold shadow-md">
            Discover Classes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((fav) => {
            const item = fav.classId;
            if (!item) return null;
            return (
              <div
                key={fav._id}
                className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <img src={item.image} alt={item.title} className="w-full h-44 object-cover" />
                  <div className="p-5 space-y-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-500 text-[10px] font-bold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white font-outfit line-clamp-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-500">Trainer: <strong className="text-slate-700 dark:text-slate-300">{item.trainerName}</strong></p>
                  </div>
                </div>

                <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 mt-auto pt-4">
                  <span className="text-base font-black text-rose-600 dark:text-rose-400">${item.price}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleRemove(item._id)}
                      title="Remove Favorite"
                      className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <Link
                      to={`/classes/${item._id}`}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-rose-600 text-white text-xs font-bold transition"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default UserFavoriteClasses;
