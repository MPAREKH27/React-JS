/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ApolloProvider, useQuery } from '@apollo/client/react';
import { apolloClient } from './apollo/client';
import { GET_FOOD_CATEGORIES } from './graphql/queries';
import { GetCategoriesData, Category } from './types';
import { FOOD_ITEMS } from './data/foodItems';

import { PageHeader } from './components/PageHeader';
import { CategoryChips } from './components/CategoryChips';
import { FoodGrid } from './components/FoodGrid';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { ApolloSimController } from './components/ApolloSimController';
import { Sparkles, ShoppingBag, Utensils } from 'lucide-react';

function FoodMenuContent() {
  // 1. useState tracking active category chip (Defaults to 'All')
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // 2. Apollo Client's useQuery hook fetching food categories from GraphQL API
  const { loading, error, data, refetch } = useQuery<GetCategoriesData>(GET_FOOD_CATEGORIES);

  // Derive categories list from query response
  const categories: Category[] = data?.categories || [];

  // Calculate filtered items count for badges
  const filteredItemsCount = FOOD_ITEMS.filter((item) => {
    if (selectedCategory === 'All') return true;
    return item.category.toLowerCase() === selectedCategory.toLowerCase();
  }).length;

  return (
    <div className="min-h-screen bg-stone-50/60 text-stone-800 font-sans antialiased selection:bg-amber-500 selection:text-white pb-20">
      {/* Top Banner / Navigation */}
      <nav className="bg-stone-900 text-stone-100 border-b border-stone-800 py-3.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-400 text-stone-950 flex items-center justify-center font-black shadow-md">
              <Utensils className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-white text-base tracking-tight block leading-none">
                Gourmet Bites
              </span>
              <span className="text-[10px] text-amber-400 uppercase tracking-widest font-semibold">
                GraphQL + Apollo Client
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-stone-400 bg-stone-800/80 px-3 py-1.5 rounded-lg border border-stone-700/60 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              useQuery Active
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        {/* Interactive Simulation Sandbox Controller */}
        <ApolloSimController onRefetch={() => refetch()} />

        {/* Page Heading */}
        <PageHeader />

        {/* 3. Handle loading and error states returned by useQuery */}
        {loading && <LoadingSpinner />}

        {error && !loading && (
          <ErrorMessage error={error} onRetry={() => refetch()} />
        )}

        {/* Render Category Filter Chips and Food Items when query succeeds */}
        {!loading && !error && categories.length > 0 && (
          <>
            <CategoryChips
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              totalFilteredCount={filteredItemsCount}
            />

            <FoodGrid
              items={FOOD_ITEMS}
              selectedCategory={selectedCategory}
            />
          </>
        )}

        {/* Fallback if data is empty */}
        {!loading && !error && categories.length === 0 && (
          <div className="text-center py-12 text-stone-500">
            No food categories available from GraphQL query response.
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-stone-200/80 bg-white py-8 px-4 text-center text-xs text-stone-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Gourmet Bites — Powered by Apollo Client <code className="text-amber-700 font-mono font-bold">useQuery</code> & React 19</p>
          <div className="flex items-center gap-4 text-stone-400">
            <span>GraphQL Schema</span>
            <span>•</span>
            <span>Filter Chips Engine</span>
            <span>•</span>
            <span>Real-time State Sync</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ApolloProvider client={apolloClient}>
      <FoodMenuContent />
    </ApolloProvider>
  );
}
