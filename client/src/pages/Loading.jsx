import React from 'react';
import { Dumbbell } from 'lucide-react';

const Loading = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-4">
      <div className="relative flex items-center justify-center">
        <div className="w-20 h-20 rounded-full border-4 border-rose-500/20 border-t-rose-600 animate-spin"></div>
        <Dumbbell className="w-8 h-8 text-rose-600 absolute animate-pulse transform -rotate-45" />
      </div>
      <p className="mt-6 text-base font-bold tracking-wider uppercase text-slate-600 dark:text-slate-300 font-outfit animate-pulse">
        Loading IronPulse Experience...
      </p>
    </div>
  );
};

export default Loading;
