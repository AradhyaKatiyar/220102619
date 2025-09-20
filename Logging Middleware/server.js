import express from "express";
import cors from "cors";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// URL Shortener in-memory store
const store = {};

// Logging middleware function
const LOG_URL = "http://localhost:5000/internal-log"; // logging middleware endpoint
const logEvent = async (level, packageName, message) => {
  try {
    await axios.post(LOG_URL, {
      stack: "backend",
      level,
      package: packageName,
      message,
    });
  } catch (err) {
    console.error("❌ Logging failed:", err.message);
  }
};

// Generate random short code
function generateShortCode(length = 6) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < length; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

// POST /api/shorten - accept multiple URLs
app.post("/api/shorten", async (req, res) => {
  const { urls } = req.body; // expect [{ originalUrl, validity, customCode }, ...]
  if (!urls || !Array.isArray(urls) || urls.length === 0) {
    await logEvent("error", "handler", "Missing URLs in request");
    return res.status(400).json({ error: "Missing URLs" });
  }

  const results = [];

  for (const u of urls) {
    const originalUrl = u.originalUrl;
    if (!originalUrl) continue;

    // Use customCode if provided, else generate random
    let code = u.customCode || generateShortCode();
    // Ensure uniqueness
    while (store[code]) {
      code = generateShortCode();
    }

    // Expiry: default 30 minutes
    const validity = u.validity || 30;
    const expiry = new Date(Date.now() + validity * 60 * 1000).toISOString();

    store[code] = {
      originalUrl,
      shortCode: code,
      expiry,
      clicks: [],
      createdAt: new Date().toISOString(),
    };

    results.push({
      originalUrl,
      shortUrl: `http://localhost:3000/${code}`,
      expiry,
    });

    await logEvent("info", "handler", `Created short link ${code} for ${originalUrl}`);
  }

  res.json(results);
});

// GET /api/stats - return all short URLs
app.get("/api/stats", async (req, res) => {
  const all = Object.values(store).map((u) => ({
    originalUrl: u.originalUrl,
    shortUrl: `http://localhost:3000/${u.shortCode}`,
    createdAt: u.createdAt,
    expiry: u.expiry,
    clicks: u.clicks,
  }));
  await logEvent("info", "handler", "Stats requested");
  res.json(all);
});

// GET /:shortCode - redirect to original URL
app.get("/:shortCode", async (req, res) => {
  const { shortCode } = req.params;
  const record = store[shortCode];
  if (!record) {
    await logEvent("warn", "handler", `Invalid short code access: ${shortCode}`);
    return res.status(404).send("Short URL not found");
  }

  // Track click
  record.clicks.push({ timestamp: new Date().toISOString() });
  await logEvent("info", "handler", `Redirecting ${shortCode} → ${record.originalUrl}`);
  res.redirect(record.originalUrl);
});

const PORT = 5001; // Different from logging middleware port
app.listen(PORT, () => {
  console.log(`✅ URL Shortener backend running at http://localhost:${PORT}`);
});
