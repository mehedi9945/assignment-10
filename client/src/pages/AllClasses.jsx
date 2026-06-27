import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Search, Filter, Flame, ChevronLeft, ChevronRight, Dumbbell } from 'lucide-react';
import Loading from './Loading';

const categories = ['All', 'HIIT', 'Yoga', 'Strength', 'Cardio', 'Pilates'];

const AllClasses = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchClasses = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/classes', {
        params: {
          page,
          limit: 6,
          search,
          category: selectedCategory === 'All' ? '' : selectedCategory
        }
      });
      setClasses(res.data.classes);
      setTotalPages(res.data.totalPages);
    } catch (error) {
      console.error('Error fetching classes:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, [page, selectedCategory]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchClasses();
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-rose-500 font-extrabold text-xs tracking-widest uppercase">DISCOVER & ELEVATE</span>
        <h1 className="text-4xl font-black text-slate-900 dark:text-white font-outfit">
          Explore All Fitness Classes
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm">
          Find your next breakthrough routine led by master trainers across HIIT, Strength, Yoga, and Core disciplines.
        </p>
      </div>

      {/* Search and Category Filter Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-3xl glassmorphism border border-slate-200 dark:border-slate-800 shadow-xl">
        {/* Search Bar ($regex) */}
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Search classes by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 shadow-inner"
          />
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          <button type="submit" className="hidden">Search</button>
        </form>

        {/* Category Pills ($in) */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <Filter className="w-4 h-4 text-slate-400 shrink-0 mr-1 hidden sm:block" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Class Grid */}
      {loading ? (
        <Loading />
      ) : classes.length === 0 ? (
        <div className="text-center py-20 space-y-4">
          <Dumbbell className="w-16 h-16 text-slate-400 mx-auto opacity-50" />
          <h3 className="text-xl font-bold text-slate-700 dark:text-slate-300 font-outfit">No Approved Classes Found</h3>
          <p className="text-slate-500 text-sm">Try adjusting your search keywords or category filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((item) => (
            <div
              key={item._id}
              className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg hover:shadow-2xl hover:border-rose-500/50 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-white text-xs font-bold">
                    {item.category}
                  </span>
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-rose-600 text-white text-xs font-bold">
                    ${item.price}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Trainer: <strong className="text-slate-800 dark:text-slate-200">{item.trainerName}</strong></span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">{item.difficulty}</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white font-outfit group-hover:text-rose-600 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between mt-auto">
                <div className="text-xs font-bold text-slate-500">
                  {item.duration} • <span className="text-rose-500">{item.bookingCount || 0} enrolled</span>
                </div>
                <Link
                  to={`/classes/${item._id}`}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-rose-600 text-white text-xs font-bold transition"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Server-Side Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 pt-8">
          <button
            disabled={page === 1}
            onClick={() => setPage(p => Math.max(1, p - 1))}
            className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-sm font-bold text-slate-700 dark:text-slate-300">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default AllClasses;
