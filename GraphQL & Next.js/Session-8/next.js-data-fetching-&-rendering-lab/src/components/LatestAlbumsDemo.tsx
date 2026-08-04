import React, { useState, useEffect } from 'react';
import { MusicAlbum } from '../types';
import { Music2, Play, Code2, Copy, Check, Terminal, Database, Sparkles } from 'lucide-react';
import { CODE_FILES } from '../data/nextjsCodeFiles';

export const LatestAlbumsDemo: React.FC = () => {
  const [albums, setAlbums] = useState<MusicAlbum[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [showQueryConsole, setShowQueryConsole] = useState(true);
  const [copied, setCopied] = useState(false);
  const [activePlayingId, setActivePlayingId] = useState<string | null>('alb-1');

  const codeFile = CODE_FILES.find((f) => f.filename === 'latest-albums.js');

  const defaultGraphqlQuery = `query GetLatestAlbums {
  latestAlbums {
    id
    name
    artist
    releaseYear
    genre
    tracksCount
    coverArt
  }
}`;

  useEffect(() => {
    fetchAlbumsWithGraphQL();
  }, []);

  const fetchAlbumsWithGraphQL = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: defaultGraphqlQuery })
      });
      const result = await res.json();
      setAlbums(result.data?.latestAlbums || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyCode = () => {
    if (codeFile) {
      navigator.clipboard.writeText(codeFile.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-400 border border-green-500/30 font-mono">
                TASK 4: GRAPHQL IN getStaticProps
              </span>
              <span className="text-xs text-slate-400 font-mono">pages/latest-albums.js</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Spotify Music Albums (GraphQL Query in SSG)
            </h2>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              Inside <code className="text-green-400 font-mono bg-slate-950 px-1.5 py-0.5 rounded">getStaticProps</code>, you can execute a GraphQL HTTP request or Apollo Client query. Data is requested at build time, structured as props, and compiled into static HTML.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowQueryConsole(!showQueryConsole)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-green-950/80 hover:bg-green-900 text-green-300 border border-green-700/50 transition"
            >
              <Terminal className="w-4 h-4 text-green-400" />
              <span>{showQueryConsole ? 'Hide GraphQL Inspector' : 'GraphQL Query Inspector'}</span>
            </button>

            <button
              onClick={() => setShowCode(!showCode)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
            >
              <Code2 className="w-4 h-4 text-green-400" />
              <span>{showCode ? 'Hide Code' : 'View Code'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* GraphQL Query Console (Interactive) */}
      {showQueryConsole && (
        <div className="bg-slate-950 border border-green-500/30 rounded-2xl p-5 shadow-2xl space-y-3 font-mono">
          <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2 text-green-400 font-bold">
              <Database className="w-4 h-4 text-green-400" />
              <span>GraphQL Query Executed in getStaticProps()</span>
            </div>
            <span className="text-slate-500">Endpoint: /api/graphql</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <span className="text-[11px] text-slate-400 block mb-1">Query Body:</span>
              <pre className="bg-slate-900 p-4 rounded-xl text-xs text-green-300 border border-slate-800 overflow-x-auto leading-relaxed">
                <code>{defaultGraphqlQuery}</code>
              </pre>
            </div>

            <div>
              <span className="text-[11px] text-slate-400 block mb-1">JSON Response Payload:</span>
              <pre className="bg-slate-900 p-4 rounded-xl text-[11px] text-slate-300 border border-slate-800 max-h-56 overflow-y-auto leading-relaxed">
                <code>{JSON.stringify({ data: { latestAlbums: albums } }, null, 2)}</code>
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Next.js Code Viewer */}
      {showCode && codeFile && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="bg-slate-950 px-5 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              </div>
              <span className="text-xs font-mono text-slate-300 ml-2">{codeFile.path}</span>
            </div>
            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-xs transition border border-slate-700 font-mono"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy File'}</span>
            </button>
          </div>
          <pre className="p-5 text-xs font-mono text-slate-300 overflow-x-auto bg-slate-950/80 max-h-96 leading-relaxed">
            <code>{codeFile.code}</code>
          </pre>
        </div>
      )}

      {/* Spotify Album Gallery */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Music2 className="w-4 h-4 text-green-400" />
            Spotify Albums Fetched via GraphQL SSG ({albums.length})
          </h3>
          <span className="text-xs text-slate-400 font-mono">Build time pre-rendering</span>
        </div>

        {loading ? (
          <div className="py-16 text-center text-slate-400">Loading GraphQL albums...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {albums.map((album) => {
              const isPlaying = activePlayingId === album.id;
              return (
                <div
                  key={album.id}
                  className={`bg-slate-900 border rounded-2xl p-5 transition-all duration-300 shadow-xl group hover:scale-[1.02] flex flex-col justify-between ${
                    isPlaying ? 'border-green-500 shadow-green-500/10' : 'border-slate-800 hover:border-green-500/40'
                  }`}
                >
                  <div>
                    <div className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-slate-950">
                      <img
                        src={album.coverArt}
                        alt={album.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <button
                        onClick={() => setActivePlayingId(album.id)}
                        className={`absolute bottom-3 right-3 w-12 h-12 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 ${
                          isPlaying
                            ? 'bg-green-500 text-slate-950 scale-100 opacity-100'
                            : 'bg-green-500 text-slate-950 opacity-0 group-hover:opacity-100 group-hover:scale-100 translate-y-2 group-hover:translate-y-0'
                        }`}
                      >
                        <Play className="w-5 h-5 fill-slate-950 translate-x-0.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">
                        {album.genre}
                      </span>
                      {isPlaying && (
                        <span className="text-[10px] text-green-400 font-mono font-bold flex items-center gap-1 animate-pulse">
                          <Sparkles className="w-3 h-3" /> Playing
                        </span>
                      )}
                    </div>

                    <h4 className="text-lg font-bold text-white group-hover:text-green-400 transition">
                      {album.name}
                    </h4>
                    <p className="text-sm text-slate-300 font-medium">{album.artist}</p>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono mt-4 pt-3 border-t border-slate-800">
                    <span>Released: {album.releaseYear}</span>
                    <span>{album.tracksCount} Tracks</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
