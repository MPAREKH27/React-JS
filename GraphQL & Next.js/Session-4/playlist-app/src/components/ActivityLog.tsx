import React from 'react';
import { Activity, Zap, CheckCircle2, AlertCircle, Trash2 } from 'lucide-react';
import { LogEntry } from '../types';

interface ActivityLogProps {
  logs: LogEntry[];
  onClearLogs: () => void;
}

export const ActivityLog: React.FC<ActivityLogProps> = ({ logs, onClearLogs }) => {
  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 shadow-sm flex flex-col h-[380px] overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800 bg-slate-900/90">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-indigo-400" />
          <h3 className="text-sm font-bold text-slate-200">GraphQL & Cache Activity Stream</h3>
        </div>
        <button
          type="button"
          onClick={onClearLogs}
          className="text-xs text-slate-400 hover:text-slate-200 p-1 rounded hover:bg-slate-800 transition-colors cursor-pointer flex items-center gap-1"
          title="Clear activity log"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Clear
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2.5 font-mono text-xs">
        {logs.length === 0 ? (
          <div className="text-center text-slate-500 py-12 font-sans">
            <p className="text-sm">No GraphQL mutations executed yet.</p>
            <p className="text-xs mt-1 text-slate-600">Submit a new track or edit an existing song title to inspect mutation telemetry.</p>
          </div>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              className={`p-3 rounded-xl border transition-all ${
                log.isOptimistic
                  ? 'bg-amber-950/40 border-amber-800/80 text-amber-200'
                  : log.type === 'MUTATION_SUCCESS'
                  ? 'bg-emerald-950/30 border-emerald-800/60 text-emerald-200'
                  : log.type === 'MUTATION_ERROR'
                  ? 'bg-rose-950/40 border-rose-800/80 text-rose-200'
                  : 'bg-slate-800/60 border-slate-700/80 text-slate-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="flex items-center gap-1.5 font-bold">
                  {log.isOptimistic ? (
                    <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ) : log.type === 'MUTATION_SUCCESS' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  ) : log.type === 'MUTATION_ERROR' ? (
                    <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                  ) : (
                    <Activity className="w-3.5 h-3.5 text-indigo-400" />
                  )}
                  {log.title}
                </span>
                <span className="text-[10px] text-slate-400">{log.timestamp}</span>
              </div>
              <p className="text-[11px] opacity-90 leading-relaxed break-words font-sans">
                {log.details}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
