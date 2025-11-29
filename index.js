// Unsplash Image Search Application
// Similar to Google Images

const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Unsplash API Configuration
// Get your free API key at: https://unsplash.com/developers
const UNSPLASH_ACCESS_KEY = "WDZXyjTg9uBEzoFnmoQGRrRWOfgtRZ3Oy9_gTFskX9g";

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// API endpoint to search images
app.get("/api/search", async (req, res) => {
  const { query, page = 1, per_page = 30 } = req.query;

  if (!query) {
    return res.status(400).json({ error: "Query parameter is required" });
  }

  try {
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
        query
      )}&page=${page}&per_page=${per_page}`,
      {
        headers: {
          Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Unsplash API error: ${response.status}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error fetching images:", error);
    res.status(500).json({ error: "Failed to fetch images from Unsplash" });
  }
});

// API endpoint to get random photos
app.get("/api/random", async (req, res) => {
  const { count = 30 } = req.query;

  try {
    const response = await fetch(
      `https://api.unsplash.com/photos/random?count=${count}`,
      {
        headers: {
          Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Unsplash API error: ${response.status}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error fetching random images:", error);
    res.status(500).json({ error: "Failed to fetch random images" });
  }
});

// Serve the main HTML page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`🖼️  Unsplash Image Search running at http://localhost:${PORT}`);
  console.log(`📝 Don't forget to add your Unsplash API key!`);
});
