import '../styles/globals.css';
import Navbar from '../components/Navbar';

export default function App({ Component, pageProps }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        <Component {...pageProps} />
      </main>
      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        Next.js Pages Router Showcase &bull; Navigation, SSG &amp; Dynamic Routes
      </footer>
    </div>
  );
}
