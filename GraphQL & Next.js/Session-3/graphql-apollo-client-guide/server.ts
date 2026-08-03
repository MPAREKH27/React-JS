import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

const initialRestaurants = [
  { id: 'res-1', name: 'Truffles Bistro', cuisine: 'American & Gourmet Burgers', rating: 4.6, priceForTwo: 600, deliveryTime: '25-30 min', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80', address: 'Indiranagar, Bengaluru' },
  { id: 'res-2', name: 'Punjab Grill Express', cuisine: 'North Indian & Kebabs', rating: 4.4, priceForTwo: 800, deliveryTime: '35-40 min', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80', address: 'Koramangala, Bengaluru' },
  { id: 'res-3', name: 'Sushizanma Japanese Kitchen', cuisine: 'Japanese & Ramen', rating: 4.8, priceForTwo: 1200, deliveryTime: '30-35 min', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80', address: 'MG Road, Bengaluru' },
  { id: 'res-4', name: 'La Pizzeria Napoletana', cuisine: 'Italian & Woodfired Pizza', rating: 4.5, priceForTwo: 900, deliveryTime: '20-25 min', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80', address: 'HSR Layout, Bengaluru' },
  { id: 'res-5', name: 'Dosa Camp & South Tiffin', cuisine: 'South Indian Authentic', rating: 4.7, priceForTwo: 300, deliveryTime: '15-20 min', image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80', address: 'Jayanagar, Bengaluru' },
  { id: 'res-6', name: 'Bao & Dimsum Lounge', cuisine: 'Pan-Asian & Chinese', rating: 4.3, priceForTwo: 1000, deliveryTime: '30-40 min', image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80', address: 'Whitefield, Bengaluru' }
];

const initialProducts = [
  { id: 'prod-1', name: 'Nothing Phone (2a) 5G (Black, 128 GB)', price: 23999, originalPrice: 25999, discount: 7, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80', rating: 4.5, reviewsCount: 14280, isAssured: true, brand: 'Nothing', specifications: ['8 GB RAM | 128 GB ROM', '6.7 inch Full HD+ AMOLED Display', '50MP + 50MP | 32MP Front', '5000 mAh Battery'] },
  { id: 'prod-2', name: 'Sony WH-1000XM5 Wireless Headphones', price: 29990, originalPrice: 34990, discount: 14, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80', rating: 4.7, reviewsCount: 8940, isAssured: true, brand: 'Sony', specifications: ['Active Noise Cancelling', '30 Hours Battery Life', 'Speak-to-Chat', 'Multi-point Connection'] },
  { id: 'prod-3', name: 'Apple MacBook Air M2 (8GB RAM, 256GB SSD, Midnight)', price: 94900, originalPrice: 99900, discount: 5, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80', rating: 4.8, reviewsCount: 32100, isAssured: true, brand: 'Apple', specifications: ['Apple M2 Chip with 8-Core CPU', '13.6-inch Liquid Retina Display', '18 Hours Battery Life'] },
  { id: 'prod-4', name: 'Samsung 138 cm (55 inches) 4K Ultra HD Smart QLED TV', price: 54990, originalPrice: 84900, discount: 35, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=600&q=80', rating: 4.4, reviewsCount: 5670, isAssured: true, brand: 'Samsung', specifications: ['4K Ultra HD (3840 x 2160)', 'Quantum Processor 4K', '100% Color Volume'] },
  { id: 'prod-5', name: 'Canon EOS R10 Mirrorless Camera with 18-45mm Lens', price: 78990, originalPrice: 92995, discount: 15, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80', rating: 4.6, reviewsCount: 2340, isAssured: true, brand: 'Canon', specifications: ['24.2 MP APS-C CMOS Sensor', 'DIGIC X Image Processor', '4K 60p Video Recording'] },
  { id: 'prod-6', name: 'Fastrack FS1 Pro Smartwatch with 1.96" Super AMOLED', price: 2499, originalPrice: 7995, discount: 68, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80', rating: 4.2, reviewsCount: 45890, isAssured: true, brand: 'Fastrack', specifications: ['1.96" Super AMOLED Display', 'SingleSync BT Calling', '110+ Sports Modes'] }
];

const initialMovies = [
  { id: 'm-1', title: 'Inception', genre: 'Sci-Fi / Thriller', year: 2010, rating: 8.8, director: 'Christopher Nolan' },
  { id: 'm-2', title: 'Interstellar', genre: 'Sci-Fi / Drama', year: 2014, rating: 8.7, director: 'Christopher Nolan' },
  { id: 'm-3', title: 'The Dark Knight', genre: 'Action / Crime', year: 2008, rating: 9.0, director: 'Christopher Nolan' },
  { id: 'm-4', title: 'Pulp Fiction', genre: 'Crime / Drama', year: 1994, rating: 8.9, director: 'Quentin Tarantino' },
  { id: 'm-5', title: 'Parasite', genre: 'Thriller / Drama', year: 2019, rating: 8.5, director: 'Bong Joon-ho' }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // GraphQL Express API Route
  app.post("/api/graphql", (req, res) => {
    const { query } = req.body || {};
    const queryStr = String(query || '');

    if (queryStr.includes('restaurants')) {
      return res.json({ data: { restaurants: initialRestaurants } });
    }
    if (queryStr.includes('products')) {
      return res.json({ data: { products: initialProducts } });
    }
    if (queryStr.includes('movies')) {
      return res.json({ data: { movies: initialMovies } });
    }

    return res.json({ data: { status: 'GraphQL server active' } });
  });

  // Health route
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express GraphQL Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
