import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json());

// Mock Data for Trending Movies (SSG exercise)
const trendingMovies = [
  {
    id: 1,
    title: "Dune: Part Two",
    releaseYear: 2024,
    rating: 8.5,
    genre: "Sci-Fi / Adventure",
    posterUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80",
    overview: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family."
  },
  {
    id: 2,
    title: "Oppenheimer",
    releaseYear: 2023,
    rating: 8.9,
    genre: "Biography / Drama / History",
    posterUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&auto=format&fit=crop&q=80",
    overview: "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb."
  },
  {
    id: 3,
    title: "Interstellar",
    releaseYear: 2014,
    rating: 8.7,
    genre: "Sci-Fi / Drama",
    posterUrl: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?w=600&auto=format&fit=crop&q=80",
    overview: "When Earth becomes uninhabitable, a team of astronauts travels through a wormhole in search of a new home for humanity."
  },
  {
    id: 4,
    title: "Spider-Man: Across the Spider-Verse",
    releaseYear: 2023,
    rating: 8.7,
    genre: "Animation / Action",
    posterUrl: "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=600&auto=format&fit=crop&q=80",
    overview: "Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its existence."
  },
  {
    id: 5,
    title: "The Dark Knight",
    releaseYear: 2008,
    rating: 9.0,
    genre: "Action / Crime / Drama",
    posterUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80",
    overview: "When the menace known as the Joker wreaks havoc and chaos on Gotham, Batman must accept one of the greatest psychological tests."
  },
  {
    id: 6,
    title: "Blade Runner 2049",
    releaseYear: 2017,
    rating: 8.0,
    genre: "Sci-Fi / Mystery",
    posterUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80",
    overview: "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard."
  }
];

// Mock Data for Flipkart Products (Dynamic SSG exercise)
const flipkartProducts: Record<string, any> = {
  p101: {
    id: "p101",
    name: "Apple iPhone 15 (128 GB) - Blue",
    price: 65999,
    originalPrice: 79900,
    discount: "17% OFF",
    rating: 4.6,
    reviewsCount: 12450,
    seller: "SuperComNet (Flipkart Assured)",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&auto=format&fit=crop&q=80",
    specs: ["A16 Bionic Chip", "48 MP Main Camera", "Dynamic Island", "USB-C Port", "Super Retina XDR Display"]
  },
  p102: {
    id: "p102",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    price: 26990,
    originalPrice: 34990,
    discount: "22% OFF",
    rating: 4.8,
    reviewsCount: 8920,
    seller: "RetailNet (Flipkart Assured)",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
    specs: ["30-hour Battery Life", "Auto NC Optimizer", "Multipoint Connection", "Speak-to-Chat Feature"]
  },
  p103: {
    id: "p103",
    name: "ASUS ROG Strix G16 Gaming Laptop (16-inch, RTX 4060)",
    price: 114990,
    originalPrice: 139990,
    discount: "17% OFF",
    rating: 4.7,
    reviewsCount: 3120,
    seller: "OmniTech (Flipkart Assured)",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80",
    specs: ["Intel Core i7 13th Gen", "16GB DDR5 RAM", "1TB NVMe SSD", "165Hz FHD+ Display", "NVIDIA RTX 4060"]
  },
  p104: {
    id: "p104",
    name: "Samsung Galaxy Watch6 LTE (44mm, Graphite)",
    price: 19999,
    originalPrice: 36999,
    discount: "45% OFF",
    rating: 4.4,
    reviewsCount: 5430,
    seller: "FlashStar (Flipkart Assured)",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
    specs: ["BioActive Sensor", "Sleep Tracking with Coaching", "Sapphire Crystal Glass", "Wear OS Powered by Samsung"]
  },
  p105: {
    id: "p105",
    name: "Canon EOS R10 Mirrorless Camera with 18-45mm Lens",
    price: 78990,
    originalPrice: 92995,
    discount: "15% OFF",
    rating: 4.9,
    reviewsCount: 1840,
    seller: "CameraWorld (Flipkart Assured)",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80",
    specs: ["24.2 MP APS-C CMOS Sensor", "Dual Pixel CMOS AF II", "4K 60p Video Recording", "23 FPS High Speed Continuous Shooting"]
  }
};

// Mock Data for Music Albums (GraphQL exercise)
const spotifyAlbums = [
  {
    id: "alb-1",
    name: "Random Access Memories",
    artist: "Daft Punk",
    releaseYear: 2013,
    genre: "Electronic / Disco",
    tracksCount: 13,
    coverArt: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "alb-2",
    name: "After Hours",
    artist: "The Weeknd",
    releaseYear: 2020,
    genre: "R&B / Synthwave",
    tracksCount: 14,
    coverArt: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "alb-3",
    name: "Midnights",
    artist: "Taylor Swift",
    releaseYear: 2022,
    genre: "Pop / Synth-Pop",
    tracksCount: 13,
    coverArt: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "alb-4",
    name: "A Head Full of Dreams",
    artist: "Coldplay",
    releaseYear: 2015,
    genre: "Alternative Rock",
    tracksCount: 11,
    coverArt: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "alb-5",
    name: "Currents",
    artist: "Tame Impala",
    releaseYear: 2015,
    genre: "Psychedelic Pop",
    tracksCount: 13,
    coverArt: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=600&auto=format&fit=crop&q=80"
  }
];

