import React from 'react';
import { Music, Disc } from 'lucide-react';

interface SongCountBadgeProps {
  count: number;
  loading: boolean;
}

export const SongCountBadge: React.FC<SongCountBadgeProps> = ({ count, loading }) => {
  return (
    <div className="flex items-center gap-3 bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-xs rounded-xl px-4 py-3 transition-all duration-300">
      <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100">
        <Disc className={`w-5 h-5 ${loading ? 'animate-spin text-indigo-400' : ''}`} />
        <Music className="w-3.5 h-3.5 absolute inset-auto text-indigo-600" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-wider font-semibold text-slate-500">
          Total Playlist Track Count
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-slate-900 tracking-tight transition-all duration-300 font-mono">
            {count}
          </span>
          <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100/60">
            {count === 1 ? '1 track' : `${count} tracks`}
          </span>
        </div>
      </div>
    </div>
  );
};
