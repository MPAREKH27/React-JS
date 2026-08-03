import React, { useState, useEffect } from 'react';
import {
  Music,
  Play,
  Pause,
  Plus,
  Clock,
  User,
  Disc,
  RotateCcw,
  Sparkles,
  Check,
  ListMusic,
  Trash2,
} from 'lucide-react';
import { SongData, PlaylistData } from '../data/mockData';

export const PlaylistVisualizer: React.FC = () => {
  const [playlists, setPlaylists] = useState<any[]>([]);
  const [songs, setSongs] = useState<SongData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeSong, setActiveSong] = useState<SongData | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);

  // New song form states
  const [newTitle, setNewTitle] = useState<string>('');
  const [newArtist, setNewArtist] = useState<string>('');
  const [newDuration, setNewDuration] = useState<number>(210);
  const [targetPlaylistId, setTargetPlaylistId] = useState<string>('p1');
  const [addingSong, setAddingSong] = useState<boolean>(false);

  // New playlist form states
  const [newPlaylistName, setNewPlaylistName] = useState<string>('');
  const [creatingPlaylist, setCreatingPlaylist] = useState<boolean>(false);

  const fetchDatabase = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/db');
      const data = await res.json();
      setPlaylists(data.playlists || []);
      setSongs(data.songs || []);
      if (data.playlists && data.playlists.length > 0) {
        setTargetPlaylistId(data.playlists[0].id);
      }
    } catch (err) {
      console.error('Error loading DB:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDatabase();
  }, []);

  const handleResetDb = async () => {
    try {
      await fetch('/api/db/reset', { method: 'POST' });
      await fetchDatabase();
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddSongMutation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newArtist.trim() || !targetPlaylistId) return;

    setAddingSong(true);
    const mutation = `
      mutation AddSong($playlistId: ID!, $title: String!, $artist: String!, $duration: Int!) {
        addSongToPlaylist(playlistId: $playlistId, title: $title, artist: $artist, duration: $duration) {
          id
          name
          songs {
            id
            title
            artist
            duration
          }
        }
      }
    `;

    try {
      await fetch('/api/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: mutation,
          variables: {
            playlistId: targetPlaylistId,
            title: newTitle,
            artist: newArtist,
            duration: Number(newDuration),
          },
        }),
      });

      setNewTitle('');
      setNewArtist('');
      await fetchDatabase();
    } catch (err) {
      console.error(err);
    } finally {
      setAddingSong(false);
    }
  };

  const handleCreatePlaylist = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;

    setCreatingPlaylist(true);
    const mutation = `
      mutation CreatePlaylist($name: String!) {
        createPlaylist(name: $name) {
          id
          name
        }
      }
    `;

    try {
      await fetch('/api/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: mutation,
          variables: { name: newPlaylistName },
        }),
      });

      setNewPlaylistName('');
      await fetchDatabase();
    } catch (err) {
      console.error(err);
    } finally {
      setCreatingPlaylist(false);
    }
  };

  // Play audio tones synthesizing melody with Web Audio API
  const playSampleTone = (song: SongData) => {
    if (activeSong?.id === song.id && isPlaying) {
      setIsPlaying(false);
      return;
    }

    setActiveSong(song);
    setIsPlaying(true);

    try {
      let ctx = audioCtx;
      if (!ctx) {
        ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        setAudioCtx(ctx);
      }
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Play 3 pleasant notes
      const notes = [261.63, 329.63, 392.0]; // C4, E4, G4
      notes.forEach((freq, idx) => {
        const osc = ctx!.createOscillator();
        const gain = ctx!.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx!.currentTime + idx * 0.25);
        gain.gain.setValueAtTime(0.15, ctx!.currentTime + idx * 0.25);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx!.currentTime + idx * 0.25 + 0.6);
        osc.connect(gain);
        gain.connect(ctx!.destination);
        osc.start(ctx!.currentTime + idx * 0.25);
        osc.stop(ctx!.currentTime + idx * 0.25 + 0.6);
      });

      setTimeout(() => {
        setIsPlaying(false);
      }, 1500);
    } catch (e) {
      console.error('Audio play error:', e);
    }
  };

  const formatSeconds = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remainingSec = sec % 60;
    return `${mins}:${remainingSec < 10 ? '0' : ''}${remainingSec}`;
  };

  return (
    <div className="space-y-6 py-4">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Music className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">Interactive Music Player & Playlist Manager</h2>
          </div>
          <p className="text-xs text-slate-400">
            Visual interface representing the underlying GraphQL database. Modifications made here send GraphQL mutations!
          </p>
        </div>

        <button
          onClick={handleResetDb}
          className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl border border-slate-700 transition-colors flex items-center gap-2"
        >
          <RotateCcw className="w-3.5 h-3.5 text-amber-400" /> Reset Database
        </button>
      </div>

      {/* Grid of Playlists */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {playlists.map((pl) => {
          const totalDuration = pl.songs.reduce((acc: number, s: any) => acc + (s.duration || 0), 0);
          return (
            <div
              key={pl.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono text-[11px] font-bold rounded-lg">
                    ID: {pl.id}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                    <Clock className="w-3 h-3 text-emerald-400" />
                    {formatSeconds(totalDuration)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <ListMusic className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-base font-extrabold text-white">{pl.name}</h3>
                </div>

                {/* Song list in playlist */}
                <div className="space-y-2 pt-2">
                  {pl.songs.map((song: SongData, idx: number) => (
                    <div
                      key={song.id || idx}
                      className="p-2.5 bg-slate-950 border border-slate-800/80 rounded-xl flex items-center justify-between text-xs hover:border-indigo-500/50 transition-colors group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <button
                          onClick={() => playSampleTone(song)}
                          className="p-1.5 bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white rounded-lg transition-colors flex-shrink-0"
                        >
                          {activeSong?.id === song.id && isPlaying ? (
                            <Pause className="w-3.5 h-3.5" />
                          ) : (
                            <Play className="w-3.5 h-3.5 fill-current" />
                          )}
                        </button>
                        <div className="truncate">
                          <p className="font-semibold text-white truncate">{song.title}</p>
                          <p className="text-[11px] text-slate-400 truncate">{song.artist}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pl-2">
                        <span className="text-[11px] font-mono text-emerald-400 font-semibold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/50">
                          {song.duration}s
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Forms Section: Add Song Mutation & Add Playlist Mutation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        {/* Add Song Form */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <Plus className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white">Add Song via GraphQL Mutation</h3>
          </div>

          <form onSubmit={handleAddSongMutation} className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 font-medium mb-1">Target Playlist</label>
              <select
                value={targetPlaylistId}
                onChange={(e) => setTargetPlaylistId(e.target.value)}
                className="w-full p-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none focus:border-indigo-500"
              >
                {playlists.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.id})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Song Title</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Stairway to Heaven"
                  className="w-full p-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-medium mb-1">Artist Name</label>
                <input
                  type="text"
                  value={newArtist}
                  onChange={(e) => setNewArtist(e.target.value)}
                  placeholder="e.g. Led Zeppelin"
                  className="w-full p-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-400 font-medium mb-1">
                Duration in Seconds (<code className="text-emerald-400">duration: Int!</code>)
              </label>
              <input
                type="number"
                value={newDuration}
                onChange={(e) => setNewDuration(Number(e.target.value))}
                min={1}
                max={3600}
                className="w-full p-2.5 bg-slate-950 text-emerald-300 font-mono text-xs rounded-xl border border-slate-800 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <button
              type="submit"
              disabled={addingSong || !newTitle.trim()}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition-colors shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              {addingSong ? 'Adding Song...' : 'Execute addSongToPlaylist Mutation'}
            </button>
          </form>
        </div>

        {/* Create Playlist Form */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <ListMusic className="w-5 h-5 text-purple-400" />
            <h3 className="text-base font-bold text-white">Create Playlist via GraphQL Mutation</h3>
          </div>

          <form onSubmit={handleCreatePlaylist} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-400 font-medium mb-1">New Playlist Name</label>
              <input
                type="text"
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                placeholder="e.g. Summer Festival 2026"
                className="w-full p-2.5 bg-slate-950 text-white rounded-xl border border-slate-800 focus:outline-none focus:border-purple-500"
              />
            </div>

            <button
              type="submit"
              disabled={creatingPlaylist || !newPlaylistName.trim()}
              className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-semibold rounded-xl transition-colors shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              {creatingPlaylist ? 'Creating...' : 'Execute createPlaylist Mutation'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
