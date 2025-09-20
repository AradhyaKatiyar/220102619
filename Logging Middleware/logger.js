import fs from "fs-extra";
import path from "path";
import axios from "axios";
import { fileURLToPath } from "url";
import { getAuthToken } from "./auth.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const logFile = path.join(__dirname, "logs", "requests.log");

fs.ensureFileSync(logFile);

/**
 * Reusable log function
 * @param {string} stack - "backend" or "frontend"
 * @param {string} level - "debug" | "info" | "warn" | "error" | "fatal"
 * @param {string} pkg - valid package depending on stack
 * @param {string} message - detailed message
 */
export async function Log(stack, level, pkg, message) {
  const logEntry = {
    timestamp: new Date().toISOString(),
    stack,
    level,
    package: pkg,
    message
  };

  // Write to local file
  await fs.appendFile(logFile, JSON.stringify(logEntry) + "\n");

  // Send to remote evaluation service
  try {
    const token = await getAuthToken();
    await axios.post(
      `${process.env.EVAL_BASE_URL}/logs`,
      {
        stack,
        level,
        package: pkg,
        message
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  } catch (err) {
    console.error("❌ Failed to send log to remote:", err.message);
  }
}

// Express middleware that logs every request
export function loggingMiddleware(req, res, next) {
  const msg = `${req.method} ${req.originalUrl}`;
  Log("backend", "info", "middleware", msg);
  next();
}
