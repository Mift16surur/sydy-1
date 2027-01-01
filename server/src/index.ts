import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import apiRoutes from "./routes";
import type { AppEnv } from "./types/bindings";

const app = new Hono<AppEnv>();

app.use("*", logger());

app.use(
  "/api/*",
  cors({
    origin: (origin, c) => {
      const allowed = (c.env.CORS_ORIGIN || "http://localhost:3000")
        .split(",")
        .map((s: string) => s.trim());
      if (!origin) return allowed[0];
      if (
        allowed.includes("*") ||
        allowed.includes(origin) ||
        /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
      ) {
        return origin;
      }
      return allowed[0];
    },
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

app.get("/", (c) =>
  c.json({
    service: "SYDY API",
    status: "ok",
    timestamp: new Date().toISOString(),
  })
);

app.get("/health", (c) => c.json({ status: "healthy" }));

app.route("/api", apiRoutes);

app.notFound((c) => c.json({ error: "Endpoint tidak ditemukan" }, 404));

app.onError((err, c) => {
  console.error("[SYDY API Error]", err);
  return c.json(
    {
      error: "Terjadi kesalahan internal pada server",
      message: err.message,
    },
    500
  );
});

export default app;
