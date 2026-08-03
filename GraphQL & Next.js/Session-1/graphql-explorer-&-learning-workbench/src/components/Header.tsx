import React from 'react';
import { TabId } from '../types';
import { Code2, Zap, Layers, Film, Music, CheckCircle2, Copy } from 'lucide-react';

interface HeaderProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  onCopyAllSolutions: () => void;
  copied: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onCopyAllSolutions,
  copied,
}) => {
  const tabs: { id: TabId; label: string; subLabel: string; icon: React.ReactNode }[] = [
    { id: 'all', label: 'All Solutions', subLabel: 'Complete 1-5 Answers', icon: <CheckCircle2 className="w-4 h-4" /> },
    { id: 'q1-poke3', label: 'Q1. 3 Pokémon', subLabel: 'Name & Images', icon: <Code2 className="w-4 h-4" /> },
    { id: 'q2-pikesingle', label: 'Q2. Pikachu Query', subLabel: 'Types & Max HP', icon: <Zap className="w-4 h-4" /> },
    { id: 'q3-rest-vs-graphql', label: 'Q3. GraphQL vs REST', subLabel: 'Zomato & Flipkart', icon: <Layers className="w-4 h-4" /> },
    { id: 'q4-movie', label: 'Q4. Movie Query', subLabel: "'Inception' Schema", icon: <Film className="w-4 h-4" /> },
    { id: 'q5-mutation', label: 'Q5. Spotify Mutation', subLabel: 'Create Playlist', icon: <Music className="w-4 h-4" /> },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 text-slate-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="p-2 bg-indigo-600/20 text-indigo-400 rounded-lg border border-indigo-500/30">
                <Code2 className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  GraphQL Explorer & Solution Suite
                </h1>
                <p className="text-xs text-slate-400 font-medium">
                  Interactive query runner, API comparison engine, and assignment solutions
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onCopyAllSolutions}
              className={`flex items-center gap-2 text-xs font-semibold px-3.5 py-2 rounded-lg transition-all border ${
                copied
                  ? 'bg-emerald-900/40 text-emerald-300 border-emerald-600/50'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white border-indigo-500 shadow-sm'
              }`}
            >
              {copied ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'All Answers Copied!' : 'Copy All 5 Answers'}
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 overflow-x-auto mt-4 pt-2 border-t border-slate-800 scrollbar-thin scrollbar-thumb-slate-700">
          {tabs.map((t) => {
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 font-semibold'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <span className={isActive ? 'text-indigo-400' : 'text-slate-500'}>
                  {t.icon}
                </span>
                <div className="text-left">
                  <div>{t.label}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
