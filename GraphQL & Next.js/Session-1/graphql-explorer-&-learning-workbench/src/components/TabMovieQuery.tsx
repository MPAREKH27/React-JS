import React, { useState } from 'react';
import { MOVIE_DATABASE } from '../data/pokeData';
import { Play, Copy, Check, Film, Star, Clapperboard, Code } from 'lucide-react';
import { motion } from 'motion/react';

export const TabMovieQuery: React.FC = () => {
  const [selectedMovieTitle, setSelectedMovieTitle] = useState<string>('Inception');
  const [copied, setCopied] = useState(false);

  const schemaSnippet = `type Movie {
  title: String
  rating: Float
  poster: String
}

type Query {
  movie(title: String): Movie
}`;

  const queryCode = `query GetMovieInception {
  movie(title: "${selectedMovieTitle}") {
    title
    poster
  }
}`;

  const currentMovie =
    MOVIE_DATABASE[selectedMovieTitle.toLowerCase()] || MOVIE_DATABASE['inception'];

  const handleCopy = () => {
    navigator.clipboard.writeText(queryCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Question Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-sm">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-purple-500/10 text-purple-400 text-xs font-semibold mb-2">
          Question 4 Solution
        </div>
        <h2 className="text-xl font-bold text-white">
          Fetch Movie Title & Poster ('Inception')
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Writing a target selection query based on the provided GraphQL Schema definition.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Schema & Solution Query */}
        <div className="lg:col-span-7 space-y-4">
          {/* Schema Snippet */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-mono text-purple-400 font-semibold flex items-center gap-1.5">
                <Code className="w-3.5 h-3.5" /> Provided GraphQL Schema Snippet
              </span>
            </div>
            <pre className="p-4 text-xs font-mono text-slate-300 bg-slate-950/60 overflow-x-auto">
{schemaSnippet}
            </pre>
          </div>

          {/* Target Query */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
            <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <span className="text-xs font-mono text-emerald-400 font-semibold flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5" /> Solution GraphQL Query
              </span>
              <button
                onClick={handleCopy}
                className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 border border-slate-700 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy Query'}
              </button>
            </div>

            <pre className="p-4 text-sm font-mono text-emerald-400 bg-slate-950 leading-relaxed overflow-x-auto">
{queryCode}
            </pre>

            <div className="p-4 bg-slate-900 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
              <span>Test title parameter:</span>
              <div className="flex gap-2">
                {['Inception', 'Interstellar', 'The Dark Knight'].map((m) => (
                  <button
                    key={m}
                    onClick={() => setSelectedMovieTitle(m)}
                    className={`px-2.5 py-1 rounded text-xs transition-colors ${
                      selectedMovieTitle === m
                        ? 'bg-purple-600 text-white font-semibold'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Resulting JSON & Visual Poster */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col justify-between">
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300">Execution Result & Poster Card</span>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              Query Executed
            </span>
          </div>

          <div className="p-6 flex flex-col items-center">
            <motion.div
              key={currentMovie.title}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-xs bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-xl"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={currentMovie.poster}
                  alt={currentMovie.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent"></div>
                <div className="absolute top-2 right-2 bg-slate-950/80 backdrop-blur-sm px-2.5 py-1 rounded-full text-amber-400 text-xs font-bold flex items-center gap-1 border border-amber-500/30">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {currentMovie.rating}
                </div>
              </div>

              <div className="p-4 text-center">
                <h3 className="text-lg font-bold text-white flex items-center justify-center gap-2">
                  <Clapperboard className="w-4 h-4 text-purple-400" />
                  {currentMovie.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 font-mono">
                  Direct: {currentMovie.director} ({currentMovie.year})
                </p>
              </div>
            </motion.div>
          </div>

          <div className="bg-slate-950 p-4 border-t border-slate-800 text-xs font-mono text-emerald-400 overflow-x-auto">
            <div className="text-[10px] text-slate-500 mb-1 font-sans">Server Response JSON:</div>
            <pre>
{JSON.stringify(
  {
    data: {
      movie: {
        title: currentMovie.title,
        poster: currentMovie.poster,
      },
    },
  },
  null,
  2
)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
