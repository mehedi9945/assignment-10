import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { Calendar, Clock, Award, Users, Heart, CheckCircle2, Shield, ArrowLeft } from 'lucide-react';
import Loading from './Loading';

const ClassDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [fitnessClass, setFitnessClass] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isBooked, setIsBooked] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    const fetchClassAndUserStatus = async () => {
      try {
        const classRes = await axios.get(`/api/classes/${id}`);
        setFitnessClass(classRes.data);

        if (user) {
          const [bookingRes, favoriteRes] = await Promise.all([
            axios.get(`/api/bookings/check/${id}`),
            axios.get(`/api/favorites/check/${id}`)
          ]);
          setIsBooked(bookingRes.data.isBooked);
          setIsFavorite(favoriteRes.data.isFavorite);
        }
      } catch (err) {
        console.error(err);
        toast.error('Failed to load class details');
      } finally {
        setLoading(false);
      }
    };

    fetchClassAndUserStatus();
  }, [id, user]);

  const handleBookNow = () => {
    if (!user) {
      toast.error('Please login to book a class');
      navigate('/login', { state: { from: { pathname: `/classes/${id}` } } });
      return;
    }

    if (isBooked) {
      toast.error('You have already booked this class');
      return;
    }

    navigate(`/payment/${id}`);
  };

  const handleToggleFavorite = async () => {
    if (!user) {
      toast.error('Please login to save favorite classes');
      navigate('/login');
      return;
    }

    setActionLoading(true);
    try {
      const res = await axios.post(`/api/favorites/toggle/${id}`);
      setIsFavorite(res.data.isFavorite);
      if (res.data.isFavorite) {
        toast.success('Successfully added to your favorites!');
      } else {
        toast.success('Removed from favorites!');
      }
    } catch (err) {
      toast.error('Failed to update favorites');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (!fitnessClass) return null;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Classes
      </button>

      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
        {/* Image side */}
        <div className="lg:col-span-7 relative min-h-[350px] lg:min-h-full">
          <img
            src={fitnessClass.image}
            alt={fitnessClass.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent lg:hidden"></div>
          <span className="absolute top-6 left-6 px-4 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md text-white text-xs font-black uppercase tracking-wider">
            {fitnessClass.category}
          </span>
        </div>

        {/* Content side */}
        <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-8">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-rose-500/10 text-rose-500 border border-rose-500/20 uppercase tracking-wider">
                {fitnessClass.difficulty} Level
              </span>
              <span className="text-3xl font-black text-rose-600 dark:text-rose-400 font-outfit">
                ${fitnessClass.price}
              </span>
            </div>

            <h1 className="text-3xl font-black text-slate-900 dark:text-white font-outfit leading-tight">
              {fitnessClass.title}
            </h1>

            <div className="space-y-3 pt-2 border-y border-slate-100 dark:border-slate-800/80 py-4">
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300 text-sm">
                <Users className="w-5 h-5 text-rose-500 shrink-0" />
                <span>Trainer: <strong className="text-slate-900 dark:text-white">{fitnessClass.trainerName}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300 text-sm">
                <Clock className="w-5 h-5 text-rose-500 shrink-0" />
                <span>Duration: <strong>{fitnessClass.duration}</strong></span>
              </div>
              <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300 text-sm">
                <Calendar className="w-5 h-5 text-rose-500 shrink-0" />
                <span>Schedule: <strong>{fitnessClass.schedule}</strong></span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Class Overview</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {fitnessClass.description}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-4">
            <button
              onClick={handleBookNow}
              disabled={isBooked}
              className={`w-full py-4 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 shadow-xl transition-all ${
                isBooked
                  ? 'bg-slate-200 dark:bg-slate-800 text-slate-500 cursor-not-allowed shadow-none'
                  : 'bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-600 text-white shadow-rose-600/30 hover:scale-[1.02]'
              }`}
            >
              {isBooked ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span>Already Booked</span>
                </>
              ) : (
                <span>Book Now — ${fitnessClass.price}</span>
              )}
            </button>

            <button
              onClick={handleToggleFavorite}
              disabled={actionLoading}
              className={`w-full py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 border transition-all ${
                isFavorite
                  ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border-rose-500/30'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span>{isFavorite ? 'Saved to Favorites' : 'Add to Favorites'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassDetails;
