import React, { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import { Clock, RefreshCw, Sliders } from 'lucide-react';
import { SET_SIMULATED_DELAY, RESET_PLAYLIST, GET_SONGS } from '../graphql/operations';
import { GetSongsData, Song } from '../types';

interface ResetPlaylistData {
  resetPlaylist: Song[];
}

interface NetworkConfigProps {
  onLogActivity: (
    type: 'MUTATION_START' | 'OPTIMISTIC_RESPONSE' | 'MUTATION_SUCCESS' | 'MUTATION_ERROR',
    title: string,
    details: string,
    isOptimistic?: boolean
  ) => void;
}

export const NetworkConfig: React.FC<NetworkConfigProps> = ({ onLogActivity }) => {
  const [delay, setDelay] = useState(1200);

  const [setSimulatedDelay] = useMutation(SET_SIMULATED_DELAY);
  const [resetPlaylist, { loading: resetting }] = useMutation<ResetPlaylistData>(
    RESET_PLAYLIST,
    {
      update(cache, { data }) {
        if (data?.resetPlaylist) {
          cache.writeQuery<GetSongsData>({
            query: GET_SONGS,
            data: {
              getSongs: data.resetPlaylist,
              getSongCount: data.resetPlaylist.length,
            },
          });
        }
      },
    }
  );

  const handleDelayChange = async (newDelay: number) => {
    setDelay(newDelay);
    try {
      await setSimulatedDelay({ variables: { delayMs: newDelay } });
      onLogActivity(
        'MUTATION_SUCCESS',
        'Simulated Network Delay Updated',
        `Server delay configured to ${newDelay}ms`
      );
    } catch (err: any) {
      console.error(err);
    }
  };

  const handleReset = async () => {
    onLogActivity('MUTATION_START', 'Resetting Playlist', 'Restoring default initial tracks');
    try {
      await resetPlaylist();
      onLogActivity('MUTATION_SUCCESS', 'Playlist Reset', 'Default songs restored to cache');
    } catch (err: any) {
      onLogActivity('MUTATION_ERROR', 'Reset Failed', err.message);
    }
  };

  return (
    <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-sm border border-slate-800 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-indigo-400" />
          <h3 className="text-sm font-bold tracking-wide">Network & Cache Simulation</h3>
        </div>

        <button
          type="button"
          onClick={handleReset}
          disabled={resetting}
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg border border-slate-700 text-slate-300 transition-all cursor-pointer"
          title="Reset playlist tracks in server memory and Apollo cache"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${resetting ? 'animate-spin' : ''}`} />
          Reset Demo Data
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            Artificial Backend Latency:
          </span>
          <span className="font-mono font-bold text-amber-300 bg-amber-950/60 px-2 py-0.5 rounded border border-amber-800/60">
            {delay} ms
          </span>
        </div>

        <div className="flex items-center gap-2">
          {[0, 500, 1200, 2500].map((ms) => (
            <button
              key={ms}
              type="button"
              onClick={() => handleDelayChange(ms)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                delay === ms
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
              }`}
            >
              {ms === 0 ? '0s (Instant)' : `${ms / 1000}s`}
            </button>
          ))}
        </div>

        <p className="text-[11px] text-slate-400 leading-normal pt-1">
          💡 Set latency to <strong>1.2s or 2.5s</strong> to clearly watch the new song pop up in the playlist <span className="text-amber-300 font-medium">instantaneously</span> while the background HTTP request resolves!
        </p>
      </div>
    </div>
  );
};
