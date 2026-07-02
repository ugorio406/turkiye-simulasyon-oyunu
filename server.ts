import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/city-info", async (req, res) => {
    try {
      const { cityName } = req.body;
      if (!cityName) {
        return res.status(400).json({ error: "City name is required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY is missing" });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Provide the latest real-world demographic, economic, and sociopolitical information about the city of ${cityName} in Turkey. Focus on population, key economic activities, and general political leaning/support levels based on recent historical elections. Also use Google Maps to find 2 notable landmarks or infrastructure projects. Return JSON only with this structure: { "population": "number/string", "economy": "description of main economic drivers", "politicalLeaning": "description of historical political support", "landmarks": ["landmark 1", "landmark 2"], "summary": "A 2 sentence summary of the city." }`,
        config: {
          responseMimeType: "application/json",
        },
      });

      const text = response.text || "{}";
      const data = JSON.parse(text);

      res.json(data);
    } catch (error: any) {
      console.error("Error fetching city info:", error);
      res.status(500).json({ error: error.message || "Failed to fetch city info" });
    }
  });

  // Vite middleware for development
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
