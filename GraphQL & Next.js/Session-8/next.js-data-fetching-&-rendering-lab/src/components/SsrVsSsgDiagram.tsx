import React, { useState } from 'react';
import { GitCompare, Zap, Server, Globe, Database, ArrowRight, CheckCircle2, Clock, Layers, Sparkles, AlertCircle } from 'lucide-react';

export const SsrVsSsgDiagram: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'both' | 'ssg' | 'ssr'>('both');

  return (
    <div className="space-y-8">
      {/* Top Title & 2-3 Line Plain English Explanation Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/30 font-mono">
            TASK 5: SSR vs SSG DIAGRAM & EXPLANATION
          </span>
        </div>

        <h2 className="text-2xl font-bold text-white tracking-tight">
          Architectural Comparison Diagram: SSG vs SSR in Next.js
        </h2>

        {/* 2-3 Lines Plain English Summary Box */}
        <div className="bg-gradient-to-r from-purple-500/10 via-indigo-500/10 to-slate-950 border border-purple-500/30 rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300 mb-1">
                Core Difference in 2-3 Lines (Summary):
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed font-sans">
                <strong>SSG (<code className="text-emerald-400 font-mono">getStaticProps</code>)</strong> fetches data once at <strong>build time</strong> to generate static HTML cached on global CDNs for lightning-fast page delivery. In contrast, <strong>SSR (<code className="text-amber-400 font-mono">getServerSideProps</code>)</strong> executes on the server during <strong>every incoming user request</strong> to fetch fresh data and render dynamic HTML on the fly. SSG maximizes speed for invariant content, while SSR ensures real-time accuracy for personalized experiences.
              </p>
            </div>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-2 pt-2">
          <span className="text-xs text-slate-400 font-semibold mr-2">Highlight Flow:</span>
          <button
            onClick={() => setActiveTab('both')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeTab === 'both' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Show Both Side-by-Side
          </button>
          <button
            onClick={() => setActiveTab('ssg')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeTab === 'ssg' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Focus SSG (getStaticProps)
          </button>
          <button
            onClick={() => setActiveTab('ssr')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeTab === 'ssr' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Focus SSR (getServerSideProps)
          </button>
        </div>
      </div>

      {/* Visual Flow Diagrams */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* DIAGRAM 1: SSG FLOW */}
        {(activeTab === 'both' || activeTab === 'ssg') && (
          <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 shadow-2xl space-y-6 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                  ⚡
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">1. SSG (Static Site Generation)</h3>
                  <span className="text-xs text-emerald-400 font-mono">next build → getStaticProps()</span>
                </div>
              </div>
              <span className="text-[10px] uppercase tracking-wider font-bold bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded border border-emerald-500/30">
                Pre-Rendered
              </span>
            </div>

            {/* Architecture Node Flow */}
            <div className="space-y-4">
              {/* Step 1 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-emerald-400 font-mono">
                    1
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">Build Phase (<code className="text-emerald-400">next build</code>)</span>
                    <span className="text-[11px] text-slate-400">Node.js runs <code className="text-slate-300">getStaticProps()</code> once</span>
                  </div>
                </div>
                <Clock className="w-4 h-4 text-emerald-400" />
              </div>

              <div className="flex justify-center text-emerald-500/60 font-bold">↓</div>

              {/* Step 2 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-emerald-400 font-mono">
                    2
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">API / DB Query</span>
                    <span className="text-[11px] text-slate-400">Fetches data & compiles static <code className="text-emerald-400">.html</code> + <code className="text-emerald-400">.json</code></span>
                  </div>
                </div>
                <Database className="w-4 h-4 text-slate-400" />
              </div>

              <div className="flex justify-center text-emerald-500/60 font-bold">↓</div>

              {/* Step 3 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/40 flex items-center justify-between bg-emerald-500/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-xs font-bold text-emerald-400 font-mono">
                    3
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">Deployed to Global CDN Edge</span>
                    <span className="text-[11px] text-slate-400">Static HTML files cached worldwide</span>
                  </div>
                </div>
                <Globe className="w-4 h-4 text-emerald-400" />
              </div>

              <div className="flex justify-center text-emerald-500/60 font-bold">↓</div>

              {/* Step 4 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-emerald-400 font-mono">
                    4
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">User Requests Page</span>
                    <span className="text-[11px] text-slate-400">CDN immediately returns pre-built HTML (TTFB ~10ms)</span>
                  </div>
                </div>
                <Zap className="w-4 h-4 text-amber-400" />
              </div>
            </div>

            {/* Use Case Box */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                Primary Use Cases:
              </span>
              <ul className="text-xs text-slate-300 space-y-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Trending Movies & Cinema Catalogs</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Flipkart E-Commerce Product Listings</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Blogs, Documentation & Marketing Landing Pages</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* DIAGRAM 2: SSR FLOW */}
        {(activeTab === 'both' || activeTab === 'ssr') && (
          <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-6 shadow-2xl space-y-6 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                  ⚙️
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">2. SSR (Server-Side Rendering)</h3>
                  <span className="text-xs text-amber-400 font-mono">per request → getServerSideProps()</span>
                </div>
              </div>
              <span className="text-[10px] uppercase tracking-wider font-bold bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded border border-amber-500/30">
                On-Demand
              </span>
            </div>

            {/* Architecture Node Flow */}
            <div className="space-y-4">
              {/* Step 1 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-amber-400 font-mono">
                    1
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">User Sends HTTP Request</span>
                    <span className="text-[11px] text-slate-400">Visitor navigates to <code className="text-slate-300">/my-orders</code></span>
                  </div>
                </div>
                <Globe className="w-4 h-4 text-slate-400" />
              </div>

              <div className="flex justify-center text-amber-500/60 font-bold">↓</div>

              {/* Step 2 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/40 flex items-center justify-between bg-amber-500/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center text-xs font-bold text-amber-400 font-mono">
                    2
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">Node.js Server Invokes Function</span>
                    <span className="text-[11px] text-slate-400">Executes <code className="text-amber-400">getServerSideProps(context)</code></span>
                  </div>
                </div>
                <Server className="w-4 h-4 text-amber-400" />
              </div>

              <div className="flex justify-center text-amber-500/60 font-bold">↓</div>

              {/* Step 3 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-amber-400 font-mono">
                    3
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">Fresh DB/API Fetch & HTML Generation</span>
                    <span className="text-[11px] text-slate-400">Retrieves real-time data & renders React components</span>
                  </div>
                </div>
                <Database className="w-4 h-4 text-slate-400" />
              </div>

              <div className="flex justify-center text-amber-500/60 font-bold">↓</div>

              {/* Step 4 */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-amber-400 font-mono">
                    4
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">HTML Response Streamed to Client</span>
                    <span className="text-[11px] text-slate-400">Fresh customized page delivered (TTFB ~200-500ms)</span>
                  </div>
                </div>
                <Zap className="w-4 h-4 text-emerald-400" />
              </div>
            </div>

            {/* Use Case Box */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block">
                Primary Use Cases:
              </span>
              <ul className="text-xs text-slate-300 space-y-1">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Swiggy / Zomato Food Order Tracking</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Personalized Banking & User Account Dashboards</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>Real-Time Stock Tickers & Live Sports Feeds</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