// Helper to generate dynamic food orders simulating real-time requests (SSR exercise)
function generateFoodOrders() {
  const restaurants = [
    { name: "Truffles - Koramangala", dish: "All-Star Chicken Burger & Peri Peri Fries", items: 2 },
    { name: "Meghana Foods", dish: "Special Chicken Biryani + Raita", items: 1 },
    { name: "Punjab Grill", dish: "Butter Chicken & Garlic Naan (2 pcs)", items: 3 },
    { name: "Dominos Pizza", dish: "Farmhouse Cheese Burst + Garlic Bread", items: 2 },
    { name: "Subway", dish: "6-inch Roasted Chicken Sub + Cookie", items: 2 },
    { name: "Third Wave Coffee", dish: "Iced Spanish Latte + Blueberry Muffin", items: 2 }
  ];

  const statuses = ["Delivered", "In Transit", "Preparing in Kitchen", "On the way with Runner"];
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const now = new Date();

  return [
    {
      orderId: `ZOM-${randomSuffix}`,
      restaurant: restaurants[Math.floor(Math.random() * restaurants.length)].name,
      itemsSummary: restaurants[Math.floor(Math.random() * restaurants.length)].dish,
      totalAmount: Math.floor(250 + Math.random() * 650),
      status: statuses[0],
      orderedAt: new Date(now.getTime() - 25 * 60000).toLocaleTimeString(),
      deliveryTimeMin: "28 mins",
      paymentMethod: "UPI (Google Pay)"
    },
    {
      orderId: `SWG-${randomSuffix + 1}`,
      restaurant: restaurants[Math.floor(Math.random() * restaurants.length)].name,
      itemsSummary: restaurants[Math.floor(Math.random() * restaurants.length)].dish,
      totalAmount: Math.floor(300 + Math.random() * 800),
      status: statuses[1],
      orderedAt: new Date(now.getTime() - 12 * 60000).toLocaleTimeString(),
      deliveryTimeMin: "14 mins",
      paymentMethod: "Swiggy Money Wallet"
    },
    {
      orderId: `ZOM-${randomSuffix + 2}`,
      restaurant: restaurants[Math.floor(Math.random() * restaurants.length)].name,
      itemsSummary: restaurants[Math.floor(Math.random() * restaurants.length)].dish,
      totalAmount: Math.floor(180 + Math.random() * 400),
      status: statuses[0],
      orderedAt: new Date(now.getTime() - 140 * 60000).toLocaleTimeString(),
      deliveryTimeMin: "32 mins",
      paymentMethod: "Credit Card"
    }
  ];
}

// API Routes
app.get("/api/trending-movies", (req, res) => {
  res.json({
    status: "success",
    fetchedAt: "BUILD_TIME (Pre-rendered)",
    renderingStrategy: "SSG (getStaticProps)",
    movies: trendingMovies
  });
});

app.get("/api/my-orders", (req, res) => {
  // Simulates SSR fresh data generation per HTTP request
  const reqTimestamp = new Date().toISOString();
  const serverTimeFormatted = new Date().toLocaleTimeString("en-US", {
    hour12: true,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  res.json({
    status: "success",
    renderingStrategy: "SSR (getServerSideProps)",
    requestTimestamp: reqTimestamp,
    serverTimeFormatted,
    requestId: `REQ-${Math.floor(Math.random() * 899999 + 100000)}`,
    user: {
      id: "usr_9981",
      name: "Rahul Sharma",
      loyaltyTier: "Swiggy One / Zomato Gold Member",
      address: "Flat 402, Green Glen Layout, Bellandur, Bengaluru"
    },
    orders: generateFoodOrders()
  });
});

app.get("/api/products", (req, res) => {
  res.json({
    status: "success",
    renderingStrategy: "Dynamic SSG (getStaticPaths + getStaticProps)",
    productIds: Object.keys(flipkartProducts),
    products: Object.values(flipkartProducts)
  });
});

app.get("/api/products/:id", (req, res) => {
  const { id } = req.params;
  const product = flipkartProducts[id];
  if (!product) {
    return res.status(404).json({ error: "Product Not Found in pre-generated paths" });
  }
  res.json({
    status: "success",
    renderingStrategy: "SSG (getStaticProps for path: /products/" + id + ")",
    generatedAt: "BUILD_TIME",
    product
  });
});

// Mock GraphQL Endpoint (latest albums exercise)
app.post("/api/graphql", (req, res) => {
  const { query } = req.body || {};
  res.json({
    data: {
      latestAlbums: spotifyAlbums
    },
    meta: {
      strategy: "SSG (getStaticProps with GraphQL query)",
      executedAt: "Build Time"
    }
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
