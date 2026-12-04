import express, { NextFunction, Request, Response } from "express";
import compression from "compression";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { getAiClient } from "./server/geminiProxy";
import { registerGeminiRoutes } from "./server/geminiRoutes";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === "production";

const ALLOWED_ORIGINS = new Set([
  "https://careeros-1329.ai.studio",
  ...(process.env.APP_URL && process.env.APP_URL !== "MY_APP_URL"
    ? [process.env.APP_URL]
    : []),
  `http://localhost:${PORT}`,
  `http://127.0.0.1:${PORT}`,
]);

async function startServer() {
  const app = express();
  app.set("trust proxy", 1);

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: IS_PRODUCTION ? ["'self'"] : ["'self'", "'unsafe-inline'"],
          styleSrc: [
            "'self'",
            "'unsafe-inline'",
            "https://fonts.googleapis.com",
          ],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          imgSrc: ["'self'", "data:"],
          connectSrc: IS_PRODUCTION ? ["'self'"] : ["'self'", "ws:", "wss:"],
          frameAncestors: ["'none'"],
          baseUri: ["'self'"],
          formAction: ["'self'"],
        },
      },
      strictTransportSecurity: {
        maxAge: 31536000,
        includeSubDomains: true,
      },
      xFrameOptions: { action: "deny" },
      referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    })
  );

  app.use((_req, res, next) => {
    res.setHeader(
      "Permissions-Policy",
      "camera=(), microphone=(), geolocation=(), payment=()"
    );
    next();
  });

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || ALLOWED_ORIGINS.has(origin)) {
          callback(null, true);
        } else {
          callback(new Error("Origin not allowed by CORS policy"));
        }
      },
      credentials: false,
    })
  );

  app.use(compression());
  app.use(express.json({ limit: "64kb" }));

  const geminiLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 20,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({
        error:
          "Too many AI requests from this IP. Please wait up to 60 seconds and retry.",
      });
    },
  });

  app.use("/api/gemini", geminiLimiter);

  app.get("/api/health", (_req: Request, res: Response) => {
    res.setHeader("Cache-Control", "no-store");
    return res.json({
      ok: true,
      geminiConfigured: Boolean(getAiClient()),
      timestamp: new Date().toISOString(),
    });
  });

  registerGeminiRoutes(app);

  // Vite dev middleware vs static production serving
  if (!IS_PRODUCTION) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(
      "/assets",
      express.static(path.join(distPath, "assets"), {
        maxAge: "1y",
        immutable: true,
      })
    );
    app.use(
      express.static(distPath, {
        index: false,
        maxAge: "1d",
      })
    );
    app.get("*", (_req, res) => {
      res.setHeader("Cache-Control", "no-cache");
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    if (err.message.includes("CORS")) {
      return res.status(403).json({ error: err.message });
    }
    return res.status(500).json({ error: "Internal server error" });
  });

  return app;
}

export async function createApp() {
  return await startServer();
}

if (process.env.NODE_ENV !== "test" && !process.env.VITEST) {
  startServer().then((app) => {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`CareerOS server running on http://0.0.0.0:${PORT}`);
    });
  });
}
