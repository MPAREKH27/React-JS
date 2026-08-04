import React from 'react';
import { ActiveTab } from '../types';
import { 
  Film, 
  ShoppingBag, 
  Smartphone, 
  Music2, 
  GitCompare, 
  Scale, 
  Code2, 
  Zap, 
  Server,
  Layers
} from 'lucide-react';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    {
      id: 'movies' as ActiveTab,
      label: '1. Trending Movies',
      badge: 'SSG',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      icon: Film
    },
    {
      id: 'orders' as ActiveTab,
      label: '2. Food Orders',
      badge: 'SSR',
      badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
      icon: ShoppingBag
    },
    {
      id: 'products' as ActiveTab,
      label: '3. Flipkart Products',
      badge: 'Dynamic SSG',
      badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
      icon: Smartphone
    },
    {
      id: 'albums' as ActiveTab,
      label: '4. Spotify Albums',
      badge: 'GraphQL SSG',
      badgeColor: 'bg-green-500/10 text-green-400 border-green-500/30',
      icon: Music2
    },
    {
      id: 'diagram' as ActiveTab,
      label: '5. Architecture Diagram',
      badge: 'Visual Flow',
      badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
      icon: GitCompare
    },
    {
      id: 'tradeoffs' as ActiveTab,
      label: '6. Trade-offs & Summary',
      badge: 'Analysis',
      badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30',
      icon: Scale
    },
    {
      id: 'code' as ActiveTab,
      label: 'Full Code Explorer',
      badge: 'Next.js Files',
      badgeColor: 'bg-slate-700/50 text-slate-300 border-slate-600/50',
      icon: Code2
    }
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        {/* Top bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-black shadow-lg shadow-indigo-500/20">
              NJS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-white tracking-tight">
                  Next.js Data Fetching & Rendering Lab
                </h1>
                <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700 font-mono">
                  Pages Router Demo
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Interactive Comparison of SSG (<code className="text-emerald-400 font-mono">getStaticProps</code>) vs SSR (<code className="text-amber-400 font-mono">getServerSideProps</code>)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-slate-300">
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              <span>SSG: Static CDN</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-slate-300">
              <Server className="w-3.5 h-3.5 text-amber-400" />
              <span>SSR: On-Demand</span>
            </div>
          </div>
        </div>

        {/* Tab buttons */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none border-t border-slate-800/80 pt-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded border font-mono ${tab.badgeColor}`}>
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
