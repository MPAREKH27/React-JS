import React, { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { GET_RESTAURANTS_BASIC } from '../graphql/schemaAndQueries';
import { GetRestaurantsData } from '../types';
import { Utensils, Code2, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export const Task1BasicRestaurantList: React.FC = () => {
  const { loading, error, data } = useQuery<GetRestaurantsData>(GET_RESTAURANTS_BASIC);
  const [showCode, setShowCode] = useState(false);

  return (
    <div id="task-1-container" className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-200">
              Task 1
            </span>
            <h2 className="text-xl font-bold text-slate-900">Basic Restaurant List with Apollo useQuery</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Fetches <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono">id</code>, <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono">name</code>, and <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono">cuisine</code> from GraphQL endpoint and displays restaurant names.
          </p>
        </div>

        <button
          id="task1-toggle-code-btn"
          onClick={() => setShowCode(!showCode)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Code2 className="w-3.5 h-3.5" />
          <span>{showCode ? 'Hide Code Solution' : 'View Code Solution'}</span>
        </button>
      </div>

      {/* Code Solution View */}
      {showCode && (
        <div className="bg-slate-950 text-slate-100 p-4 rounded-xl text-xs font-mono overflow-x-auto border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 pb-2 border-b border-slate-800 font-sans">
            <span className="font-semibold text-slate-200">Task 1 Solution Code</span>
            <span>Task1BasicRestaurantList.tsx</span>
          </div>
          <pre className="text-emerald-400">
{`import { useQuery, gql } from '@apollo/client';

const GET_RESTAURANTS = gql\`
  query GetRestaurants {
    restaurants {
      id
      name
      cuisine
    }
  }
\`;

export function BasicRestaurantList() {
  const { loading, error, data } = useQuery(GET_RESTAURANTS);

  if (loading) return <p>Loading restaurants...</p>;
  if (error) return <p>Error loading restaurants: {error.message}</p>;

  return (
    <div>
      <h2>Restaurants List</h2>
      <ul>
        {data.restaurants.map((restaurant) => (
          <li key={restaurant.id}>
            <strong>{restaurant.name}</strong> - {restaurant.cuisine}
          </li>
        ))}
      </ul>
    </div>
  );
}`}
          </pre>
        </div>
      )}

      {/* Query Status & Live Execution */}
      {loading && (
        <div id="task1-loading" className="flex items-center justify-center p-8 bg-amber-50/50 rounded-xl border border-amber-100 text-amber-700 gap-3">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span className="text-sm font-medium">Fetching restaurant list via Apollo useQuery...</span>
        </div>
      )}

      {error && (
        <div id="task1-error" className="p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <div className="text-xs">
            <p className="font-bold">Error loading GraphQL Query</p>
            <p>{error.message}</p>
          </div>
        </div>
      )}

      {!loading && !error && data && (
        <div id="task1-restaurant-names-list" className="space-y-4">
          <div className="flex items-center justify-between bg-slate-50 px-3.5 py-2 rounded-lg text-xs text-slate-600 font-medium">
            <span>Query Returned: {data.restaurants.length} Restaurants</span>
            <span className="flex items-center gap-1 text-emerald-600 font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              useQuery Executed Successfully
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {data.restaurants.map((restaurant) => (
              <div
                key={restaurant.id}
                id={`task1-item-${restaurant.id}`}
                className="p-3.5 bg-slate-50 hover:bg-amber-50/60 border border-slate-200 hover:border-amber-300 rounded-xl transition-all flex items-start gap-3"
              >
                <div className="p-2 bg-amber-100 text-amber-700 rounded-lg shrink-0 mt-0.5">
                  <Utensils className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{restaurant.name}</h4>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium">{restaurant.cuisine}</p>
                  <span className="inline-block mt-2 text-[10px] text-slate-400 font-mono">ID: {restaurant.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
