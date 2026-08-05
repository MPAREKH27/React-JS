import React, { useState } from 'react';
import { Task1FoodCards } from './components/Task1FoodCards';
import { Task2Restaurants } from './components/Task2Restaurants';
import { Task3OrderTracker } from './components/Task3OrderTracker';
import { Task4ApolloRestaurants } from './components/Task4ApolloRestaurants';
import {
  Utensils,
  Store,
  Flame,
  Globe,
  CheckCircle2,
  Layers,
  Code2,
  Sparkles,
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'all' | 'task1' | 'task2' | 'task3' | 'task4'>('all');

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans antialiased pb-16">
      {/* Top Banner Header */}
      <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between py-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-gradient-to-tr from-orange-500 to-amber-400 rounded-xl text-slate-950 font-bold shadow-sm">
                <Utensils className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold tracking-tight text-white">
                    Food Delivery & Restaurant Hub
                  </h1>
                  <span className="text-[11px] font-semibold bg-orange-500/20 text-orange-300 border border-orange-500/30 px-2 py-0.5 rounded-full">
                    ReactJS Assessment
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  Complete Suite: Food Cards, Custom Hooks, Real-Time Firestore, and Apollo GraphQL
                </p>
              </div>
            </div>

            {/* Quick Status Badges */}
            <div className="flex items-center gap-2 text-xs flex-wrap">
              <span className="inline-flex items-center gap-1 bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700">
                <Code2 className="w-3.5 h-3.5 text-orange-400" />
                React 19 + TypeScript
              </span>
              <span className="inline-flex items-center gap-1 bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Tasks 1–4 Ready
              </span>
            </div>
          </div>

          {/* Navigation Bar / Tabs */}
          <nav className="flex space-x-1 border-t border-slate-800 pt-2 overflow-x-auto no-scrollbar">
            <button
              id="tab-all-tasks"
              onClick={() => setActiveTab('all')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-t-lg transition-all border-b-2 whitespace-nowrap ${
                activeTab === 'all'
                  ? 'bg-slate-800 text-orange-400 border-orange-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-800/50'
              }`}
            >
              <Layers className="w-4 h-4" />
              All Tasks Overview
            </button>

            <button
              id="tab-task-1"
              onClick={() => setActiveTab('task1')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-t-lg transition-all border-b-2 whitespace-nowrap ${
                activeTab === 'task1'
                  ? 'bg-slate-800 text-orange-400 border-orange-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-800/50'
              }`}
            >
              <Utensils className="w-4 h-4" />
              Task 1: Food Cards
            </button>

            <button
              id="tab-task-2"
              onClick={() => setActiveTab('task2')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-t-lg transition-all border-b-2 whitespace-nowrap ${
                activeTab === 'task2'
                  ? 'bg-slate-800 text-orange-400 border-orange-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-800/50'
              }`}
            >
              <Store className="w-4 h-4" />
              Task 2: useFetchRestaurants
            </button>

            <button
              id="tab-task-3"
              onClick={() => setActiveTab('task3')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-t-lg transition-all border-b-2 whitespace-nowrap ${
                activeTab === 'task3'
                  ? 'bg-slate-800 text-orange-400 border-orange-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-800/50'
              }`}
            >
              <Flame className="w-4 h-4" />
              Task 3: Firestore Tracker
            </button>

            <button
              id="tab-task-4"
              onClick={() => setActiveTab('task4')}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-t-lg transition-all border-b-2 whitespace-nowrap ${
                activeTab === 'task4'
                  ? 'bg-slate-800 text-orange-400 border-orange-500'
                  : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-800/50'
              }`}
            >
              <Globe className="w-4 h-4" />
              Task 4: /restaurants Apollo
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        {/* Task Summary Quick Bar */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
            <Sparkles className="w-4 h-4 text-amber-500" />
            Assessment Task Verification Checklist
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900 block">Task 1: Food Cards</span>
                <span className="text-slate-500">useState isInCart, props, availability toggle</span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900 block">Task 2: Custom Hook</span>
                <span className="text-slate-500">returns &#123; data, loading, error &#125;</span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900 block">Task 3: Firestore</span>
                <span className="text-slate-500">onSnapshot(), addDoc(), deleteDoc()</span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-slate-900 block">Task 4: Apollo GraphQL</span>
                <span className="text-slate-500">useQuery(GET_USERS) & getStaticProps</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Views */}
        {(activeTab === 'all' || activeTab === 'task1') && <Task1FoodCards />}
        {(activeTab === 'all' || activeTab === 'task2') && <Task2Restaurants />}
        {(activeTab === 'all' || activeTab === 'task3') && <Task3OrderTracker />}
        {(activeTab === 'all' || activeTab === 'task4') && <Task4ApolloRestaurants />}
      </main>
    </div>
  );
}
