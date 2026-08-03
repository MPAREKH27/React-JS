import React, { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { GET_MOVIES } from '../graphql/schemaAndQueries';
import { GetMoviesData } from '../types';
import { Bug, CheckCircle2, AlertOctagon, Code2, Film, Play, RefreshCw, FileCode } from 'lucide-react';

export const Task5NextJsDebugger: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'explanation' | 'sandbox' | 'fullcode'>('explanation');
  const [demoMode, setDemoMode] = useState<'fixed' | 'buggy'>('fixed');

  // Live Query Execution for Sandbox
  const { loading, error, data, refetch } = useQuery<GetMoviesData>(GET_MOVIES);

  return (
    <div id="task-5-container" className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-purple-100 text-purple-800 text-xs font-bold px-2.5 py-0.5 rounded-full border border-purple-200">
              Task 5
            </span>
            <h2 className="text-xl font-bold text-slate-900">Next.js Apollo useQuery Bug Debugger</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Analyzing why a Next.js page using <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono">useQuery</code> remains stuck on 'Loading...' and fixing all underlying defects.
          </p>
        </div>

        {/* View Switchers */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-medium">
          <button
            id="task5-tab-explanation"
            onClick={() => setActiveTab('explanation')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'explanation' ? 'bg-white text-purple-700 font-bold shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Bug className="w-3.5 h-3.5" />
            <span>Bug Analysis</span>
          </button>
          <button
            id="task5-tab-sandbox"
            onClick={() => setActiveTab('sandbox')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'sandbox' ? 'bg-white text-purple-700 font-bold shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            <span>Live Sandbox</span>
          </button>
          <button
            id="task5-tab-fullcode"
            onClick={() => setActiveTab('fullcode')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'fullcode' ? 'bg-white text-purple-700 font-bold shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>Full Clean Code</span>
          </button>
        </div>
      </div>

      {/* Original Buggy Code Box */}
      <div className="bg-rose-950/20 border border-rose-200 rounded-xl p-4 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold text-rose-800">
          <span className="flex items-center gap-1.5">
            <AlertOctagon className="w-4 h-4 text-rose-600" /> Original Code Snippet Provided in Prompt
          </span>
          <span className="font-mono text-[11px] bg-rose-100 px-2 py-0.5 rounded text-rose-700">Next.js Page Component</span>
        </div>
        <pre className="bg-slate-950 text-rose-300 p-3 rounded-lg text-xs font-mono overflow-x-auto border border-rose-950/60">
{`const { loading, error, data } = useQuery(GET_MOVIES);
if (loading) return 'Loading...';
if (error) return 'Error!';
if (!data) return 'No data.';
return (<ul>{data.movies.map(movie => <li>{movie.title}</li>)}</ul>);`}
        </pre>
      </div>

      {/* TAB 1: EXPLANATION & ROOT CAUSES */}
      {activeTab === 'explanation' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Bug 1: Query string missing gql wrapper */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
                <Bug className="w-4 h-4" />
                <span>1. `GET_MOVIES` Missing `gql` Template Tag</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                In Apollo Client, query definitions passed to <code className="font-mono bg-slate-200 px-1 py-0.5 rounded">useQuery</code> must be wrapped with the <code className="font-mono text-purple-700 font-bold">gql\`...\`</code> parser tag. If passed as a plain string, Apollo cannot parse the AST and fails to issue the request, locking <code className="font-mono">loading</code> to <code className="font-mono">true</code> indefinitely or throwing an invalid AST error.
              </p>
            </div>

            {/* Bug 2: Missing key prop */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
                <Bug className="w-4 h-4" />
                <span>2. Missing `key` Prop in List `.map()`</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Inside <code className="font-mono bg-slate-200 px-1 py-0.5 rounded">&lt;li&gt;&#123;movie.title&#125;&lt;/li&gt;</code>, React requires a unique <code className="font-mono text-purple-700 font-bold">key=&#123;movie.id&#125;</code> prop. Missing keys trigger React console warnings and degrade DOM reconciliation performance.
              </p>
            </div>

            {/* Bug 3: Schema Structure & Unsafe Access */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
                <Bug className="w-4 h-4" />
                <span>3. Unsafe Access & Schema Mismatch</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Directly reading <code className="font-mono bg-slate-200 px-1 py-0.5 rounded">data.movies.map</code> throws a fatal <code className="font-mono text-rose-600">TypeError</code> if the GraphQL backend wraps movies under a different root field name (e.g., <code className="font-mono">getMovies</code> or <code className="font-mono">allMovies</code>) or if <code className="font-mono">data.movies</code> is null/undefined.
              </p>
            </div>

            {/* Bug 4: Next.js ApolloProvider Context & SSR Hydration */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-rose-600 font-bold text-sm">
                <Bug className="w-4 h-4" />
                <span>4. Next.js SSR & Missing ApolloProvider</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                In Next.js (App or Pages router), calling <code className="font-mono">useQuery</code> without wrapping your application root in <code className="font-mono text-purple-700 font-bold">&lt;ApolloProvider client=&#123;client&#125;&gt;</code> or setting up proper SSR cache policy results in the hook getting stuck on the server/client hydration phase, leaving <code className="font-mono">loading: true</code> perpetually.
              </p>
            </div>
          </div>

          {/* Quick Summary of Fixes */}
          <div className="bg-purple-50 p-5 rounded-xl border border-purple-200 space-y-3">
            <h3 className="text-sm font-bold text-purple-950 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-600" /> Summary of Corrections Implemented
            </h3>
            <ul className="text-xs text-purple-900 space-y-1.5 list-disc list-inside">
              <li>Wrapped query definition in <code className="font-mono font-bold text-purple-800">gql\`query GetMovies &#123; movies &#123; id title genre year rating &#125; &#125;\`</code>.</li>
              <li>Added <code className="font-mono font-bold text-purple-800">key=&#123;movie.id&#125;</code> to the mapped <code className="font-mono">&lt;li&gt;</code> elements.</li>
              <li>Used safe optional chaining and default fallback: <code className="font-mono font-bold text-purple-800">data?.movies?.map(...) || []</code>.</li>
              <li>Replaced plain string returns with structured React JSX components for clean SSR hydration.</li>
              <li>Provided full Next.js page setup with <code className="font-mono font-bold text-purple-800">ApolloProvider</code>.</li>
            </ul>
          </div>
        </div>
      )}

      {/* TAB 2: LIVE SANDBOX */}
      {activeTab === 'sandbox' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-100 p-3 rounded-xl border border-slate-200">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-bold text-slate-700">Mode Selector:</span>
              <button
                id="sandbox-mode-fixed"
                onClick={() => setDemoMode('fixed')}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer font-medium ${
                  demoMode === 'fixed' ? 'bg-emerald-600 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                Fixed Version (Correct)
              </button>
              <button
                id="sandbox-mode-buggy"
                onClick={() => setDemoMode('buggy')}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer font-medium ${
                  demoMode === 'buggy' ? 'bg-rose-600 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200'
                }`}
              >
                Buggy Version (Original)
              </button>
            </div>

            <button
              id="sandbox-refetch-btn"
              onClick={() => refetch()}
              className="px-3 py-1 bg-white hover:bg-slate-50 text-slate-700 font-medium text-xs rounded-lg border border-slate-200 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Re-trigger Query</span>
            </button>
          </div>

          {/* Render simulation */}
          {demoMode === 'buggy' ? (
            <div className="bg-rose-50 border border-rose-200 p-6 rounded-xl space-y-3 text-xs text-rose-900">
              <div className="flex items-center gap-2 font-bold text-rose-700">
                <AlertOctagon className="w-4 h-4" /> Running Buggy Code Behavior:
              </div>
              <p>1. If query is invalid string: <code className="bg-rose-100 text-rose-800 px-1 py-0.5 rounded">useQuery</code> throws unhandled GraphQL Document AST Error or stays stuck on loading.</p>
              <p>2. If rendered without keys: Console outputs React Warning: <span className="font-mono font-bold">Each child in a list should have a unique "key" prop.</span></p>
              <div className="p-4 bg-white rounded-lg border border-rose-200 font-mono text-slate-800">
                <div className="text-slate-400 text-[10px] mb-2">// Raw String Output Returned:</div>
                {loading ? 'Loading...' : error ? 'Error!' : !data ? 'No data.' : (
                  <ul className="list-disc list-inside space-y-1">
                    {/* Buggy mapping without key prop */}
                    {data.movies.map(movie => (
                      <li>{movie.title}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-emerald-50/50 border border-emerald-200 p-6 rounded-xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Running Fixed Production Component:
                </span>
                <span className="text-xs font-mono text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                  Status: {loading ? 'Loading...' : 'Data Available'}
                </span>
              </div>

              {loading ? (
                <div className="p-4 bg-white rounded-xl border border-emerald-100 flex items-center gap-2 text-xs text-emerald-700">
                  <RefreshCw className="w-4 h-4 animate-spin" /> Fetching movies cleanly...
                </div>
              ) : error ? (
                <div className="p-4 bg-rose-50 rounded-xl border border-rose-200 text-xs text-rose-700">
                  Failed to load movies: {error.message}
                </div>
              ) : (
                <div className="bg-white rounded-xl p-4 border border-slate-200 space-y-3">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Film className="w-4 h-4 text-purple-600" /> Movie Catalog ({data?.movies?.length || 0})
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {data?.movies?.map((movie) => (
                      <div
                        key={movie.id}
                        id={`movie-item-${movie.id}`}
                        className="p-3 bg-slate-50 hover:bg-purple-50/50 rounded-lg border border-slate-200 flex items-center justify-between text-xs"
                      >
                        <div>
                          <p className="font-bold text-slate-900">{movie.title}</p>
                          <p className="text-slate-500">{movie.genre} • {movie.year}</p>
                        </div>
                        <div className="text-right">
                          <span className="bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded text-[11px]">
                            ⭐ {movie.rating}
                          </span>
                          <p className="text-[10px] text-slate-400 mt-0.5">{movie.director}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: FULL CLEAN CODE */}
      {activeTab === 'fullcode' && (
        <div className="bg-slate-950 text-slate-100 p-5 rounded-xl border border-slate-800 font-mono text-xs space-y-4 overflow-x-auto">
          <div className="flex items-center justify-between text-purple-400 font-sans font-semibold pb-2 border-b border-slate-800">
            <span>Next.js Page Solution: movies.tsx</span>
            <span className="text-slate-400">Complete Ready-to-Run Code</span>
          </div>
          <pre className="text-slate-300">
{`import React from 'react';
import { useQuery, gql, ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';

// 1. Properly parsed GraphQL Query with gql tag
const GET_MOVIES = gql\`
  query GetMovies {
    movies {
      id
      title
      genre
      year
      rating
    }
  }
\`;

interface Movie {
  id: string;
  title: string;
  genre: string;
  year: number;
  rating: number;
}

interface GetMoviesData {
  movies: Movie[];
}

// 2. Movies List Component with full error/loading & key handling
export function MovieList() {
  const { loading, error, data } = useQuery<GetMoviesData>(GET_MOVIES);

  // Structured JSX for Loading State
  if (loading) {
    return (
      <div className="loading-container">
        <p>Loading movies...</p>
      </div>
    );
  }

  // Structured Error State Handling
  if (error) {
    return (
      <div className="error-container">
        <p>Error fetching movies: {error.message}</p>
      </div>
    );
  }

  // Safe Data Guard
  if (!data || !data.movies || data.movies.length === 0) {
    return <p>No movies found.</p>;
  }

  // 3. Render List with explicit key={movie.id}
  return (
    <ul className="movies-list">
      {data.movies.map((movie) => (
        <li key={movie.id} className="movie-item">
          <strong>{movie.title}</strong> - {movie.genre} ({movie.year})
        </li>
      ))}
    </ul>
  );
}

// 4. Client Instantiation
const client = new ApolloClient({
  uri: 'https://your-graphql-endpoint.com/graphql',
  cache: new InMemoryCache(),
});

// 5. Next.js Default Export Page wrapped in ApolloProvider
export default function MoviesPage() {
  return (
    <ApolloProvider client={client}>
      <main className="container mx-auto p-6">
        <h1>Movie Library</h1>
        <MovieList />
      </main>
    </ApolloProvider>
  );
}`}
          </pre>
        </div>
      )}
    </div>
  );
};
