import { CodeFile } from '../types';

export const CODE_FILES: CodeFile[] = [
  {
    filename: 'trending-movies.js',
    path: 'pages/trending-movies.js',
    title: 'Task 1: Trending Movies (SSG)',
    type: 'ssg',
    description: 'Fetches trending movies from a mock API at build time using getStaticProps and pre-renders static HTML.',
    code: `// pages/trending-movies.js
import React from 'react';
import Head from 'next/head';

export default function TrendingMovies({ movies, fetchedAt }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans">
      <Head>
        <title>Trending Movies | SSG Next.js Demo</title>
      </Head>

      <header className="max-w-6xl mx-auto mb-8 border-b border-slate-800 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="inline-block px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-semibold rounded-full border border-emerald-500/20 mb-2">
              SSG: Static Site Generation
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-white">Trending Movies</h1>
            <p className="text-slate-400 text-sm mt-1">
              Pre-rendered static HTML built at compile time using getStaticProps
            </p>
          </div>
          <div className="text-right text-xs text-slate-400 bg-slate-900 px-4 py-2 rounded-lg border border-slate-800 font-mono">
            <span className="text-slate-500 block">Pre-rendered At:</span>
            <span className="text-emerald-400">{fetchedAt}</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {movies.map((movie) => (
          <div 
            key={movie.id} 
            className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-slate-700 transition shadow-lg flex flex-col"
          >
            <div className="relative h-64 overflow-hidden bg-slate-800">
              <img 
                src={movie.posterUrl} 
                alt={movie.title} 
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
              <div className="absolute top-3 right-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-md text-amber-400 font-bold text-xs flex items-center gap-1 border border-amber-500/30">
                ★ {movie.rating}
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-xs text-indigo-400 font-medium uppercase tracking-wider">{movie.genre}</span>
                <h2 className="text-xl font-bold text-white mt-1">{movie.title} ({movie.releaseYear})</h2>
                <p className="text-slate-400 text-xs mt-2 line-clamp-3 leading-relaxed">{movie.overview}</p>
              </div>
              <button className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition">
                Watch Trailer
              </button>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}

// SSG: Fetches data at build time
export async function getStaticProps() {
  try {
    const res = await fetch('http://localhost:3000/api/trending-movies');
    const data = await res.json();

    return {
      props: {
        movies: data.movies || [],
        fetchedAt: new Date().toISOString()
      },
      // Optional: Incremental Static Regeneration revalidate every 60s
      revalidate: 60 
    };
  } catch (error) {
    console.error('Error in getStaticProps:', error);
    return {
      props: {
        movies: [],
        fetchedAt: new Date().toISOString()
      }
    };
  }
}`
  },
  {
    filename: 'my-orders.js',
    path: 'pages/my-orders.js',
    title: 'Task 2: Recent Food Orders (SSR)',
    type: 'ssr',
    description: 'Uses getServerSideProps to fetch fresh food order history from a mock API on EVERY incoming HTTP request.',
    code: `// pages/my-orders.js
import React from 'react';
import Head from 'next/head';

export default function MyOrders({ orders, user, requestTimestamp, serverTimeFormatted, requestId }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans">
      <Head>
        <title>My Orders | SSR Next.js Demo</title>
      </Head>

      <header className="max-w-4xl mx-auto mb-8 border-b border-slate-800 pb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 bg-amber-500/10 text-amber-400 text-xs font-semibold rounded-full border border-amber-500/20 mb-2">
              SSR: Server-Side Rendering
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-white">Recent Food Orders</h1>
            <p className="text-slate-400 text-sm mt-1">
              Fetched dynamically on EVERY incoming HTTP request via getServerSideProps
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg text-xs space-y-1 font-mono">
            <div className="flex justify-between text-slate-400 gap-4">
              <span>Request ID:</span>
              <span className="text-amber-400">{requestId}</span>
            </div>
            <div className="flex justify-between text-slate-400 gap-4">
              <span>Server Render Time:</span>
              <span className="text-emerald-400">{serverTimeFormatted}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto space-y-6">
        {/* User Card */}
        <div className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-xl p-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white">{user?.name}</h2>
            <p className="text-xs text-amber-400 font-medium mt-0.5">{user?.loyaltyTier}</p>
            <p className="text-xs text-slate-400 mt-1">📍 {user?.address}</p>
          </div>
          <span className="text-xs font-mono bg-amber-500/20 text-amber-300 px-3 py-1.5 rounded-md border border-amber-500/30">
            Live Feed Active
          </span>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Your Recent Orders</h3>
          {orders.map((order) => (
            <div 
              key={order.orderId} 
              className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-slate-400">{order.orderId}</span>
                  <span className={\`text-xs px-2.5 py-0.5 rounded-full font-medium \${
                    order.status === 'Delivered' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                      : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  }\`}>
                    {order.status}
                  </span>
                </div>
                <h4 className="text-base font-bold text-white">{order.restaurant}</h4>
                <p className="text-xs text-slate-300">{order.itemsSummary}</p>
                <div className="text-xs text-slate-500 pt-1 flex items-center gap-4">
                  <span>Ordered: {order.orderedAt}</span>
                  <span>•</span>
                  <span>Payment: {order.paymentMethod}</span>
                </div>
              </div>
              <div className="text-right flex flex-col justify-between items-end border-t md:border-t-0 border-slate-800 pt-3 md:pt-0">
                <span className="text-lg font-bold text-emerald-400">₹{order.totalAmount}</span>
                <span className="text-xs text-slate-400">ETA: {order.deliveryTimeMin}</span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

// SSR: Executes on the server on EVERY page request
export async function getServerSideProps(context) {
  try {
    // Fetches live data on every server request
    const res = await fetch('http://localhost:3000/api/my-orders');
    const data = await res.json();

    return {
      props: {
        orders: data.orders || [],
        user: data.user || {},
        requestTimestamp: data.requestTimestamp || new Date().toISOString(),
        serverTimeFormatted: data.serverTimeFormatted || new Date().toLocaleTimeString(),
        requestId: data.requestId || 'REQ-LIVE'
      }
    };
  } catch (error) {
    console.error('Error in getServerSideProps:', error);
    return {
      props: {
        orders: [],
        user: { name: 'Customer', loyaltyTier: 'Gold' },
        requestTimestamp: new Date().toISOString(),
        serverTimeFormatted: new Date().toLocaleTimeString(),
        requestId: 'REQ-ERR'
      }
    };
  }
}`
  },
  {
    filename: '[id].js',
    path: 'pages/products/[id].js',
    title: 'Task 3: Flipkart Product Details (Dynamic SSG)',
    type: 'dynamic-ssg',
    description: 'Pre-generates static HTML pages for 5 hardcoded product IDs using getStaticPaths and getStaticProps.',
    code: `// pages/products/[id].js
import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

export default function ProductDetail({ product, allProductIds }) {
  if (!product) {
    return <div className="p-8 text-white text-center">Product not found</div>;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans">
      <Head>
        <title>{product.name} | Flipkart SSG Demo</title>
      </Head>

      <div className="max-w-5xl mx-auto space-y-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>Flipkart</span>
            <span>/</span>
            <span>Products</span>
            <span>/</span>
            <span className="text-amber-400 font-mono">{product.id}</span>
          </div>
          <div className="flex gap-2">
            {allProductIds?.map((id) => (
              <Link 
                key={id} 
                href={\`/products/\${id}\`}
                className={\`px-3 py-1 rounded text-xs font-mono border transition \${
                  id === product.id 
                    ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold' 
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                }\`}
              >
                {id}
              </Link>
            ))}
          </div>
        </div>

        {/* Product Details Grid */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 flex items-center justify-center relative overflow-hidden">
            <img src={product.image} alt={product.name} className="max-h-80 object-contain hover:scale-105 transition" />
            <span className="absolute top-3 left-3 bg-blue-600/90 text-white text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded">
              Flipkart Assured
            </span>
          </div>

          {/* Details */}
          <div className="space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs px-2.5 py-0.5 rounded font-bold">
                  ★ {product.rating}
                </span>
                <span className="text-xs text-slate-400">({product.reviewsCount.toLocaleString()} ratings)</span>
              </div>
              <h1 className="text-2xl font-bold text-white leading-tight">{product.name}</h1>
              <p className="text-xs text-slate-400">Seller: <span className="text-slate-200">{product.seller}</span></p>

              <div className="flex items-baseline gap-3 pt-2">
                <span className="text-3xl font-extrabold text-white">₹{product.price.toLocaleString()}</span>
                <span className="text-sm text-slate-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
                <span className="text-xs font-bold text-emerald-400">{product.discount}</span>
              </div>

              <div className="border-t border-slate-800 pt-4 space-y-2">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Key Specifications</h3>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {product.specs.map((spec, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-amber-400">✓</span> {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-800">
              <button className="py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs uppercase tracking-wider transition">
                Add To Cart
              </button>
              <button className="py-3 bg-orange-600 hover:bg-orange-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Constraint: Hardcoded product details array
const PRODUCTS_DATA = [
  {
    id: "p101",
    name: "Apple iPhone 15 (128 GB) - Blue",
    price: 65999,
    originalPrice: 79900,
    discount: "17% OFF",
    rating: 4.6,
    reviewsCount: 12450,
    seller: "SuperComNet (Flipkart Assured)",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&auto=format&fit=crop&q=80",
    specs: ["A16 Bionic Chip", "48 MP Main Camera", "Dynamic Island", "USB-C Port"]
  },
  {
    id: "p102",
    name: "Sony WH-1000XM5 Wireless Headphones",
    price: 26990,
    originalPrice: 34990,
    discount: "22% OFF",
    rating: 4.8,
    reviewsCount: 8920,
    seller: "RetailNet (Flipkart Assured)",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    specs: ["30-hour Battery Life", "Auto NC Optimizer", "Multipoint Connection"]
  },
  {
    id: "p103",
    name: "ASUS ROG Strix G16 Gaming Laptop",
    price: 114990,
    originalPrice: 139990,
    discount: "17% OFF",
    rating: 4.7,
    reviewsCount: 3120,
    seller: "OmniTech (Flipkart Assured)",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80",
    specs: ["Intel Core i7 13th Gen", "16GB DDR5 RAM", "1TB NVMe SSD", "RTX 4060"]
  },
  {
    id: "p104",
    name: "Samsung Galaxy Watch6 LTE (44mm)",
    price: 19999,
    originalPrice: 36999,
    discount: "45% OFF",
    rating: 4.4,
    reviewsCount: 5430,
    seller: "FlashStar (Flipkart Assured)",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
    specs: ["BioActive Sensor", "Sleep Coaching", "Sapphire Crystal Glass"]
  },
  {
    id: "p105",
    name: "Canon EOS R10 Mirrorless Camera",
    price: 78990,
    originalPrice: 92995,
    discount: "15% OFF",
    rating: 4.9,
    reviewsCount: 1840,
    seller: "CameraWorld (Flipkart Assured)",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80",
    specs: ["24.2 MP APS-C CMOS Sensor", "4K 60p Video", "23 FPS Shooting"]
  }
];

// Step 1: Pre-generate dynamic paths at build time
export async function getStaticPaths() {
  const paths = PRODUCTS_DATA.map((product) => ({
    params: { id: product.id }
  }));

  return {
    paths,
    fallback: false // Unrecognized paths immediately return 404
  };
}

// Step 2: Fetch props for each specific product path during build
export async function getStaticProps({ params }) {
  const product = PRODUCTS_DATA.find((p) => p.id === params.id) || null;

  return {
    props: {
      product,
      allProductIds: PRODUCTS_DATA.map((p) => p.id)
    }
  };
}`
  },
  {
    filename: 'latest-albums.js',
    path: 'pages/latest-albums.js',
    title: 'Task 4: Latest Albums (GraphQL + SSG)',
    type: 'graphql-ssg',
    description: 'Integrates a GraphQL query inside getStaticProps to fetch Spotify-style album data at build time.',
    code: `// pages/latest-albums.js
import React from 'react';
import Head from 'next/head';

export default function LatestAlbums({ albums, graphqlMeta }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans">
      <Head>
        <title>Latest Music Albums | Spotify GraphQL SSG</title>
      </Head>

      <header className="max-w-6xl mx-auto mb-8 border-b border-slate-800 pb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 bg-green-500/10 text-green-400 text-xs font-semibold rounded-full border border-green-500/20 mb-2">
              GraphQL + SSG Demo
            </span>
            <h1 className="text-3xl font-bold tracking-tight text-white">Latest Spotify Albums</h1>
            <p className="text-slate-400 text-sm mt-1">
              GraphQL query executed inside getStaticProps at build time
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-3 rounded-lg text-xs font-mono text-slate-400 space-y-1">
            <div>Engine: <span className="text-green-400">GraphQL Client (Fetch)</span></div>
            <div>Fetched At: <span className="text-emerald-400">{graphqlMeta?.executedAt || 'Build Time'}</span></div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {albums.map((album) => (
          <div key={album.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-green-500/40 transition group">
            <div className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-slate-800">
              <img src={album.coverArt} alt={album.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
              <button className="absolute bottom-3 right-3 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-slate-950 shadow-xl opacity-0 group-hover:opacity-100 transition transform group-hover:translate-y-0 translate-y-2 font-bold">
                ▶
              </button>
            </div>
            <span className="text-[10px] uppercase tracking-wider font-bold text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">
              {album.genre}
            </span>
            <h2 className="text-lg font-bold text-white mt-2 group-hover:text-green-400 transition">{album.name}</h2>
            <p className="text-sm text-slate-300 font-medium">{album.artist}</p>
            <div className="flex items-center justify-between text-xs text-slate-500 mt-4 pt-3 border-t border-slate-800/80">
              <span>{album.releaseYear}</span>
              <span>{album.tracksCount} Tracks</span>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}

// Execute GraphQL query during build time
export async function getStaticProps() {
  const query = \`
    query GetLatestAlbums {
      latestAlbums {
        id
        name
        artist
        releaseYear
        genre
        tracksCount
        coverArt
      }
    }
  \`;

  try {
    const res = await fetch('http://localhost:3000/api/graphql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query })
    });

    const result = await res.json();

    return {
      props: {
        albums: result.data?.latestAlbums || [],
        graphqlMeta: result.meta || { executedAt: new Date().toISOString() }
      }
    };
  } catch (error) {
    console.error('GraphQL Query Error:', error);
    return {
      props: {
        albums: [],
        graphqlMeta: { executedAt: new Date().toISOString() }
      }
    };
  }
}`
  },
  {
    filename: 'ssr-vs-ssg-diagram.js',
    path: 'components/DiagramView.js',
    title: 'Task 5: SSR vs SSG Diagram & Explanation',
    type: 'diagram',
    description: 'Visual architectural diagram comparing when data is fetched, how HTML is delivered to users, and 2-3 line explanation.',
    code: `// Task 5: SSR vs SSG Architecture & 2-3 Line Explanation

/*
================================================================================
PLAIN ENGLISH EXPLANATION (2-3 Lines):
--------------------------------------------------------------------------------
SSG (getStaticProps) fetches data once at build time to generate static HTML files 
cached on global CDNs for lightning-fast page delivery, whereas SSR (getServerSideProps) 
runs on the server during every user request to fetch fresh data and render dynamic HTML 
on the fly. SSG prioritizes ultra-fast speed for invariant content, while SSR ensures 
instant data freshness for personalized or real-time user experiences.
================================================================================
*/

// Diagram Visual Logic:
// SSG Flow: Build Time -> Fetch API -> Pre-render HTML -> Deploy to CDN -> User Request -> Instant CDN HTML
// SSR Flow: User Request -> Node.js Server -> Fetch API -> Render HTML -> Serve HTML to User
`
  },
  {
    filename: 'tradeoffs-summary.js',
    path: 'docs/tradeoffs-summary.md',
    title: 'Task 6: Rendering Strategy Trade-Offs Summary',
    type: 'summary',
    description: 'Analysis of trade-offs between SSG and SSR regarding Performance (TTFB, FCP, CDN load) vs Data Freshness.',
    code: `/*
================================================================================
TASK 6: SUMMARY OF TRADE-OFFS (PERFORMANCE vs DATA FRESHNESS)
================================================================================

1. PERFORMANCE (SPEED & CAPACITY)
   • SSG (getStaticProps):
     - Time To First Byte (TTFB): Ultra-fast (~10-50ms) because static HTML & JSON are served directly from global CDN edge caches.
     - Server Load: Virtually zero server CPU utilization at runtime.
     - Scalability: Handles millions of concurrent visitors effortlessly.

   • SSR (getServerSideProps):
     - Time To First Byte (TTFB): Slower (~200-800ms+) because every request must hit Node.js server, execute async DB/API calls, and construct React HTML on the fly.
     - Server Load: High server CPU & memory usage per request. Requires autoscaling infrastructure under high traffic spikes.

2. DATA FRESHNESS (REAL-TIME ACCURACY)
   • SSG (getStaticProps):
     - Data Freshness: Static / Stale until next build or ISR revalidation window.
     - Ideal For: Content that changes infrequently (Blogs, Marketing pages, Flipkart product catalogs, E-commerce landings).

   • SSR (getServerSideProps):
     - Data Freshness: 100% Real-Time & Personalized on every request.
     - Ideal For: Live user dashboards, Food delivery order tracking (Swiggy/Zomato), stock prices, shopping cart checkout, account settings.

3. SUMMARY RECOMMENDATION MATRIX:
   +-----------------------+---------------------+---------------------+
   | Metric                | SSG (getStaticProps)| SSR (getServerSide) |
   +-----------------------+---------------------+---------------------+
   | TTFB / Load Speed     | ⚡ Instant (CDN)     | ⏳ Server Dependent |
   | Data Freshness        | 📅 Build Time/Stale | 🟢 100% Real-Time   |
   | Server Costs / CPU    | 💰 Minimal          | 📈 Scales with Visits|
   | SEO Capabilities      | 🌟 Outstanding      | 🌟 Outstanding      |
   | User Customization    | ❌ General/Shared   | ✅ User-Specific    |
   +-----------------------+---------------------+---------------------+
*/`
  }
];
