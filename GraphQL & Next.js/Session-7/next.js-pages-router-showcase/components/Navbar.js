import Link from 'next/link';
import { useRouter } from 'next/router';
import { Music, ShoppingBag, Home, Compass, Mail, Disc, Sparkles } from 'lucide-react';

export default function Navbar() {
  const router = useRouter();

  const isActive = (path) => router.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <Link href="/home" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-lg text-white tracking-tight group-hover:text-indigo-400 transition-colors">
                NextRouter<span className="text-indigo-400">Hub</span>
              </span>
              <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-medium">
                Pages Router Demo
              </span>
            </div>
          </Link>

          {/* Primary Navigation Links */}
          <nav className="flex items-center space-x-1 sm:space-x-2">
            <Link
              href="/home"
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/home')
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </Link>

            <Link
              href="/explore"
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/explore')
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Explore</span>
            </Link>

            <Link
              href="/contact"
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/contact')
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>Contact</span>
            </Link>

            {/* Quick dropdown / link triggers for Dynamic Routes */}
            <div className="hidden md:flex items-center space-x-1 pl-3 border-l border-slate-800">
              <Link
                href="/playlists/101"
                className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  router.pathname.startsWith('/playlists')
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-emerald-400 hover:bg-slate-800/80'
                }`}
              >
                <Music className="w-3.5 h-3.5" />
                <span>Spotify Playlist (101)</span>
              </Link>

              <Link
                href="/products/FK-PHONE-9090"
                className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  router.pathname.startsWith('/products')
                    ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                    : 'text-slate-400 hover:text-yellow-400 hover:bg-slate-800/80'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Flipkart Product</span>
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
