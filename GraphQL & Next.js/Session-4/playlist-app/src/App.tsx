import React, { useState } from 'react';
import { ApolloProvider, useQuery } from '@apollo/client/react';
import { apolloClient } from './graphql/client';
import { GET_SONGS } from './graphql/operations';
import { GetSongsData, LogEntry } from './types';
import { SongCountBadge } from './components/SongCountBadge';
import { AddSongForm } from './components/AddSongForm';
import { SongItem } from './components/SongItem';
import { ActivityLog } from './components/ActivityLog';
import { NetworkConfig } from './components/NetworkConfig';
import {
  ListMusic,
  Search,
  Sparkles,
  Layers,
  AlertCircle,
  Loader2,
  RefreshCw,
} from 'lucide-react';

function PlaylistApp() {
  const { data, loading, error, refetch } = useQuery<GetSongsData>(GET_SONGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [enableOptimistic, setEnableOptimistic] = useState(true);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 'initial-log',
      timestamp: new Date().toLocaleTimeString(),
      type: 'CACHE_UPDATE',
      title: 'Apollo Client Client Initialized',
      details: 'Connected to GraphQL endpoint at /graphql with InMemoryCache normalized policies',
    },
  ]);

  const addLogActivity = (
    type: 'MUTATION_START' | 'OPTIMISTIC_RESPONSE' | 'MUTATION_SUCCESS' | 'MUTATION_ERROR' | 'CACHE_UPDATE',
    title: string,
    details: string,
    isOptimistic?: boolean
  ) => {
    const newLog: LogEntry = {
      id: 'log-' + Date.now() + '-' + Math.random(),
      timestamp: new Date().toLocaleTimeString(),
      type,
      title,
      details,
      isOptimistic,
    };
    setLogs((prev) => [newLog, ...prev.slice(0, 49)]); // Keep last 50 logs
  };

  const songs = data?.getSongs || [];
  const songCount = data?.getSongCount ?? songs.length;

  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased selection:bg-indigo-500 selection:text-white">
      {/* Top Banner & Header */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-30 shadow-3xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-200">
              <ListMusic className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                  GraphQL Playlist
                </h1>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-full border border-indigo-100">
                  <Sparkles className="w-3 h-3 text-indigo-600" />
                  Apollo Client
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Demonstrating <code className="text-slate-700 font-mono">addSong</code>, <code className="text-slate-700 font-mono">updateSong</code>, <code className="text-slate-700 font-mono">deleteSong</code> mutations with Optimistic UI updates
              </p>
            </div>
          </div>

          {/* Requirement 5: Displaying total number of songs in playlist */}
          <div className="flex items-center gap-3">
            <SongCountBadge count={songCount} loading={loading} />
            <button
              type="button"
              onClick={() => refetch()}
              className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-all cursor-pointer"
              title="Refetch GET_SONGS Query"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Requirement 1 & 4: Add Song Form with Optimistic UI */}
        <AddSongForm
          onLogActivity={addLogActivity}
          enableOptimistic={enableOptimistic}
          setEnableOptimistic={setEnableOptimistic}
        />

        {/* Two Column Grid: Song List + GraphQL Activity Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Playlist Songs */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-600" />
                  Playlist Tracks
                </h2>
                <p className="text-xs text-slate-500">
                  Click the Edit icon to trigger <code className="text-slate-700 font-mono">updateSong</code> or Trash icon to trigger <code className="text-slate-700 font-mono">deleteSong</code>.
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative w-full sm:w-56">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter tracks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Error State */}
            {error && (
              <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start gap-3 text-rose-700 text-xs">
                <AlertCircle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Failed to load GraphQL query GET_SONGS</p>
                  <p className="mt-0.5">{error.message}</p>
                </div>
              </div>
            )}

            {/* Loading Skeleton */}
            {loading && songs.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-3">
                <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mx-auto" />
                <p className="text-xs font-medium text-slate-500">
                  Fetching playlist data via GraphQL query...
                </p>
              </div>
            ) : filteredSongs.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200/80 p-8 text-center">
                <ListMusic className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-semibold text-slate-700">No tracks found</p>
                <p className="text-xs text-slate-400 mt-1">
                  {searchQuery ? 'Try clearing your search query.' : 'Use the form above to add your first track!'}
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {filteredSongs.map((song, idx) => (
                  <SongItem
                    key={song.id}
                    song={song}
                    index={idx}
                    onLogActivity={addLogActivity}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Network Controls & Live GraphQL Telemetry */}
          <div className="lg:col-span-5 space-y-6">
            <NetworkConfig onLogActivity={addLogActivity} />
            <ActivityLog logs={logs} onClearLogs={() => setLogs([])} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <PlaylistApp />
    </ApolloProvider>
  );
}
