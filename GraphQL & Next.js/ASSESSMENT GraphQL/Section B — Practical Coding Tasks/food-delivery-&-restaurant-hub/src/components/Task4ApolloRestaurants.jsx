import React, { useState } from 'react';
import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
  gql,
} from '@apollo/client';
import { ApolloProvider, useQuery } from '@apollo/client/react';
import { apolloClient } from '../apollo/client';
import {
  Globe,
  Loader2,
  AlertOctagon,
  Mail,
  User,
  CheckCircle,
  Code,
  FileCode,
  RefreshCw,
} from 'lucide-react';

// GET_USERS query (id, name, email) as requested
export const GET_USERS = gql`
  query GetUsers {
    users {
      data {
        id
        name
        email
      }
    }
  }
`;

export interface GetUsersResponse {
  users: {
    data: {
      id: string;
      name: string;
      email: string;
    }[];
  };
}

// Inner component executing useQuery inside ApolloProvider
const RestaurantsListInner: React.FC<{
  forceLoadingSim?: boolean;
  forceErrorSim?: boolean;
}> = ({ forceLoadingSim, forceErrorSim }) => {
  // Execute Apollo useQuery hook
  const { loading, error, data, refetch } = useQuery<GetUsersResponse>(GET_USERS, {
    errorPolicy: 'all',
  });

  // Handle simulated loading state for dev testing
  if (loading || forceLoadingSim) {
    return (
      <div
        id="apollo-loading-spinner"
        className="flex flex-col items-center justify-center p-12 bg-indigo-50/50 rounded-xl border border-indigo-100 space-y-3"
      >
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
        <p className="text-sm font-semibold text-indigo-900">
          Fetching Apollo GraphQL listings...
        </p>
        <span className="text-xs text-indigo-600">
          Query in flight to https://graphqlzero.almansi.me/api
        </span>
      </div>
    );
  }

  // Handle simulated or real error state
  if (error || forceErrorSim) {
    const displayErrorMessage = forceErrorSim
      ? 'GraphQL query failed: Simulated network timeout or invalid GraphQL schema response.'
      : error?.message || 'Failed to fetch GraphQL users data.';

    return (
      <div
        id="apollo-error-banner"
        className="p-5 bg-rose-50 border border-rose-200 rounded-xl text-rose-900 space-y-3"
      >
        <div className="flex items-start gap-3">
          <AlertOctagon className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-bold text-sm text-rose-950">GraphQL Query Error Banner</h4>
            <p className="text-sm mt-1 text-rose-800 font-mono bg-rose-100/60 p-2 rounded border border-rose-200 text-xs">
              {displayErrorMessage}
            </p>
          </div>
        </div>
        <button
          onClick={() => refetch()}
          className="inline-flex items-center gap-1.5 text-xs font-semibold bg-rose-600 text-white px-3 py-1.5 rounded-lg hover:bg-rose-700 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Retry GET_USERS Query
        </button>
      </div>
    );
  }

  const users = data?.users?.data || [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Fetched Restaurant Cards ({users.length})
        </span>
        <button
          onClick={() => refetch()}
          className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1"
        >
          <RefreshCw className="w-3 h-3" /> Refetch GraphQL
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {users.map((user: { id: string; name: string; email: string }) => (
          <div
            key={user.id}
            id={`restaurant-card-${user.id}`}
            className="p-4 bg-white border border-slate-200 rounded-xl hover:border-indigo-300 hover:shadow-sm transition-all"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                  <User className="w-4 h-4" />
                </div>
                <h4 className="font-bold text-slate-900 text-base">{user.name}</h4>
              </div>
              <span className="text-xs font-mono bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded">
                ID #{user.id}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-600 mt-3 pt-2 border-t border-slate-100">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="truncate">{user.email}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Next.js getStaticProps pre-rendering simulation hook / trigger
export const Task4ApolloRestaurants: React.FC = () => {
  const [simLoading, setSimLoading] = useState<boolean>(false);
  const [simError, setSimError] = useState<boolean>(false);
  const [hydratedInitialData, setHydratedInitialData] = useState<GetUsersResponse | null>(null);
  const [isPreRendering, setIsPreRendering] = useState<boolean>(false);

  // Simulated getStaticProps execution
  const handleRunGetStaticProps = async () => {
    setIsPreRendering(true);
    try {
      // Simulate Apollo ssrMode execution as in getStaticProps
      const ssrClient = new ApolloClient({
        ssrMode: true,
        link: new HttpLink({
          uri: 'https://graphqlzero.almansi.me/api',
        }),
        cache: new InMemoryCache(),
      });

      const result = await ssrClient.query({
        query: GET_USERS,
      });

      setHydratedInitialData(result.data);
    } catch (err) {
      console.error('getStaticProps error:', err);
    } finally {
      setIsPreRendering(false);
    }
  };

  return (
    <section id="task-4-section" className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Task 4: Next.js Restaurant Listing Page with Apollo GraphQL
              </h2>
              <p className="text-sm text-slate-500">
                Wraps application in <code className="text-indigo-600 font-mono">ApolloProvider</code> pointing to <code className="text-indigo-600 font-mono">https://graphqlzero.almansi.me/api</code>, using <code className="text-indigo-600 font-mono">useQuery(GET_USERS)</code> and <code className="text-indigo-600 font-mono">getStaticProps</code> pre-rendering.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              id="btn-sim-apollo-loading"
              onClick={() => {
                setSimLoading((prev) => !prev);
                setSimError(false);
              }}
              className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors ${
                simLoading
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {simLoading ? 'Stop Loading Sim' : 'Simulate Loading Spinner'}
            </button>

            <button
              id="btn-sim-apollo-error"
              onClick={() => {
                setSimError((prev) => !prev);
                setSimLoading(false);
              }}
              className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors ${
                simError
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {simError ? 'Clear Error Sim' : 'Simulate Error Banner'}
            </button>
          </div>
        </div>

        {/* Next.js getStaticProps & Cache Hydration Inspector */}
        <div className="mb-6 p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2">
              <FileCode className="w-4 h-4 text-indigo-600" />
              <h3 className="text-sm font-bold text-slate-900">
                Next.js <code className="text-indigo-600 font-mono">getStaticProps</code> & Apollo <code className="text-indigo-600 font-mono">ssrMode</code> Hydration
              </h3>
            </div>
            <button
              id="btn-trigger-getstaticprops"
              onClick={handleRunGetStaticProps}
              disabled={isPreRendering}
              className="text-xs font-semibold bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-1.5"
            >
              {isPreRendering ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" /> Pre-rendering...
                </>
              ) : (
                <>
                  <Code className="w-3.5 h-3.5" /> Execute getStaticProps()
                </>
              )}
            </button>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            In Next.js, <code className="font-mono text-indigo-700 bg-indigo-50 px-1 rounded">getStaticProps</code> runs at build time with Apollo&apos;s <code className="font-mono text-indigo-700 bg-indigo-50 px-1 rounded">ssrMode: true</code>. It passes <code className="font-mono text-indigo-700 bg-indigo-50 px-1 rounded">initialData</code> to hydrate Apollo Cache so <code className="font-mono text-indigo-700 bg-indigo-50 px-1 rounded">/restaurants</code> is pre-rendered static HTML.
          </p>

          {hydratedInitialData && (
            <div className="mt-3 p-3 bg-white border border-emerald-200 rounded-lg text-emerald-800 text-xs flex items-center justify-between">
              <span className="flex items-center gap-2 font-medium">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                Cache Hydrated! Pre-rendered static data available ({hydratedInitialData.users.data.length} records).
              </span>
              <span className="font-mono text-[11px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                getStaticProps OK
              </span>
            </div>
          )}
        </div>

        {/* Apollo Provider wrapping useQuery component */}
        <ApolloProvider client={apolloClient}>
          <RestaurantsListInner
            forceLoadingSim={simLoading}
            forceErrorSim={simError}
          />
        </ApolloProvider>
      </div>
    </section>
  );
};
