import { createMiddleware } from "hono/factory";
import { verifyAdminToken } from "../lib/jwt";
import type { AppEnv } from "../types/bindings";

export const authMiddleware = createMiddleware<AppEnv>(async (c, next) => {
  const authHeader = c.req.header("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return c.json({ error: "Unauthorized: Token tidak ditemukan" }, 401);
  }

  const token = authHeader.slice(7).trim();
  const secret = c.env.JWT_SECRET;
  if (!secret) {
    return c.json({ error: "Server configuration error: JWT_SECRET missing" }, 500);
  }

  try {
    const payload = await verifyAdminToken(token, secret);
    c.set("adminUser", {
      sub: String(payload.sub),
      email: String(payload.email),
      name: String(payload.name),
    });
    await next();
  } catch {
    return c.json({ error: "Unauthorized: Token tidak valid atau kedaluwarsa" }, 401);
  }
});
