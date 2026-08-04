import Head from 'next/head';
import Link from 'next/link';
import { Home as HomeIcon, ArrowRight, Sparkles, LayoutGrid, CheckCircle } from 'lucide-react';

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Home - Next.js Routing</title>
      </Head>

      <div className="space-y-8 animate-fadeIn">
        {/* Unique Heading */}
        <div className="bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-slate-900 border border-indigo-500/20 rounded-3xl p-8 shadow-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-4">
            <HomeIcon className="w-3.5 h-3.5" /> File Route: /pages/home.js
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Welcome to the Home Page
          </h1>
          <p className="mt-4 text-slate-300 max-w-2xl text-base sm:text-lg">
            This is the main landing hub of our Next.js application, demonstrating file-based routing with custom navigation and pre-rendered SSG pages.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-4">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-white mb-2">File-Based Routing</h2>
            <p className="text-sm text-slate-400">
              Every file inside <code className="text-indigo-300 font-mono">/pages</code> automatically becomes an accessible web endpoint.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-4">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-white mb-2">Client Navigation</h2>
            <p className="text-sm text-slate-400">
              Instant zero-reload client-side route transitions powered by Next.js <code className="text-emerald-300 font-mono">&lt;Link&gt;</code>.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-xl bg-yellow-500/10 text-yellow-400 flex items-center justify-center mb-4">
              <CheckCircle className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-white mb-2">Dynamic &amp; SSG</h2>
            <p className="text-sm text-slate-400">
              Support for parameters using <code className="text-yellow-300 font-mono">[param].js</code> with build-time static generation.
            </p>
          </div>
        </div>

        {/* Call to action links */}
        <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-800">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-600/20"
          >
            <span>Go to Explore Page</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 text-slate-200 font-medium hover:bg-slate-700 transition-all border border-slate-700"
          >
            <span>Go to Contact Page</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
