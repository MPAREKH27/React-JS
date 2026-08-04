import React from 'react';
import { Scale, Zap, Server, ShieldCheck, Clock, Check, X, AlertTriangle, HelpCircle } from 'lucide-react';

export const TradeoffsSummary: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 font-mono">
            TASK 6: TRADE-OFFS & SUMMARY ANALYSIS
          </span>
        </div>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          Performance vs Data Freshness Trade-Off Matrix
        </h2>
        <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
          Choosing between Static Site Generation (<code className="text-emerald-400 font-mono">getStaticProps</code>) and Server-Side Rendering (<code className="text-amber-400 font-mono">getServerSideProps</code>) involves balancing speed, server costs, and content freshness requirements.
        </p>
      </div>

      {/* Comparison Matrix Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Scale className="w-4 h-4 text-indigo-400" />
            Core Trade-Off Comparison
          </h3>
          <span className="text-xs text-slate-400 font-mono">Next.js Pages Router</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950/60 border-b border-slate-800 text-slate-400 uppercase tracking-wider font-semibold">
                <th className="p-4">Evaluation Metric</th>
                <th className="p-4 text-emerald-400">SSG (getStaticProps)</th>
                <th className="p-4 text-amber-400">SSR (getServerSideProps)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300">
              <tr className="hover:bg-slate-800/30">
                <td className="p-4 font-bold text-white">Time To First Byte (TTFB)</td>
                <td className="p-4">
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    ⚡ Instant (~10–50ms)
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">Served straight from global CDN edge caches</span>
                </td>
                <td className="p-4">
                  <span className="text-amber-400 font-bold flex items-center gap-1">
                    ⏳ Slower (~200–600ms+)
                  </span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">Must wait for Node server execution & DB queries</span>
                </td>
              </tr>

              <tr className="hover:bg-slate-800/30">
                <td className="p-4 font-bold text-white">Data Freshness & Accuracy</td>
                <td className="p-4">
                  <span className="text-amber-400 font-medium">📅 Stale / Build-Time Static</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">Updated only on rebuild or ISR revalidation</span>
                </td>
                <td className="p-4">
                  <span className="text-emerald-400 font-bold">🟢 100% Real-Time Live Data</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">Fresh query executed on every incoming HTTP request</span>
                </td>
              </tr>

              <tr className="hover:bg-slate-800/30">
                <td className="p-4 font-bold text-white">Server Infrastructure Costs</td>
                <td className="p-4">
                  <span className="text-emerald-400 font-bold">💰 Extremely Cheap</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">Zero server CPU at runtime; plain file hosting</span>
                </td>
                <td className="p-4">
                  <span className="text-amber-400 font-medium">📈 High Server Load</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">Requires scalable Node servers (Cloud Run / AWS)</span>
                </td>
              </tr>

              <tr className="hover:bg-slate-800/30">
                <td className="p-4 font-bold text-white">Traffic Spike Resilience</td>
                <td className="p-4">
                  <span className="text-emerald-400 font-bold">🌟 Infinite Scalability</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">CDN easily absorbs millions of request hits</span>
                </td>
                <td className="p-4">
                  <span className="text-amber-400 font-medium">⚠️ Bottleneck Risks</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">Database connections can saturate under high load</span>
                </td>
              </tr>

              <tr className="hover:bg-slate-800/30">
                <td className="p-4 font-bold text-white">SEO & Search Crawlers</td>
                <td className="p-4">
                  <span className="text-emerald-400 font-bold">✅ Excellent</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">Crawlers receive full static HTML instantly</span>
                </td>
                <td className="p-4">
                  <span className="text-emerald-400 font-bold">✅ Excellent</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">Crawlers receive fully rendered dynamic HTML</span>
                </td>
              </tr>

              <tr className="hover:bg-slate-800/30">
                <td className="p-4 font-bold text-white">User Context (Auth/Cookies)</td>
                <td className="p-4">
                  <span className="text-red-400 font-medium">❌ Cannot Access Cookies</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">Page is identical for all users globally</span>
                </td>
                <td className="p-4">
                  <span className="text-emerald-400 font-bold">✅ Has Full Access to <code className="text-slate-300">req.headers</code></span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">Can inspect session tokens, cookies, & user IP</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Decision Guide / Cheat Sheet */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Zap className="w-5 h-5 text-emerald-400" />
            When to Choose SSG (<code className="text-emerald-400 text-sm">getStaticProps</code>):
          </h3>
          <ul className="space-y-3 text-xs text-slate-300">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>When the content changes infrequently (e.g., Movie lists, Flipkart products, blogs, documentation).</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>When maximum page load speed (TTFB &lt; 50ms) is paramount for SEO and conversion rates.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>When you want to keep server hosting costs as low as possible.</span>
            </li>
          </ul>
        </div>

        <div className="bg-slate-900 border border-amber-500/30 rounded-2xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Server className="w-5 h-5 text-amber-400" />
            When to Choose SSR (<code className="text-amber-400 text-sm">getServerSideProps</code>):
          </h3>
          <ul className="space-y-3 text-xs text-slate-300">
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>When you need up-to-the-second real-time data (e.g., Zomato/Swiggy live food orders, stock trades).</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>When the page content depends directly on request authorization (cookies, JWT, session headers).</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>When pre-building every possible page path at compile time is impossible or impractical.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
