import React, { useState } from 'react';
import { ActiveTab } from './types';
import { Header } from './components/Header';
import { TrendingMoviesDemo } from './components/TrendingMoviesDemo';
import { MyOrdersDemo } from './components/MyOrdersDemo';
import { FlipkartProductDemo } from './components/FlipkartProductDemo';
import { LatestAlbumsDemo } from './components/LatestAlbumsDemo';
import { SsrVsSsgDiagram } from './components/SsrVsSsgDiagram';
import { TradeoffsSummary } from './components/TradeoffsSummary';
import { FullCodeExplorer } from './components/FullCodeExplorer';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('movies');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white flex flex-col">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'movies' && <TrendingMoviesDemo />}
            {activeTab === 'orders' && <MyOrdersDemo />}
            {activeTab === 'products' && <FlipkartProductDemo />}
            {activeTab === 'albums' && <LatestAlbumsDemo />}
            {activeTab === 'diagram' && <SsrVsSsgDiagram />}
            {activeTab === 'tradeoffs' && <TradeoffsSummary />}
            {activeTab === 'code' && <FullCodeExplorer />}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 py-6 mt-12 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-slate-200 font-bold">Next.js Data Fetching Assignment Suite</span>
            <span className="mx-2">•</span>
            <span>Covering Tasks 1–6 (SSG, SSR, Dynamic SSG, GraphQL, Diagrams & Summary)</span>
          </div>
          <div className="font-mono text-slate-500">
            AI Studio Build Runtime
          </div>
        </div>
      </footer>
    </div>
  );
}
