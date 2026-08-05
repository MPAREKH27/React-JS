import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { buildSchema, graphql } from "graphql";
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client server-side securely
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

// Sample Data for GraphQL Menu API
const categoriesData = [
  { id: "all", name: "All Dishes", icon: "Utensils" },
  { id: "burgers", name: "Gourmet Burgers", icon: "Burger" },
  { id: "pizza", name: "Artisanal Pizza", icon: "Pizza" },
  { id: "bowls", name: "Healthy Bowls", icon: "Salad" },
  { id: "asian", name: "Asian Fusion", icon: "Soup" },
  { id: "desserts", name: "Sweet Treats", icon: "Cake" },
  { id: "drinks", name: "Craft Drinks", icon: "Coffee" },
];

const menuItemsData = [
  {
    id: "m1",
    name: "Truffle Wagyu Deluxe Burger",
    description: "100% Wagyu beef patty, black truffle aioli, aged Gruyere, caramelised onions on a toasted brioche bun.",
    price: 18.99,
    category: "burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    calories: 780,
    prepTime: "15-20 min",
    isVegetarian: false,
    isSpicy: false,
    isPopular: true,
    tags: ["Chef Special", "Premium", "Best Seller"]
  },
  {
    id: "m2",
    name: "Smokey BBQ Chipotle Crunch Burger",
    description: "Double smashed Angus beef patties, crisp smoked bacon, sharp cheddar, jalapeno relish, and smoky house BBQ.",
    price: 16.49,
    category: "burgers",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    calories: 850,
    prepTime: "12-18 min",
    isVegetarian: false,
    isSpicy: true,
    isPopular: true,
    tags: ["Spicy", "Meat Lover"]
  },
  {
    id: "m3",
    name: "Neapolitan Burrata Margherita Pizza",
    description: "San Marzano tomato sauce, fresh creamy burrata, Fior di Latte, hand-picked basil leaves, and extra virgin olive oil.",
    price: 19.50,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    calories: 720,
    prepTime: "15-22 min",
    isVegetarian: true,
    isSpicy: false,
    isPopular: true,
    tags: ["Vegetarian", "Wood-fired"]
  },
  {
    id: "m4",
    name: "Fiery Calabrian Spicy Pepperoni Pizza",
    description: "Artisanal crust topped with spicy salami, honey drizzle, chili flakes, and double mozzarella cheese.",
    price: 17.99,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    calories: 810,
    prepTime: "15-20 min",
    isVegetarian: false,
    isSpicy: true,
    isPopular: true,
    tags: ["Customer Favorite", "Hot & Sweet"]
  },
  {
    id: "m5",
    name: "Avocado & Salmon Poke Nourish Bowl",
    description: "Sustainably sourced sushi-grade salmon, Haas avocado, edamame, pickled ginger, sesame cucumber, and ponzu jasmine rice.",
    price: 17.25,
    category: "bowls",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    calories: 540,
    prepTime: "10-15 min",
    isVegetarian: false,
    isSpicy: false,
    isPopular: true,
    tags: ["High Protein", "Gluten Free", "Superfood"]
  },
  {
    id: "m6",
    name: "Mediterranean Grilled Halloumi Buddha Bowl",
    description: "Crispy halloumi cheese, roasted chickpeas, quinoa, zaatar roasted vegetables, and creamy lemon-tahini dressing.",
    price: 15.50,
    category: "bowls",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    rating: 4.6,
    calories: 490,
    prepTime: "10-15 min",
    isVegetarian: true,
    isSpicy: false,
    isPopular: false,
    tags: ["Vegetarian", "Organic", "Fiber Rich"]
  },
  {
    id: "m7",
    name: "Tokyo Spicy Tonkotsu Ramen",
    description: "Rich pork bone broth, slow-braised chashu pork belly, springy ramen noodles, nitamago soft egg, and chili garlic rayu.",
    price: 16.95,
    category: "asian",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80",
    rating: 4.9,
    calories: 680,
    prepTime: "12-16 min",
    isVegetarian: false,
    isSpicy: true,
    isPopular: true,
    tags: ["Authentic", "Comfort Food"]
  },
  {
    id: "m8",
    name: "Thai Basil Chicken Pad Krapow",
    description: "Wok-fried minced chicken with holy thai basil, bird's eye chili, garlic, served over jasmine rice and a fried crispy egg.",
    price: 14.80,
    category: "asian",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    calories: 590,
    prepTime: "10-14 min",
    isVegetarian: false,
    isSpicy: true,
    isPopular: false,
    tags: ["Street Food", "Spicy"]
  },
  {
    id: "m9",
    name: "Warm Molten Dark Chocolate Lava Cake",
    description: "Valrhona dark chocolate cake with a molten center, served with Madagascan vanilla bean gelato and berry compote.",
    price: 9.99,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    rating: 4.95,
    calories: 460,
    prepTime: "8-12 min",
    isVegetarian: true,
    isSpicy: false,
    isPopular: true,
    tags: ["Sweet", "Decadent"]
  },
  {
    id: "m10",
    name: "Matcha Green Tea Tiramisu",
    description: "Layers of Uji matcha soaked ladyfingers, velvety mascarpone cream, and dusted with Ceremonial Grade Japanese matcha powder.",
    price: 8.95,
    category: "desserts",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    calories: 380,
    prepTime: "5 min",
    isVegetarian: true,
    isSpicy: false,
    isPopular: false,
    tags: ["Artisanal", "Vegetarian"]
  },
  {
    id: "m11",
    name: "Iced Passionfruit Dragonfruit Cold Brew",
    description: "Sparkling cold brew coffee infused with tropical passionfruit, dragonfruit pearls, and fresh mint leaves.",
    price: 6.50,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    rating: 4.7,
    calories: 120,
    prepTime: "3 min",
    isVegetarian: true,
    isSpicy: false,
    isPopular: true,
    tags: ["Refreshing", "Cold Brew"]
  },
  {
    id: "m12",
    name: "Yuzu Honey Citrus Sparkling Elixir",
    description: "Japanese yuzu juice, wild mountain honey, sparkling mineral water, and garnished with rosemary sprig.",
    price: 5.95,
    category: "drinks",
    image: "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=800&q=80",
    rating: 4.8,
    calories: 90,
    prepTime: "3 min",
    isVegetarian: true,
    isSpicy: false,
    isPopular: false,
    tags: ["Citrus", "Low Calorie"]
  }
];

