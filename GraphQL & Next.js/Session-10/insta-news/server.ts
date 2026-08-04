import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { executeGraphQLQuery } from "./src/graphql/schema.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // GraphQL API Endpoint
  app.all("/graphql", async (req, res) => {
    let query = req.body?.query;
    let variables = req.body?.variables;

    if (req.method === "GET") {
      query = req.query.query as string;
      if (req.query.variables) {
        try {
          variables = JSON.parse(req.query.variables as string);
        } catch (e) {
          // ignore
        }
      }
    }

    if (!query) {
      return res.status(400).json({ errors: [{ message: "Must provide a GraphQL query in body or query string." }] });
    }

    try {
      const result = await executeGraphQLQuery(query, variables);
      return res.json(result);
    } catch (err: any) {
      return res.status(500).json({ errors: [{ message: err?.message || "Internal GraphQL Execution Error" }] });
    }
  });

  // AI Article Summarization Endpoint using Gemini API
  app.post("/api/summarize", async (req, res) => {
    const { title, content, author } = req.body;

    if (!content) {
      return res.status(400).json({ error: "Post content is required for summarization." });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
        const ai = new GoogleGenAI({ apiKey });
        const prompt = `You are a concise, sharp news editor. Summarize the following news post in EXACTLY 2 to 3 sentences. Be objective and focus on the main breakthrough or takeaway.

Article Title: ${title || "Untitled"}
Author: ${author || "Staff"}
Content: ${content}`;

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: prompt,
        });

        const summaryText = response.text?.trim() || "No summary could be generated.";
        return res.json({ summary: summaryText });
      } else {
        // Fallback smart summary when key is not set
        const sentences = content.match(/[^.!?]+[.!?]+/g) || [content];
        const summaryText = sentences.slice(0, 3).join(" ").trim() || content;
        return res.json({
          summary: summaryText,
          notice: "Summarized with smart text analysis (Configure GEMINI_API_KEY in Secrets for live Gemini model generation)."
        });
      }
    } catch (error: any) {
      console.error("AI Summarizer Error:", error);
      return res.status(500).json({ error: error?.message || "Failed to generate AI summary." });
    }
  });

  // Vite middleware / static files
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
    console.log(`Insta-News server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
