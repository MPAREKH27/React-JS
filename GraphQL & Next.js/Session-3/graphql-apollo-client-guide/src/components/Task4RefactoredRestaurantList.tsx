import React, { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { GET_RESTAURANTS_FULL } from '../graphql/schemaAndQueries';
import { GetRestaurantsData } from '../types';
import { RestaurantCard } from './RestaurantCard';
import { Utensils, Code2, Search, Filter, RefreshCw, AlertCircle, Loader2 } from 'lucide-react';

export const Task4RefactoredRestaurantList: React.FC = () => {
  const { loading, error, data, refetch } = useQuery<GetRestaurantsData>(GET_RESTAURANTS_FULL);
  const [showCode, setShowCode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string>('All');

  const cuisines = ['All', 'American & Gourmet Burgers', 'North Indian & Kebabs', 'Japanese & Ramen', 'Italian & Woodfired Pizza', 'South Indian Authentic', 'Pan-Asian & Chinese'];

  const filteredRestaurants = data?.restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCuisine = selectedCuisine === 'All' || restaurant.cuisine === selectedCuisine;
    return matchesSearch && matchesCuisine;
  }) || [];

  return (
    <div id="task-4-container" className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-200">
              Task 4
            </span>
            <h2 className="text-xl font-bold text-slate-900">Refactored Restaurant List with RestaurantCard</h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Extracted item rendering into a reusable modular <code className="bg-slate-100 text-slate-800 px-1 py-0.5 rounded font-mono">&lt;RestaurantCard /&gt;</code> component and mapped over the data.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="task4-refetch-btn"
            onClick={() => refetch()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refetch</span>
          </button>
          <button
            id="task4-toggle-code-btn"
            onClick={() => setShowCode(!showCode)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors cursor-pointer"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{showCode ? 'Hide Refactored Architecture' : 'View Refactored Code'}</span>
          </button>
        </div>
      </div>

      {/* Code Architecture View */}
      {showCode && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-950 text-slate-100 p-4 rounded-xl text-xs font-mono border border-slate-800 space-y-2">
            <div className="text-amber-400 font-sans font-semibold pb-1 border-b border-slate-800">
              1. Extracted Component: RestaurantCard.tsx
            </div>
            <pre className="text-slate-300 overflow-x-auto">
{`// RestaurantCard.tsx
import React from 'react';
import { Restaurant } from '../types';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  return (
    <div className="restaurant-card">
      <img src={restaurant.image} alt={restaurant.name} />
      <h3>{restaurant.name}</h3>
      <p>{restaurant.cuisine}</p>
      <span>⭐ {restaurant.rating}</span>
    </div>
  );
};`}
            </pre>
          </div>

          <div className="bg-slate-950 text-slate-100 p-4 rounded-xl text-xs font-mono border border-slate-800 space-y-2">
            <div className="text-emerald-400 font-sans font-semibold pb-1 border-b border-slate-800">
              2. Container Component: RestaurantList.tsx
            </div>
            <pre className="text-slate-300 overflow-x-auto">
{`// RestaurantList.tsx
import { useQuery } from '@apollo/client';
import { GET_RESTAURANTS } from '../graphql/schemaAndQueries';
import { RestaurantCard } from './RestaurantCard';

export function RestaurantList() {
  const { loading, error, data } = useQuery(GET_RESTAURANTS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading restaurants!</p>;

  return (
    <div className="grid">
      {data.restaurants.map((restaurant) => (
        <RestaurantCard 
          key={restaurant.id} 
          restaurant={restaurant} 
        />
      ))}
    </div>
  );
}`}
            </pre>
          </div>
        </div>
      )}

      {/* Interactive Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-200">
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="task4-search-input"
            type="text"
            placeholder="Search restaurants or cuisines..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          {cuisines.slice(0, 4).map((cuisine) => (
            <button
              key={cuisine}
              onClick={() => setSelectedCuisine(cuisine)}
              className={`px-2.5 py-1 text-xs rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                selectedCuisine === cuisine
                  ? 'bg-amber-600 text-white font-medium'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cuisine === 'All' ? 'All Cuisines' : cuisine.split('&')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Query Rendering */}
      {loading && (
        <div className="flex items-center justify-center p-12 bg-amber-50/50 rounded-xl border border-amber-100 text-amber-700 gap-3">
          <Loader2 className="w-6 h-6 animate-spin" />
          <span className="text-sm font-medium">Fetching full restaurant details...</span>
        </div>
      )}

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <div className="text-xs">
            <p className="font-bold">Error loading GraphQL Query</p>
            <p>{error.message}</p>
          </div>
        </div>
      )}

      {!loading && !error && data && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Showing {filteredRestaurants.length} of {data.restaurants.length} restaurants</span>
            <span className="font-mono text-[11px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200">
              map() -&gt; &lt;RestaurantCard /&gt;
            </span>
          </div>

          <div id="task4-restaurant-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>

          {filteredRestaurants.length === 0 && (
            <div className="p-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
              <Utensils className="w-8 h-8 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-medium text-slate-600">No restaurants match your search query.</p>
              <button
                onClick={() => { setSearchTerm(''); setSelectedCuisine('All'); }}
                className="mt-2 text-xs font-semibold text-amber-600 hover:underline cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
