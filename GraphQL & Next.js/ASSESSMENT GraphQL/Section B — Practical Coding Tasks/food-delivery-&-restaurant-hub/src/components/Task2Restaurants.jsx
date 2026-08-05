import React, { useState } from 'react';
import { useFetchRestaurants } from '../hooks/useFetchRestaurants';
import { Store, Mail, RefreshCw, AlertCircle, Loader2 } from 'lucide-react';

export const Task2Restaurants: React.FC = () => {
  const [shouldSimulateError, setShouldSimulateError] = useState<boolean>(false);
  
  // Consumes custom hook returning { data, loading, error }
  const { data, loading, error } = useFetchRestaurants(shouldSimulateError);

  return (
    <section id="task-2-section" className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Task 2: useFetchRestaurants Custom Hook
              </h2>
              <p className="text-sm text-slate-500">
                Fetches simulated restaurant API from jsonplaceholder.typicode.com/users and exposes data, loading, and error states.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-toggle-error-sim"
              onClick={() => setShouldSimulateError((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border transition-colors ${
                shouldSimulateError
                  ? 'bg-amber-50 border-amber-300 text-amber-800 hover:bg-amber-100'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {shouldSimulateError ? 'Reset Normal Fetch' : 'Simulate API Error'}
            </button>
          </div>
        </div>

        {/* Condition 1: Loading State */}
        {loading && (
          <div className="flex items-center justify-center gap-3 py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <Loader2 className="w-5 h-5 text-blue-600 animate-spin" />
            <p className="text-base font-semibold text-slate-700">
              Fetching restaurants…
            </p>
          </div>
        )}

        {/* Condition 2: Error State */}
        {!loading && error && (
          <div className="p-5 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-sm text-rose-900">Error Loading Restaurants</h3>
              <p className="text-sm mt-1">{error}</p>
              <button
                onClick={() => setShouldSimulateError(false)}
                className="mt-3 text-xs font-semibold underline hover:text-rose-950"
              >
                Try reloading standard endpoint
              </button>
            </div>
          </div>
        )}

        {/* Condition 3: Success Data Available */}
        {!loading && !error && data && data.length > 0 && (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Available Restaurants ({data.length})
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.map((restaurant) => (
                <div
                  key={restaurant.id}
                  className="p-4 bg-slate-50/70 border border-slate-200 rounded-xl hover:bg-white hover:shadow-sm transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-slate-900 text-base">
                      {restaurant.name}
                    </h3>
                    <span className="text-xs bg-slate-200 text-slate-700 font-medium px-2 py-0.5 rounded">
                      ID: #{restaurant.id}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-600 text-sm mt-2">
                    <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="truncate">{restaurant.email}</span>
                  </div>

                  {restaurant.company?.name && (
                    <p className="text-xs text-slate-500 mt-3 pt-2 border-t border-slate-200/60">
                      Operator: <span className="font-medium text-slate-700">{restaurant.company.name}</span>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