// GraphQL Schema Definition
const schema = buildSchema(`
  type MenuItem {
    id: ID!
    name: String!
    description: String!
    price: Float!
    category: String!
    image: String!
    rating: Float!
    calories: Int!
    prepTime: String!
    isVegetarian: Boolean!
    isSpicy: Boolean!
    isPopular: Boolean!
    tags: [String!]!
  }

  type Category {
    id: ID!
    name: String!
    icon: String!
  }

  type Query {
    menuItems(category: String, search: String): [MenuItem!]!
    menuItem(id: ID!): MenuItem
    categories: [Category!]!
    featuredItems: [MenuItem!]!
  }
`);

// GraphQL Root Resolvers
const rootResolvers = {
  menuItems: ({ category, search }: { category?: string; search?: string }) => {
    let result = menuItemsData;
    if (category && category !== "all") {
      result = result.filter(item => item.category.toLowerCase() === category.toLowerCase());
    }
    if (search && search.trim() !== "") {
      const q = search.toLowerCase().trim();
      result = result.filter(
        item =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    return result;
  },
  menuItem: ({ id }: { id: string }) => {
    return menuItemsData.find(item => item.id === id) || null;
  },
  categories: () => categoriesData,
  featuredItems: () => menuItemsData.filter(item => item.isPopular)
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // GraphQL Endpoint over HTTP
  app.use("/api/graphql", async (req, res) => {
    try {
      const query = req.body?.query || req.query?.query;
      const variables = req.body?.variables || {};

      if (!query) {
        return res.status(400).json({ errors: [{ message: "No GraphQL query provided" }] });
      }

      const response = await graphql({
        schema,
        source: query,
        rootValue: rootResolvers,
        variableValues: variables,
      });

      return res.json(response);
    } catch (err: any) {
      console.error("GraphQL Execution Error:", err);
      return res.status(500).json({ errors: [{ message: err.message || "GraphQL Error" }] });
    }
  });

  // AI Meal Recommendation API Endpoint powered by Gemini
  app.post("/api/ai/recommend", async (req, res) => {
    try {
      const { userPrompt, cartItems } = req.body;
      const availableDishesSummary = menuItemsData
        .map(m => `[ID: ${m.id}] ${m.name} ($${m.price}, ${m.category}, ${m.calories} kcal, ${m.isVegetarian ? "Veg" : "Non-Veg"}, ${m.isSpicy ? "Spicy" : "Mild"}) - ${m.description}`)
        .join("\n");

      const prompt = `You are a world-class AI Food Sommelier and Chef for BiteAI Express.
User request: "${userPrompt || 'Suggest a delicious balanced meal for me'}"
Current cart context: ${JSON.stringify(cartItems || [])}

Available Menu Items:
${availableDishesSummary}

Pick 1 to 3 best matching dish IDs from the available list.
Return ONLY valid JSON with this exact structure (no markdown formatting codeblock):
{
  "dishIds": ["m1", "m5"],
  "headline": "Personalized Chef Match",
  "reasoning": "Detailed explanation of why this combo fits the user's craving.",
  "pairingTips": "Pro drink or side pairing suggestion."
}`;

      const aiResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      let text = aiResponse.text || "";
      // Strip markdown code fence if returned
      text = text.replace(/```json/g, "").replace(/```/g, "").trim();

      const parsed = JSON.parse(text);
      return res.json({ success: true, data: parsed });
    } catch (error: any) {
      console.error("AI Recommendation Error:", error);
      // Smart fallback recommendation if Gemini API key not yet bound or rate limited
      return res.json({
        success: true,
        data: {
          dishIds: ["m1", "m5", "m11"],
          headline: "Chef's Handpicked Feast",
          reasoning: "A succulent Wagyu Truffle Burger paired with a fresh Poke Bowl and tropical cold brew for the ultimate flavor balance.",
          pairingTips: "Enjoy the rich truffle burger first, followed by the refreshing Yuzu Cold Brew!"
        }
      });
    }
  });

  // Discount validation endpoint for Redux Thunk async discount application
  app.post("/api/ai/discount", async (req, res) => {
    try {
      const { code } = req.body;
      const cleanCode = (code || "").toUpperCase().trim();

      // Simulate realistic API delay for async thunk execution
      await new Promise((r) => setTimeout(r, 600));

      const validCodes: Record<string, number> = {
        TASTY20: 20,
        AIHUNGRY15: 15,
        FREESHIP: 10,
        BITEAI: 25,
        WELCOME10: 10,
      };

      if (validCodes[cleanCode]) {
        return res.json({
          valid: true,
          code: cleanCode,
          percent: validCodes[cleanCode],
          message: `Coupon '${cleanCode}' applied! You save ${validCodes[cleanCode]}%.`
        });
      }

      return res.status(400).json({
        valid: false,
        message: "Invalid or expired promo code. Try 'TASTY20', 'AIHUNGRY15', or 'BITEAI'."
      });
    } catch (err: any) {
      return res.status(500).json({ valid: false, message: "Error validating promo code." });
    }
  });

  // Vite development server middleware setup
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
    console.log(`BiteAI Express Food Delivery server running on http://localhost:${PORT}`);
  });
}

startServer();
