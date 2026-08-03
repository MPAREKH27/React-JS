import React, { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import { PlusCircle, Zap, ShieldCheck, Music2, User } from 'lucide-react';
import { ADD_SONG, GET_SONGS } from '../graphql/operations';
import { AddSongData, AddSongVars, GetSongsData } from '../types';

interface AddSongFormProps {
  onLogActivity: (
    type: 'MUTATION_START' | 'OPTIMISTIC_RESPONSE' | 'MUTATION_SUCCESS' | 'MUTATION_ERROR',
    title: string,
    details: string,
    isOptimistic?: boolean
  ) => void;
  enableOptimistic: boolean;
  setEnableOptimistic: (val: boolean) => void;
}

export const AddSongForm: React.FC<AddSongFormProps> = ({
  onLogActivity,
  enableOptimistic,
  setEnableOptimistic,
}) => {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');

  const [addSong, { loading, error }] = useMutation<AddSongData, AddSongVars>(ADD_SONG, {
    update(cache, { data }) {
      if (!data?.addSong) return;
      const newSong = data.addSong;

      const existingData = cache.readQuery<GetSongsData>({ query: GET_SONGS });
      if (existingData) {
        // Prevent adding duplicate if ID matches
        const alreadyExists = existingData.getSongs.some((s) => s.id === newSong.id);
        if (!alreadyExists) {
          const updatedSongs = [newSong, ...existingData.getSongs];
          cache.writeQuery({
            query: GET_SONGS,
            data: {
              getSongs: updatedSongs,
              getSongCount: updatedSongs.length,
            },
          });
        }
      }
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !artist.trim()) return;

    const currentTitle = title.trim();
    const currentArtist = artist.trim();

    const tempId = `temp-${Date.now()}`;

    onLogActivity(
      'MUTATION_START',
      'addSong Mutation Fired',
      `Title: "${currentTitle}", Artist: "${currentArtist}" | Optimistic UI: ${enableOptimistic ? 'ENABLED' : 'DISABLED'}`
    );

    if (enableOptimistic) {
      onLogActivity(
        'OPTIMISTIC_RESPONSE',
        'Optimistic Response Injected',
        `Instantly rendered song "${currentTitle}" with temporary ID (${tempId}) into Apollo Cache`,
        true
      );
    }

    try {
      setTitle('');
      setArtist('');

      const res = await addSong({
        variables: { title: currentTitle, artist: currentArtist },
        optimisticResponse: enableOptimistic
          ? {
              addSong: {
                __typename: 'Song',
                id: tempId,
                title: currentTitle,
                artist: currentArtist,
                createdAt: new Date().toISOString(),
              },
            }
          : undefined,
      });

      if (res.data?.addSong) {
        onLogActivity(
          'MUTATION_SUCCESS',
          'addSong Mutation Confirmed',
          `Server assigned permanent ID: ${res.data.addSong.id} for "${res.data.addSong.title}"`
        );
      }
    } catch (err: any) {
      onLogActivity(
        'MUTATION_ERROR',
        'addSong Mutation Failed',
        err.message || 'Failed to add song'
      );
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 transition-all">
      <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <PlusCircle className="w-5 h-5 text-indigo-600" />
            Add New Track
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Executes <code className="text-indigo-600 bg-indigo-50 px-1 py-0.5 rounded">addSong</code> mutation with input <code className="text-slate-700 font-mono">title</code> and <code className="text-slate-700 font-mono">artist</code>.
          </p>
        </div>

        {/* Optimistic UI Toggle Switch */}
        <button
          type="button"
          onClick={() => setEnableOptimistic(!enableOptimistic)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
            enableOptimistic
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
              : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
          }`}
          title="Toggle optimisticResponse option on useMutation"
        >
          {enableOptimistic ? (
            <>
              <Zap className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
              <span>Optimistic UI: On</span>
            </>
          ) : (
            <>
              <ShieldCheck className="w-3.5 h-3.5 text-slate-500" />
              <span>Optimistic UI: Off</span>
            </>
          )}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="song-title-input" className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
              Song Title <span className="text-indigo-600">*</span>
            </label>
            <div className="relative">
              <Music2 className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                id="song-title-input"
                type="text"
                placeholder="e.g. Stairway to Heaven"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
            </div>
          </div>

          <div>
            <label htmlFor="song-artist-input" className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">
              Artist / Band <span className="text-indigo-600">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                id="song-artist-input"
                type="text"
                placeholder="e.g. Led Zeppelin"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
            </div>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600">
            Error submitting addSong: {error.message}
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-slate-500">
            {enableOptimistic ? (
              <span className="text-emerald-600 font-medium">
                ⚡ New track will appear in UI instantly via <code className="bg-emerald-50 px-1 py-0.5 rounded">optimisticResponse</code>.
              </span>
            ) : (
              <span>
                ⏳ Standard execution: UI updates after server returns GraphQL payload.
              </span>
            )}
          </p>

          <button
            id="add-song-submit-btn"
            type="submit"
            disabled={loading || !title.trim() || !artist.trim()}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold text-sm rounded-xl shadow-xs hover:shadow transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            {loading ? 'Adding Track...' : 'Add Song'}
          </button>
        </div>
      </form>
    </div>
  );
};
