import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Music, Play, Heart, Share2, Clock, Disc, ArrowLeft, Radio, UserCheck, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

export default function PlaylistDetailPage({ playlist }) {
  const router = useRouter();
  // Using useRouter to access the dynamic route parameter 'playlistId' as required
  const { playlistId } = router.query;
  const [isLiked, setIsLiked] = useState(false);
  const [activeTrack, setActiveTrack] = useState(null);

  if (router.isFallback) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-slate-400 text-sm">Building static playlist page...</p>
        </div>
      </div>
    );
  }

  // Display playlistId from URL or fallback prop
  const currentId = playlistId || playlist?.id;

  return (
    <>
      <Head>
        <title>{playlist ? `${playlist.title} - Spotify Playlist` : `Playlist ${currentId}`}</title>
      </Head>

      <div className="space-y-8 animate-fadeIn max-w-5xl mx-auto">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Explore</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Pre-rendered SSG IDs:</span>
            <Link
              href="/playlists/101"
              className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
                currentId === '101'
                  ? 'bg-emerald-500 text-slate-950 font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              101
            </Link>
            <Link
              href="/playlists/202"
              className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
                currentId === '202'
                  ? 'bg-emerald-500 text-slate-950 font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              202
            </Link>
            <Link
              href="/playlists/303"
              className={`px-2.5 py-1 rounded-md text-xs font-mono transition-colors ${
                currentId === '303'
                  ? 'bg-emerald-500 text-slate-950 font-bold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              303
            </Link>
          </div>
        </div>

        {/* Highlight Banner displaying playlistId parameter */}
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <Music className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-white">
                Dynamic Playlist Parameter (<code className="text-emerald-300">useRouter().query.playlistId</code>):
              </p>
              <p className="text-xs text-emerald-400 font-mono">
                Current URL Route Parameter ID = <span className="font-bold underline text-white">{currentId}</span>
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            <CheckCircle2 className="w-3.5 h-3.5" /> getStaticPaths Verified
          </span>
        </div>

        {/* Playlist Header Card */}
        <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-end shadow-2xl">
          {/* Cover Art */}
          <div className="relative group shrink-0">
            <img
              src={playlist.cover}
              alt={playlist.title}
              className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl object-cover shadow-2xl shadow-emerald-950/50 border border-slate-700"
            />
            <div className="absolute inset-0 bg-slate-950/40 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button
                onClick={() => setActiveTrack(playlist.tracks[0])}
                className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center text-slate-950 shadow-xl hover:scale-105 transition-transform"
              >
                <Play className="w-7 h-7 fill-slate-950 ml-1" />
              </button>
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 text-center md:text-left space-y-3">
            <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-400">
              Public Playlist &bull; Spotify View
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              {playlist.title}
            </h1>
            <p className="text-sm text-slate-300 line-clamp-2">{playlist.description}</p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-slate-400 pt-2">
              <span className="flex items-center gap-1.5 font-medium text-slate-200">
                <UserCheck className="w-4 h-4 text-emerald-400" />
                {playlist.curator}
              </span>
              <span>&bull;</span>
              <span>{playlist.followers} Followers</span>
              <span>&bull;</span>
              <span>{playlist.tracks.length} Songs</span>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-center md:justify-start gap-3 pt-4">
              <button
                onClick={() => setActiveTrack(playlist.tracks[0])}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 hover:scale-105"
              >
                <Play className="w-5 h-5 fill-slate-950" />
                <span>Play All</span>
              </button>

              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`p-3 rounded-full border transition-all ${
                  isLiked
                    ? 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                }`}
                title={isLiked ? 'Saved' : 'Save Playlist'}
              >
                <Heart className={`w-5 h-5 ${isLiked ? 'fill-rose-500' : ''}`} />
              </button>

              <button
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href);
                  alert(`Copied link for Playlist ID ${currentId}`);
                }}
                className="p-3 rounded-full bg-slate-800 text-slate-300 border border-slate-700 hover:text-white transition-colors"
                title="Share Playlist"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Tracklist Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider px-6">
            <div className="flex items-center gap-4">
              <span className="w-6 text-center">#</span>
              <span>Title</span>
            </div>
            <div className="flex items-center gap-8">
              <span className="hidden sm:inline">Plays</span>
              <Clock className="w-4 h-4" />
            </div>
          </div>

          <div className="divide-y divide-slate-800/60">
            {playlist.tracks.map((track, idx) => (
              <div
                key={track.id}
                onClick={() => setActiveTrack(track)}
                className={`flex items-center justify-between p-4 px-6 hover:bg-slate-800/60 transition-colors cursor-pointer group ${
                  activeTrack?.id === track.id ? 'bg-emerald-500/10 text-emerald-400' : 'text-slate-200'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="w-6 text-center text-xs font-mono text-slate-500 group-hover:text-slate-300">
                    {activeTrack?.id === track.id ? <Radio className="w-4 h-4 text-emerald-400 animate-pulse mx-auto" /> : idx + 1}
                  </span>
                  <div>
                    <p className={`text-sm font-semibold ${activeTrack?.id === track.id ? 'text-emerald-400' : 'text-white'}`}>
                      {track.title}
                    </p>
                    <p className="text-xs text-slate-400">{track.artist}</p>
                  </div>
                </div>

                <div className="flex items-center gap-8 text-xs font-mono text-slate-400">
                  <span className="hidden sm:inline">{track.plays}</span>
                  <span>{track.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Player bar if active track selected */}
        {activeTrack && (
          <div className="fixed bottom-4 left-4 right-4 max-w-2xl mx-auto bg-slate-900/95 border border-emerald-500/40 rounded-2xl p-4 shadow-2xl backdrop-blur-md flex items-center justify-between z-50 animate-bounce-short">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Disc className="w-6 h-6 animate-spin" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Now Playing ({currentId})</p>
                <p className="text-xs text-emerald-400">{activeTrack.title} &bull; {activeTrack.artist}</p>
              </div>
            </div>
            <button
              onClick={() => setActiveTrack(null)}
              className="text-xs px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// Requirement 4: Static Path Generation (SSG) with getStaticPaths & getStaticProps
export async function getStaticPaths() {
  // Pre-render only three playlist pages (IDs: 101, 202, 303) at build time as required
  return {
    paths: [
      { params: { playlistId: '101' } },
      { params: { playlistId: '202' } },
      { params: { playlistId: '303' } },
    ],
    fallback: false, // Return 404 for any ungenerated paths
  };
}

export async function getStaticProps({ params }) {
  const { playlistId } = params;

  // Mock static database for SSG pre-rendering
  const playlistDatabase = {
    '101': {
      id: '101',
      title: 'Chill Lo-Fi Beats & Coding',
      curator: 'Spotify Editorial',
      followers: '1,240,892',
      cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&auto=format&fit=crop&q=80',
      description: 'Relaxing lo-fi hip hop beats to study, code, and chill out to. Pre-rendered with getStaticProps for ID 101.',
      tracks: [
        { id: 1, title: 'Midnight Coffee', artist: 'Lofi Girl', duration: '2:34', plays: '4.2M' },
        { id: 2, title: 'Subtle Raindrops', artist: 'ChilledCow', duration: '3:05', plays: '2.8M' },
        { id: 3, title: 'Tokyo Night Drive', artist: 'Kala Beats', duration: '2:48', plays: '1.9M' },
        { id: 4, title: 'Code & Chill', artist: 'Syntax Wave', duration: '3:12', plays: '3.1M' },
      ],
    },
    '202': {
      id: '202',
      title: 'Global Top Hits 2026',
      curator: 'Global Music Charts',
      followers: '8,920,411',
      cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80',
      description: 'The hottest chart-topping hits trending worldwide right now. Pre-rendered with getStaticProps for ID 202.',
      tracks: [
        { id: 1, title: 'Synthwave Skyline', artist: 'Aura', duration: '3:15', plays: '12.4M' },
        { id: 2, title: 'Golden Hour Drive', artist: 'The Electric', duration: '2:55', plays: '9.8M' },
        { id: 3, title: 'Infinite Echoes', artist: 'Luna', duration: '3:40', plays: '8.1M' },
        { id: 4, title: 'Pulse of Summer', artist: 'Solaris', duration: '3:02', plays: '7.3M' },
      ],
    },
    '303': {
      id: '303',
      title: 'Deep Focus Techno & Ambient',
      curator: 'Focus Soundscapes',
      followers: '450,120',
      cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
      description: 'Minimal electronic rhythms and deep ambient soundscapes for deep work sessions. Pre-rendered with getStaticProps for ID 303.',
      tracks: [
        { id: 1, title: 'Monolith', artist: 'Deep Space', duration: '6:12', plays: '890K' },
        { id: 2, title: 'Sub-Zero Rhythm', artist: 'Berlin Underground', duration: '5:45', plays: '620K' },
        { id: 3, title: 'Quantum Drift', artist: 'Frequency 432', duration: '7:01', plays: '510K' },
        { id: 4, title: 'Neural Highway', artist: 'Cipher', duration: '5:20', plays: '740K' },
      ],
    },
  };

  const playlist = playlistDatabase[playlistId] || null;

  if (!playlist) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      playlist,
    },
  };
}
