import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Dumbbell, Flame, Users, Calendar, ArrowRight, Star, Trophy, Target, HeartPulse, ShieldCheck, MessageSquare, Calculator } from 'lucide-react';

const Home = () => {
  const [featuredClasses, setFeaturedClasses] = useState([]);
  const [latestPosts, setLatestPosts] = useState([]);
  const [loadingClasses, setLoadingClasses] = useState(true);
  const [loadingPosts, setLoadingPosts] = useState(true);

  // BMI Calculator State
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(175);
  const [bmiResult, setBmiResult] = useState(null);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [classesRes, postsRes] = await Promise.all([
          axios.get('/api/classes/featured'),
          axios.get('/api/forum/latest')
        ]);
        setFeaturedClasses(classesRes.data);
        setLatestPosts(postsRes.data);
      } catch (err) {
        console.error('Error loading home data:', err);
      } finally {
        setLoadingClasses(false);
        setLoadingPosts(false);
      }
    };
    fetchHomeData();
  }, []);

  const calculateBmi = (e) => {
    e.preventDefault();
    if (weight > 0 && height > 0) {
      const heightInMeters = height / 100;
      const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      let category = '';
      if (bmi < 18.5) category = 'Underweight';
      else if (bmi < 24.9) category = 'Normal weight';
      else if (bmi < 29.9) category = 'Overweight';
      else category = 'Obese';
      setBmiResult({ bmi, category });
    }
  };

  return (
    <div className="space-y-24 pb-20 overflow-hidden">
      {/* 1. Banner Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-8">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-rose-950/60 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-rose-500/20 via-transparent to-transparent opacity-70"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-bold tracking-wide">
              <Flame className="w-4 h-4 animate-bounce" />
              <span>THE ULTIMATE FITNESS REVOLUTION</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-none font-outfit">
              UNLEASH YOUR <br />
              <span className="bg-gradient-to-r from-rose-500 via-rose-400 to-amber-400 bg-clip-text text-transparent">
                PEAK POWER.
              </span>
            </h1>

            <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
              Transform your body, mind, and endurance with world-class certified trainers, high-energy group sessions, and a thriving community engineered for results.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to="/classes"
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-rose-500 text-white font-extrabold text-lg shadow-xl shadow-rose-600/30 hover:shadow-rose-600/50 hover:scale-105 transition-all flex items-center justify-center gap-3 group"
              >
                <span>Explore Classes</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/forum"
                className="px-8 py-4 rounded-2xl bg-slate-800/80 backdrop-blur-md border border-slate-700 text-white font-bold text-lg hover:bg-slate-800 transition flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5 text-rose-400" />
                <span>Join Discussion</span>
              </Link>
            </div>

            <div className="pt-8 grid grid-cols-3 gap-6 border-t border-slate-800/80">
              <div>
                <span className="block text-3xl font-black text-white font-outfit">50+</span>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Weekly Classes</span>
              </div>
              <div>
                <span className="block text-3xl font-black text-rose-400 font-outfit">15+</span>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pro Trainers</span>
              </div>
              <div>
                <span className="block text-3xl font-black text-amber-400 font-outfit">99%</span>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Satisfaction</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80"
                alt="Gym workout"
                className="w-full h-[550px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl glassmorphism border border-white/20 text-white space-y-2">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-widest">
                  <Star className="w-4 h-4 fill-amber-400" /> TOP RATED PROGRAM
                </div>
                <h3 className="text-2xl font-bold font-outfit">Hyper HIIT Beast Blast</h3>
                <p className="text-xs text-slate-300">Guided by Alex Rivers • 60 Mins Intensity</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Dynamic Section 1: Featured Classes */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-rose-500 font-extrabold text-xs tracking-widest uppercase">MOST POPULAR SESSIONS</span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-outfit mt-1">
              Featured Fitness Classes
            </h2>
          </div>
          <Link
            to="/classes"
            className="inline-flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold hover:gap-3 transition-all"
          >
            <span>View All Classes</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loadingClasses ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-96 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredClasses.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg hover:shadow-2xl hover:border-rose-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-bold">
                      ${item.price}
                    </span>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>Trainer: <strong className="text-slate-700 dark:text-slate-200">{item.trainerName}</strong></span>
                      <span>•</span>
                      <span>{item.duration}</span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-outfit group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between mt-auto">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-500">
                    <Flame className="w-4 h-4 fill-amber-500" />
                    <span>{item.bookingCount || 0} Bookings</span>
                  </div>
                  <Link
                    to={`/classes/${item._id}`}
                    className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-rose-600 dark:hover:bg-rose-600 text-white text-xs font-bold transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* 3. Static Section 1: Why Choose IronPulse */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-rose-500 font-extrabold text-xs tracking-widest uppercase">THE IRONPULSE ADVANTAGE</span>
            <h2 className="text-4xl font-black font-outfit">Built for High Performers</h2>
            <p className="text-slate-400 text-sm">Everything you need to exceed your physical limits under one roof.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ y: -8 }}
              className="p-8 rounded-3xl bg-slate-800/60 border border-slate-700/60 space-y-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
                <Trophy className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-outfit">Certified Elite Coaches</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Our trainers hold international accreditations and specialize in strength conditioning, injury rehabilitation, and high-performance nutrition.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              className="p-8 rounded-3xl bg-slate-800/60 border border-slate-700/60 space-y-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-outfit">Personalized Schedules</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Flexible early morning and evening session slots tailored to seamlessly fit your busy lifestyle without compromising training intensity.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              className="p-8 rounded-3xl bg-slate-800/60 border border-slate-700/60 space-y-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-outfit">Supportive Community</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Engage in our community forums, share workout tips, ask questions directly to coaches, and stay motivated with like-minded members.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Dynamic Section 2: Latest Forum Posts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-rose-500 font-extrabold text-xs tracking-widest uppercase">EXPERT KNOWLEDGE & TIPS</span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-outfit mt-1">
              Latest Community Insights
            </h2>
          </div>
          <Link
            to="/forum"
            className="inline-flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold hover:gap-3 transition-all"
          >
            <span>Explore Forum</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loadingPosts ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-80 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestPosts.map((post) => (
              <div
                key={post._id}
                className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-semibold text-rose-500">{post.authorName} ({post.authorRole})</span>
                      <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white font-outfit line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 text-xs line-clamp-3 leading-relaxed">
                      {post.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Link
                    to={`/forum/${post._id}`}
                    className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-600 dark:hover:bg-rose-600 hover:text-white text-slate-700 dark:text-slate-200 text-xs font-bold transition flex items-center justify-center gap-2"
                  >
                    <span>Read Full Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 5. Static Section 2: Interactive BMI Calculator Widget */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-850 to-rose-950 p-8 sm:p-12 text-white shadow-2xl border border-slate-800 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <Calculator className="w-6 h-6" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-black font-outfit">
              Check Your Body Mass Index (BMI)
            </h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              Use our quick interactive health metric tool to check your current BMI baseline and determine which fitness programs align best with your goals.
            </p>

            {bmiResult && (
              <div className="p-6 rounded-2xl bg-slate-800/80 border border-rose-500/30 space-y-2 animate-fade-in">
                <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">YOUR CALCULATED BMI</div>
                <div className="text-4xl font-black text-rose-400 font-outfit">{bmiResult.bmi}</div>
                <div className="text-sm font-semibold text-slate-200">Category: <span className="text-amber-400">{bmiResult.category}</span></div>
              </div>
            )}
          </div>

          <form onSubmit={calculateBmi} className="space-y-6 bg-slate-800/50 p-6 sm:p-8 rounded-2xl border border-slate-700/60">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">Weight (kg): {weight}</label>
              <input
                type="range"
                min="40"
                max="160"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full accent-rose-500 cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">Height (cm): {height}</label>
              <input
                type="range"
                min="130"
                max="220"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full accent-rose-500 cursor-pointer"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-lg shadow-rose-600/30 transition"
            >
              Calculate BMI Now
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
