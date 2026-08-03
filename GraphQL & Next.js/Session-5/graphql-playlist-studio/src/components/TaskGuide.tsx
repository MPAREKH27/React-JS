import React from 'react';
import {
  CheckCircle,
  Play,
  FileCode,
  Layers,
  Clock,
  Search,
  Sparkles,
  ArrowRight,
  Database,
  Code,
} from 'lucide-react';
import { PRESET_QUERIES } from '../data/presetQueries';

interface TaskGuideProps {
  onRunQueryInSandbox: (query: string, variables?: string) => void;
  onOpenSchemaEditor: () => void;
  onOpenIntrospection: () => void;
}

export const TaskGuide: React.FC<TaskGuideProps> = ({
  onRunQueryInSandbox,
  onOpenSchemaEditor,
  onOpenIntrospection,
}) => {
  const step3Query = PRESET_QUERIES.find((q) => q.stepNumber === 3)!;
  const step4Query = PRESET_QUERIES.find((q) => q.stepNumber === 4)!;
  const step5Query = PRESET_QUERIES.find((q) => q.stepNumber === 5)!;

  return (
    <div className="space-y-8 py-6">
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 p-6 rounded-2xl border border-indigo-500/20 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> GraphQL Schema & Query Workshop
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight sm:text-3xl">
            Playlist & Song GraphQL API Exercises
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Welcome to the interactive GraphQL workspace! All 5 exercises requested in your prompt have been implemented with live code in <code className="text-purple-300 bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">schema.graphql</code>, resolvers, and sample data. Click any step below to test queries in the Sandbox or inspect the schema!
          </p>
        </div>
      </div>

      {/* Grid of Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Step 1 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between shadow-lg">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-lg border border-emerald-500/30 flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5" /> Step 1
              </span>
              <span className="text-xs text-slate-500 font-mono">schema.graphql</span>
            </div>
            <h3 className="text-base font-bold text-white">Define GraphQL Types</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Defined <code className="text-pink-400">Playlist</code> and <code className="text-pink-400">Song</code> types in <code className="text-amber-300">schema.graphql</code> with fields: ID!, title!, artist!, and duration (Int!).
            </p>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 space-y-1">
              <div><span className="text-purple-400">type</span> <span className="text-amber-300">Song</span> &#123;</div>
              <div className="pl-3 text-slate-400">id: <span className="text-cyan-400">ID!</span></div>
              <div className="pl-3 text-slate-400">title: <span className="text-cyan-400">String!</span></div>
              <div className="pl-3 text-slate-400">artist: <span className="text-cyan-400">String!</span></div>
              <div className="pl-3 text-emerald-400 font-semibold">duration: <span className="text-cyan-400">Int!</span></div>
              <div>&#125;</div>
            </div>
          </div>
          <button
            onClick={onOpenSchemaEditor}
            className="w-full mt-2 py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 border border-slate-700 transition-colors"
          >
            <FileCode className="w-4 h-4 text-amber-400" /> View schema.graphql
          </button>
        </div>

        {/* Step 2 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between shadow-lg">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-lg border border-emerald-500/30 flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5" /> Step 2
              </span>
              <span className="text-xs text-slate-500 font-mono">Query Type</span>
            </div>
            <h3 className="text-base font-bold text-white">Custom Query Definitions</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Added custom query types allowing playlist retrieval by ID, fetching all songs, and resolving nested arrays of songs with title & artist.
            </p>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 space-y-1">
              <div><span className="text-purple-400">type</span> <span className="text-amber-300">Query</span> &#123;</div>
              <div className="pl-3 text-pink-400">playlist(id: ID!): Playlist</div>
              <div className="pl-3 text-pink-400">playlists: [Playlist!]!</div>
              <div className="pl-3 text-pink-400">songs: [Song!]!</div>
              <div>&#125;</div>
            </div>
          </div>
          <button
            onClick={onOpenSchemaEditor}
            className="w-full mt-2 py-2 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 border border-slate-700 transition-colors"
          >
            <Layers className="w-4 h-4 text-purple-400" /> Inspect Query Schema
          </button>
        </div>

        {/* Step 3 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between shadow-lg border-l-4 border-l-purple-500">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-purple-500/20 text-purple-300 text-xs font-bold rounded-lg border border-purple-500/30 flex items-center gap-1.5">
                <Play className="w-3.5 h-3.5 text-purple-400" /> Step 3
              </span>
              <span className="text-xs text-purple-400 font-semibold">Test Required</span>
            </div>
            <h3 className="text-base font-bold text-white">Nested Playlist & Songs Query</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Executes a nested query in Apollo Sandbox fetching playlist <code className="text-purple-300">"p1"</code> name along with song titles and artists.
            </p>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto">
              <pre className="text-purple-300">{step3Query.query.split('\n').slice(0, 7).join('\n') + '\n...'}</pre>
            </div>
          </div>
          <button
            onClick={() => onRunQueryInSandbox(step3Query.query, step3Query.variables)}
            className="w-full mt-2 py-2 px-3 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-2 shadow-md transition-colors"
          >
            <Play className="w-4 h-4 fill-white" /> Run Nested Query in Sandbox
          </button>
        </div>

        {/* Step 4 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between shadow-lg border-l-4 border-l-emerald-500">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold rounded-lg border border-emerald-500/30 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-400" /> Step 4
              </span>
              <span className="text-xs text-emerald-400 font-semibold">Duration Field</span>
            </div>
            <h3 className="text-base font-bold text-white">New <code className="text-emerald-400">duration (Int!)</code> Field</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Updated schema & sample data to include <code className="text-emerald-400 font-mono">duration (Int!)</code>. Runs a query returning all songs with title & duration.
            </p>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto">
              <pre className="text-emerald-300">{step4Query.query}</pre>
            </div>
          </div>
          <button
            onClick={() => onRunQueryInSandbox(step4Query.query, step4Query.variables)}
            className="w-full mt-2 py-2 px-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-2 shadow-md transition-colors"
          >
            <Play className="w-4 h-4 fill-white" /> Test Duration Query
          </button>
        </div>

        {/* Step 5 */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between shadow-lg border-l-4 border-l-cyan-500">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-cyan-500/20 text-cyan-300 text-xs font-bold rounded-lg border border-cyan-500/30 flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5 text-cyan-400" /> Step 5
              </span>
              <span className="text-xs text-cyan-400 font-semibold">Introspection</span>
            </div>
            <h3 className="text-base font-bold text-white">Schema Introspection Explorer</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Uses GraphQL introspection (<code className="text-cyan-300 font-mono">__schema</code>) to list all available types (<code className="text-slate-300">Playlist</code>, <code className="text-slate-300">Song</code>, <code className="text-slate-300">Query</code>) and their fields.
            </p>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] font-mono text-cyan-300 overflow-x-auto">
              <pre>{`query IntrospectSchema {\n  __schema {\n    types {\n      name\n      fields { name type { name } }\n    }\n  }\n}`}</pre>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <button
              onClick={() => onRunQueryInSandbox(step5Query.query, step5Query.variables)}
              className="py-2 px-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1 shadow-md transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-white" /> Query
            </button>
            <button
              onClick={onOpenIntrospection}
              className="py-2 px-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 border border-slate-700 transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" /> Visual Tree
            </button>
          </div>
        </div>

        {/* Database & Music Player summary card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between shadow-lg">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-bold rounded-lg border border-indigo-500/30 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-indigo-400" /> Interactive App
              </span>
              <span className="text-xs text-slate-500">Live Player</span>
            </div>
            <h3 className="text-base font-bold text-white">Live Music Player & DB</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Explore your playlists in a visual music app player, play audio samples, add new songs, and observe live database synchronization.
            </p>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-400 space-y-1">
              <div className="flex justify-between text-indigo-300">
                <span>Playlists in DB:</span> <span>3 Playlists</span>
              </div>
              <div className="flex justify-between text-indigo-300">
                <span>Total Songs:</span> <span>6 Songs</span>
              </div>
              <div className="flex justify-between text-emerald-400">
                <span>Duration Field:</span> <span>Active (Int!)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
