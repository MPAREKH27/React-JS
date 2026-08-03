import React, { useState } from 'react';
import { ApolloProvider } from '@apollo/client/react';
import { apolloClient } from './graphql/apolloClient';
import { Task1BasicRestaurantList } from './components/Task1BasicRestaurantList';
import { Task4RefactoredRestaurantList } from './components/Task4RefactoredRestaurantList';
import { Task2And3FlipkartProductList } from './components/Task2And3FlipkartProductList';
import { Task5NextJsDebugger } from './components/Task5NextJsDebugger';
import { ActiveTab } from './types';
import { Utensils, ShoppingBag, Bug, Layers, Sparkles, Database } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('restaurants');

  return (
    <ApolloProvider client={apolloClient}>
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col justify-between selection:bg-blue-100 selection:text-blue-900">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#2874f0] text-white rounded-xl shadow-xs">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                  <span>GraphQL & Apollo Client Masterclass</span>
                  <span className="text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full">
                    Apollo v3.14
                  </span>
                </h1>
                <p className="text-xs text-slate-500">
                  Interactive solution suite for Tasks 1 through 5
                </p>
              </div>
            </div>

            {/* Navigation Bar */}
            <nav className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-medium self-start md:self-auto overflow-x-auto max-w-full">
              <button
                id="nav-tab-restaurants"
                onClick={() => setActiveTab('restaurants')}
                className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                  activeTab === 'restaurants'
                    ? 'bg-white text-amber-900 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Utensils className="w-4 h-4 text-amber-600" />
                <span>Tasks 1 & 4: Restaurants</span>
              </button>

              <button
                id="nav-tab-flipkart"
                onClick={() => setActiveTab('flipkart')}
                className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                  activeTab === 'flipkart'
                    ? 'bg-white text-blue-900 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShoppingBag className="w-4 h-4 text-[#2874f0]" />
                <span>Tasks 2 & 3: Flipkart Grid</span>
              </button>

              <button
                id="nav-tab-debugger"
                onClick={() => setActiveTab('debugger')}
                className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                  activeTab === 'debugger'
                    ? 'bg-white text-purple-900 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Bug className="w-4 h-4 text-purple-600" />
                <span>Task 5: Next.js Debugger</span>
              </button>
            </nav>
          </div>
        </header>

        {/* Main Content Body */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-1 space-y-8">
          {activeTab === 'restaurants' && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <Task1BasicRestaurantList />
              <Task4RefactoredRestaurantList />
            </div>
          )}

          {activeTab === 'flipkart' && (
            <div className="animate-in fade-in duration-300">
              <Task2And3FlipkartProductList />
            </div>
          )}

          {activeTab === 'debugger' && (
            <div className="animate-in fade-in duration-300">
              <Task5NextJsDebugger />
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-slate-200 py-4 text-xs text-slate-500">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-medium text-slate-700">Apollo Client Active & Connected</span>
              <span className="text-slate-400">|</span>
              <span>GraphQL Endpoint: <code className="font-mono text-slate-700 bg-slate-100 px-1 py-0.5 rounded">/api/graphql</code></span>
            </div>
            <p className="text-slate-400">
              Built with React, Apollo Client, Tailwind CSS & Express
            </p>
          </div>
        </footer>
      </div>
    </ApolloProvider>
  );
}
