import React, { useState } from 'react';
import { MUTATION_EXPLANATIONS } from '../data/pokeData';
import { CreatedPlaylist } from '../types';
import { Play, Copy, Check, Music, Sparkles, Plus, Lock, Globe, ListMusic, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';

export const TabPlaylistMutation: React.FC = () => {
  const [playlistName, setPlaylistName] = useState('Late Night Vibes');
  const [description, setDescription] = useState('Chill lofi & synthwave tracks for coding');
  const [isPublic, setIsPublic] = useState(true);
  const [copied, setCopied] = useState(false);
  const [isMutating, setIsMutating] = useState(false);
  const [hoveredLine, setHoveredLine] = useState<number | null>(null);

  const [playlists, setPlaylists] = useState<CreatedPlaylist[]>([
    {
      id: 'pl_884920',
      name: 'Late Night Vibes',
      description: 'Chill lofi & synthwave tracks for coding',
      isPublic: true,
      tracksCount: 0,
      createdAt: 'Just now',
    },
  ]);

  const rawMutation = `mutation CreateSpotifyPlaylist($userId: ID!, $input: CreatePlaylistInput!) {
  createPlaylist(userId: $userId, input: $input) {
    playlist {
      id
      name
      description
      isPublic
      tracksCount
    }
    userErrors {
      field
      message
    }
  }
}`;

  const rawVariables = `{
  "userId": "usr_77391",
  "input": {
    "name": "${playlistName}",
    "description": "${description}",
    "isPublic": ${isPublic}
  }
}`;

  const handleCopy = () => {
    const fullText = `// GraphQL Mutation Query:\n${rawMutation}\n\n// Query Variables:\n${rawVariables}\n\n// Line-by-Line Breakdown:\n${MUTATION_EXPLANATIONS.map(
      (m) => `Line ${m.lineNum}: ${m.code} -> ${m.explanation}`
    ).join('\n')}`;

    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExecuteMutation = () => {
    setIsMutating(true);
    setTimeout(() => {
      const newPl: CreatedPlaylist = {
        id: `pl_${Math.floor(100000 + Math.random() * 900000)}`,
        name: playlistName || 'Untitled Playlist',
        description: description || 'No description',
        isPublic,
        tracksCount: 0,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setPlaylists((prev) => [newPl, ...prev]);
      setIsMutating(false);
    }, 400);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-2">
          Question 5 Solution
        </div>
        <h2 className="text-xl font-bold text-white">
          Spotify Playlist GraphQL Mutation & Line-by-Line Breakdown
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Creating a new playlist object on a music platform using GraphQL mutations, explicit variable typing, and error handling payload fields.
        </p>
      </div>

      {/* Main Grid: Code & Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Code & Variables */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-mono text-emerald-400 font-semibold flex items-center gap-1.5">
                <Music className="w-4 h-4 text-emerald-400" />
                SpotifyPlaylistMutation.graphql
              </span>
              <button
                onClick={handleCopy}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 border border-slate-700 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy Mutation & Notes'}
              </button>
            </div>

            <div className="p-4 bg-slate-950 font-mono text-xs overflow-x-auto leading-relaxed">
              {MUTATION_EXPLANATIONS.map((item) => (
                <div
                  key={item.lineNum}
                  onMouseEnter={() => setHoveredLine(item.lineNum)}
                  onMouseLeave={() => setHoveredLine(null)}
                  className={`flex items-start gap-3 py-0.5 px-2 rounded transition-colors cursor-pointer ${
                    hoveredLine === item.lineNum
                      ? 'bg-emerald-500/20 text-emerald-200 border-l-2 border-emerald-400'
                      : 'text-emerald-400 hover:bg-slate-900'
                  }`}
                >
                  <span className="text-slate-600 font-mono text-[11px] select-none w-6 text-right shrink-0">
                    {item.lineNum}
                  </span>
                  <span className="whitespace-pre">{item.code}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Variables Form / Sandbox */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              Interactive Mutation Variables
            </h3>

            <div className="space-y-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1 font-medium">Playlist Name</label>
                <input
                  type="text"
                  value={playlistName}
                  onChange={(e) => setPlaylistName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1 font-medium">Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="text-xs text-slate-300 font-medium flex items-center gap-2">
                  {isPublic ? <Globe className="w-3.5 h-3.5 text-emerald-400" /> : <Lock className="w-3.5 h-3.5 text-amber-400" />}
                  Public Playlist
                </label>
                <button
                  type="button"
                  onClick={() => setIsPublic(!isPublic)}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                    isPublic ? 'bg-emerald-600' : 'bg-slate-700'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                      isPublic ? 'translate-x-4' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <button
                onClick={handleExecuteMutation}
                disabled={isMutating}
                className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-lg transition-colors shadow-md flex items-center justify-center gap-2 mt-2"
              >
                {isMutating ? <Sparkles className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
                {isMutating ? 'Mutating Database...' : 'Run Mutation & Add Playlist'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Line-by-Line Explanation Table & Spotify Output */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-200">
                Line-by-Line Explanation (Hover line to inspect)
              </span>
              <span className="text-[10px] font-mono text-slate-400">15 Statements</span>
            </div>

            <div className="divide-y divide-slate-800 max-h-[340px] overflow-y-auto">
              {MUTATION_EXPLANATIONS.map((item) => (
                <div
                  key={item.lineNum}
                  onMouseEnter={() => setHoveredLine(item.lineNum)}
                  onMouseLeave={() => setHoveredLine(null)}
                  className={`p-3 text-xs transition-colors ${
                    hoveredLine === item.lineNum ? 'bg-emerald-950/40 border-l-4 border-emerald-400' : 'hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-slate-500 text-[11px] font-bold">Line {item.lineNum}:</span>
                    <code className="font-mono text-emerald-300 text-[11px] bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                      {item.code.trim()}
                    </code>
                  </div>
                  <p className="text-slate-300 mt-1 pl-6 leading-relaxed text-[11px]">
                    {item.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Spotify Result Cards */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <ListMusic className="w-4 h-4 text-emerald-400" />
              Live Created Spotify Playlists
            </h3>

            <div className="space-y-2.5 max-h-[220px] overflow-y-auto">
              {playlists.map((pl) => (
                <motion.div
                  key={pl.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl flex items-center justify-between hover:border-emerald-500/40 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-600 to-teal-800 rounded-lg flex items-center justify-center text-white shadow-sm shrink-0">
                      <Music className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{pl.name}</h4>
                      <p className="text-[11px] text-slate-400 line-clamp-1">{pl.description}</p>
                      <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-0.5 font-mono">
                        <span>ID: {pl.id}</span>
                        <span>•</span>
                        <span>{pl.tracksCount} tracks</span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${
                      pl.isPublic
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                    }`}
                  >
                    {pl.isPublic ? 'Public' : 'Private'}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
