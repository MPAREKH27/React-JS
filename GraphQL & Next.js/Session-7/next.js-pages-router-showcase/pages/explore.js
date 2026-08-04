import Head from 'next/head';
import Link from 'next/link';
import { Compass, Music, ShoppingBag, ArrowRight, Flame } from 'lucide-react';

export default function ExplorePage() {
  return (
    <>
      <Head>
        <title>Explore - Next.js Routing</title>
      </Head>

      <div className="space-y-8 animate-fadeIn">
        {/* Unique Heading */}
        <div className="bg-gradient-to-r from-emerald-900/40 via-teal-900/30 to-slate-900 border border-emerald-500/20 rounded-3xl p-8 shadow-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4">
            <Compass className="w-3.5 h-3.5" /> File Route: /pages/explore.js
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Explore Discovery &amp; Showcase
          </h1>
          <p className="mt-4 text-slate-300 max-w-2xl text-base sm:text-lg">
            Discover dynamic routes across music playlists and e-commerce product catalogs with Next.js dynamic routing capabilities.
          </p>
        </div>

        {/* Discovery Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Spotify Playlists Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-emerald-500/40 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                <Music className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Spotify Playlists (SSG)</h2>
                <p className="text-xs text-slate-400">Dynamic route: /playlists/[playlistId]</p>
              </div>
            </div>
            <p className="text-sm text-slate-300 mb-4">
              Pre-rendered pages built with <code className="text-emerald-400 font-mono">getStaticPaths</code> for IDs 101, 202, and 303.
            </p>
            <div className="space-y-2">
              <Link
                href="/playlists/101"
                className="flex items-center justify-between p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-sm font-medium group transition-colors"
              >
                <span>🎵 Chill Lo-Fi Beats (ID: 101)</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
              </Link>
              <Link
                href="/playlists/202"
                className="flex items-center justify-between p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-sm font-medium group transition-colors"
              >
                <span>🔥 Top Hits 2026 (ID: 202)</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
              </Link>
              <Link
                href="/playlists/303"
                className="flex items-center justify-between p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-sm font-medium group transition-colors"
              >
                <span>🎧 Deep Focus Techno (ID: 303)</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
              </Link>
            </div>
          </div>

          {/* Flipkart Products Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-yellow-500/40 transition-colors">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-yellow-500/10 text-yellow-400">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Flipkart Products</h2>
                <p className="text-xs text-slate-400">Dynamic route: /products/[productId]</p>
              </div>
            </div>
            <p className="text-sm text-slate-300 mb-4">
              Dynamic param router fetching product information with dynamic parameters.
            </p>
            <div className="space-y-2">
              <Link
                href="/products/FK-PHONE-9090"
                className="flex items-center justify-between p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-sm font-medium group transition-colors"
              >
                <span>📱 Flagship Smartphone (FK-PHONE-9090)</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-yellow-400 group-hover:translate-x-1 transition-all" />
              </Link>
              <Link
                href="/products/FK-LAPTOP-7700"
                className="flex items-center justify-between p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-sm font-medium group transition-colors"
              >
                <span>💻 Ultra-Slim Pro Laptop (FK-LAPTOP-7700)</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-yellow-400 group-hover:translate-x-1 transition-all" />
              </Link>
              <Link
                href="/products/FK-AUDIO-3030"
                className="flex items-center justify-between p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-sm font-medium group transition-colors"
              >
                <span>🎧 Noise-Canceling Headphones (FK-AUDIO-3030)</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-yellow-400 group-hover:translate-x-1 transition-all" />
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation bar test */}
        <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Flame className="w-5 h-5 text-indigo-400" />
            <span className="text-sm text-slate-300">Test client-side navigation using Next.js Link:</span>
          </div>
          <div className="flex gap-3">
            <Link href="/home" className="px-4 py-2 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700">
              ← Home
            </Link>
            <Link href="/contact" className="px-4 py-2 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700">
              Contact →
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
