import Link from 'next/link';
import { Home, Compass, Mail, Music, ShoppingBag, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function IndexPage() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-4">
          <CheckCircle2 className="w-3.5 h-3.5" /> Next.js File-Based Routing Active
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Next.js Pages Router Showcase
        </h1>
        <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
          Explore file-based routes, dynamic URL params with <code className="text-indigo-300 font-mono">useRouter</code>, navbar links with <code className="text-indigo-300 font-mono">Link</code>, pre-rendered SSG with <code className="text-indigo-300 font-mono">getStaticPaths</code>, and custom dynamic product pages.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Task 1 & 3: Standard Routes & Navbar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">1 &amp; 3. Core Pages &amp; Navbar</h2>
              <p className="text-xs text-slate-400">File-based routing &amp; Link navigation</p>
            </div>
          </div>
          <p className="text-sm text-slate-300 mb-4">
            Navigate between static pages created in the <code className="text-slate-200 bg-slate-800 px-1.5 py-0.5 rounded text-xs">/pages</code> directory.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/home" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-600 text-white hover:bg-indigo-500 transition-colors">
              <Home className="w-3.5 h-3.5" /> /home <ArrowRight className="w-3 h-3" />
            </Link>
            <Link href="/explore" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors">
              <Compass className="w-3.5 h-3.5" /> /explore <ArrowRight className="w-3 h-3" />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors">
              <Mail className="w-3.5 h-3.5" /> /contact <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* Task 2 & 4: Spotify Playlist Dynamic Routes & SSG */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Music className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">2 &amp; 4. Spotify Playlists (SSG)</h2>
              <p className="text-xs text-slate-400">useRouter + getStaticPaths / getStaticProps</p>
            </div>
          </div>
          <p className="text-sm text-slate-300 mb-4">
            Dynamic route <code className="text-slate-200 bg-slate-800 px-1.5 py-0.5 rounded text-xs">/pages/playlists/[playlistId].js</code> pre-rendering static paths for IDs 101, 202, 303.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/playlists/101" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-600 text-white hover:bg-emerald-500 transition-colors">
              Playlist 101
            </Link>
            <Link href="/playlists/202" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-600 text-white hover:bg-emerald-500 transition-colors">
              Playlist 202
            </Link>
            <Link href="/playlists/303" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-600 text-white hover:bg-emerald-500 transition-colors">
              Playlist 303
            </Link>
          </div>
        </div>

        {/* Task 5: Flipkart Product Details Page */}
        <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2.5 rounded-xl bg-yellow-500/10 text-yellow-400">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">5. Flipkart Product Dynamic Route</h2>
              <p className="text-xs text-slate-400">Dynamic productId param with custom message display</p>
            </div>
          </div>
          <p className="text-sm text-slate-300 mb-4">
            Dynamic route <code className="text-slate-200 bg-slate-800 px-1.5 py-0.5 rounded text-xs">/pages/products/[productId].js</code> simulating a Flipkart product detail page with dynamic fetching and a custom welcome message.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/products/FK-PHONE-9090" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-yellow-600 text-white hover:bg-yellow-500 transition-colors">
              Product: FK-PHONE-9090
            </Link>
            <Link href="/products/FK-LAPTOP-7700" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-yellow-400 hover:bg-slate-700 transition-colors">
              Product: FK-LAPTOP-7700
            </Link>
            <Link href="/products/FK-AUDIO-3030" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-yellow-400 hover:bg-slate-700 transition-colors">
              Product: FK-AUDIO-3030
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
