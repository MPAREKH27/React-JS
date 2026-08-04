import React, { useState, useEffect } from 'react';
import { Movie } from '../types';
import { Film, Zap, Clock, Code2, Copy, Check, Info, RefreshCw } from 'lucide-react';
import { CODE_FILES } from '../data/nextjsCodeFiles';

export const TrendingMoviesDemo: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [buildTimestamp] = useState<string>(() => new Date().toLocaleTimeString());
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const codeFile = CODE_FILES.find((f) => f.filename === 'trending-movies.js');

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/trending-movies');
      const data = await res.json();
      setMovies(data.movies || []);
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
      {/* Top Banner explaining SSG */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-mono">
                TASK 1: SSG (getStaticProps)
              </span>
              <span className="text-xs text-slate-400 font-mono">pages/trending-movies.js</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Trending Movies (Static Site Generation)
            </h2>
            <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
              In Next.js, <code className="text-emerald-400 font-mono bg-slate-950 px-1.5 py-0.5 rounded">getStaticProps</code> runs at <strong className="text-white">build time</strong> on the server. Next.js fetches data from your API, generates plain HTML and JSON files, and uploads them to global CDNs.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowCode(!showCode)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
            >
              <Code2 className="w-4 h-4 text-emerald-400" />
              <span>{showCode ? 'Hide Code' : 'View Next.js Code'}</span>
            </button>
          </div>
        </div>

        {/* SSG Runtime Inspector Card */}
        <div className="mt-6 pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-500 block mb-1">Execution Window:</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              Build Time (Pre-rendered)
            </span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-500 block mb-1">Simulated TTFB:</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              ~12 ms (CDN Cache Hit)
            </span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-500 block mb-1">Pre-render Timestamp:</span>
            <span className="text-slate-200 font-semibold">{buildTimestamp}</span>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-500 block mb-1">Revalidation (ISR):</span>
            <span className="text-slate-300 font-semibold">60 seconds</span>
          </div>
        </div>
      </div>

      {/* Code Viewer Panel (Collapsible) */}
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

      {/* Movie Cards Showcase */}
      {loading ? (
        <div className="flex justify-center items-center py-20 text-slate-400 gap-3">
          <RefreshCw className="w-5 h-5 animate-spin text-emerald-400" />
          <span>Simulating SSG build pre-rendering...</span>
        </div>
      ) : (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Film className="w-4 h-4 text-emerald-400" />
              Pre-Rendered Trending Movies List ({movies.length})
            </h3>
            <span className="text-xs text-slate-400 font-mono">HTML generated statically</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {movies.map((movie) => (
              <div
                key={movie.id}
                className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-emerald-500/40 transition-all duration-300 shadow-xl group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-64 overflow-hidden bg-slate-950">
                    <img
                      src={movie.posterUrl}
                      alt={movie.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-slate-950/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-amber-400 font-bold text-xs border border-amber-500/30 flex items-center gap-1">
                      ★ {movie.rating}
                    </div>
                    <div className="absolute bottom-3 left-3 bg-emerald-500/90 text-slate-950 font-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded shadow">
                      Static HTML
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider">
                        {movie.genre}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">{movie.releaseYear}</span>
                    </div>

                    <h4 className="text-lg font-bold text-white group-hover:text-emerald-400 transition">
                      {movie.title}
                    </h4>

                    <p className="text-slate-400 text-xs line-clamp-3 leading-relaxed">
                      {movie.overview}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button className="w-full py-2.5 bg-slate-800 hover:bg-emerald-600 hover:text-slate-950 text-slate-200 rounded-xl text-xs font-semibold transition flex items-center justify-center gap-2">
                    <Film className="w-3.5 h-3.5" />
                    <span>Watch Movie Overview</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
