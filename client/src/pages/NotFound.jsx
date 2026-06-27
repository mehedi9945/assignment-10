import React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertTriangle, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="relative inline-block">
          <div className="w-28 h-28 mx-auto rounded-3xl bg-rose-500/10 dark:bg-rose-950/40 flex items-center justify-center text-rose-600 border border-rose-500/20 shadow-xl">
            <AlertTriangle className="w-14 h-14" />
          </div>
          <span className="absolute -top-3 -right-3 px-3 py-1 bg-rose-600 text-white text-xs font-black rounded-full shadow-lg">
            404 ERROR
          </span>
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white font-outfit">
            Out of Bounds!
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
            The page or workout routine you are looking for doesn't exist or has been relocated by our training staff.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-rose-600 text-white font-bold hover:bg-rose-700 shadow-lg shadow-rose-600/30 transition flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold hover:bg-slate-300 dark:hover:bg-slate-700 transition flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous Page
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
