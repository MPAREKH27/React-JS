import React, { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import { Edit3, Trash2, Check, X, Music, Loader2, Zap } from 'lucide-react';
import { UPDATE_SONG, DELETE_SONG, GET_SONGS } from '../graphql/operations';
import {
  Song,
  UpdateSongData,
  UpdateSongVars,
  DeleteSongData,
  DeleteSongVars,
  GetSongsData,
} from '../types';

interface SongItemProps {
  song: Song;
  index: number;
  onLogActivity: (
    type: 'MUTATION_START' | 'OPTIMISTIC_RESPONSE' | 'MUTATION_SUCCESS' | 'MUTATION_ERROR',
    title: string,
    details: string,
    isOptimistic?: boolean
  ) => void;
}

export const SongItem: React.FC<SongItemProps> = ({ song, index, onLogActivity }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(song.title);

  const isOptimisticSong = song.id.startsWith('temp-') || song.id.startsWith('optimistic-');

  // Requirement 2: updateSong mutation using useMutation hook
  const [updateSong, { loading: updateLoading }] = useMutation<UpdateSongData, UpdateSongVars>(
    UPDATE_SONG,
    {
      // Optimistic update for title edit ensures immediate UI feedback
      optimisticResponse: (vars) => ({
        updateSong: {
          __typename: 'Song',
          id: vars.id,
          title: vars.title,
          artist: song.artist,
          createdAt: song.createdAt,
        },
      }),
      // Apollo Client normalizes cache by ID + __typename, so updating cache automatically re-renders title everywhere
    }
  );

  // Requirement 3: deleteSong mutation using useMutation hook
  const [deleteSong, { loading: deleteLoading }] = useMutation<DeleteSongData, DeleteSongVars>(
    DELETE_SONG,
    {
      update(cache, { data }) {
        const deletedId = data?.deleteSong;
        if (!deletedId) return;

        // Evict song from cache
        cache.evict({ id: cache.identify({ __typename: 'Song', id: deletedId }) });
        cache.gc();

        // Update getSongs query list & count
        const existingData = cache.readQuery<GetSongsData>({ query: GET_SONGS });
        if (existingData) {
          const updatedSongs = existingData.getSongs.filter((s) => s.id !== deletedId);
          cache.writeQuery({
            query: GET_SONGS,
            data: {
              getSongs: updatedSongs,
              getSongCount: updatedSongs.length,
            },
          });
        }
      },
    }
  );

  const handleSaveTitle = async () => {
    if (!editedTitle.trim() || editedTitle.trim() === song.title) {
      setIsEditing(false);
      setEditedTitle(song.title);
      return;
    }

    const newTitle = editedTitle.trim();
    const oldTitle = song.title;

    onLogActivity(
      'MUTATION_START',
      'updateSong Mutation Fired',
      `ID: "${song.id}" | New Title: "${newTitle}" (Old: "${oldTitle}")`
    );

    setIsEditing(false);

    try {
      const res = await updateSong({
        variables: { id: song.id, title: newTitle },
      });

      if (res.data?.updateSong) {
        onLogActivity(
          'MUTATION_SUCCESS',
          'updateSong Confirmed',
          `Successfully updated song ID ${song.id} title to "${res.data.updateSong.title}"`
        );
      }
    } catch (err: any) {
      onLogActivity(
        'MUTATION_ERROR',
        'updateSong Failed',
        err.message || 'Failed to update song title'
      );
      setEditedTitle(song.title);
    }
  };

  const handleDelete = async () => {
    onLogActivity(
      'MUTATION_START',
      'deleteSong Mutation Fired',
      `Removing song "${song.title}" by ${song.artist} (ID: ${song.id})`
    );

    try {
      const res = await deleteSong({
        variables: { id: song.id },
        // Optimistic eviction support
        optimisticResponse: {
          deleteSong: song.id,
        },
      });

      if (res.data?.deleteSong) {
        onLogActivity(
          'MUTATION_SUCCESS',
          'deleteSong Confirmed',
          `Successfully deleted song ID ${res.data.deleteSong} from backend & cache`
        );
      }
    } catch (err: any) {
      onLogActivity(
        'MUTATION_ERROR',
        'deleteSong Failed',
        err.message || 'Failed to delete song'
      );
    }
  };

  return (
    <div
      className={`group relative flex items-center justify-between p-4 rounded-xl border transition-all ${
        isOptimisticSong
          ? 'bg-amber-50/70 border-amber-200/90 shadow-xs'
          : 'bg-white border-slate-200/80 hover:border-slate-300 shadow-2xs hover:shadow-xs'
      }`}
    >
      <div className="flex items-center gap-3.5 flex-1 min-w-0 pr-4">
        {/* Track Index Badge / Icon */}
        <div
          className={`flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-lg text-xs font-bold font-mono transition-colors ${
            isOptimisticSong
              ? 'bg-amber-100 text-amber-800'
              : 'bg-slate-100 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600'
          }`}
        >
          {updateLoading || deleteLoading ? (
            <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
          ) : (
            `#${index + 1}`
          )}
        </div>

        {/* Song Info & Inline Title Editing */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSaveTitle();
                  if (e.key === 'Escape') {
                    setIsEditing(false);
                    setEditedTitle(song.title);
                  }
                }}
                autoFocus
                className="w-full px-3 py-1 bg-slate-50 border border-indigo-300 rounded-lg text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 font-medium"
              />
              <button
                type="button"
                onClick={handleSaveTitle}
                className="p-1.5 bg-emerald-600 text-white hover:bg-emerald-700 rounded-lg transition-colors cursor-pointer"
                title="Save updated title"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setEditedTitle(song.title);
                }}
                className="p-1.5 bg-slate-200 text-slate-700 hover:bg-slate-300 rounded-lg transition-colors cursor-pointer"
                title="Cancel"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-slate-900 truncate tracking-tight">
                  {song.title}
                </h3>

                {isOptimisticSong && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full border border-amber-200/80 animate-pulse">
                    <Zap className="w-2.5 h-2.5 fill-amber-700" />
                    Optimistic
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 truncate mt-0.5 flex items-center gap-1.5">
                <Music className="w-3 h-3 text-slate-400 inline" />
                <span>{song.artist}</span>
                <span className="text-slate-300">•</span>
                <span className="text-[11px] text-slate-400 font-mono">ID: {song.id}</span>
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1 flex-shrink-0">
        {!isEditing && (
          <button
            id={`edit-song-btn-${song.id}`}
            type="button"
            onClick={() => setIsEditing(true)}
            disabled={updateLoading || deleteLoading}
            className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all cursor-pointer disabled:opacity-40"
            title="Edit song title (updateSong mutation)"
          >
            <Edit3 className="w-4 h-4" />
          </button>
        )}

        {/* Requirement 3: Delete button with deleteSong mutation */}
        <button
          id={`delete-song-btn-${song.id}`}
          type="button"
          onClick={handleDelete}
          disabled={deleteLoading || updateLoading}
          className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all cursor-pointer disabled:opacity-40"
          title="Delete song from playlist (deleteSong mutation)"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
