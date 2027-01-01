import { Hono } from "hono";
import { loginAdmin, getMe } from "../controllers/auth.controller";
import { authMiddleware } from "../middlewares/auth";
import type { AppEnv } from "../types/bindings";

const authRoutes = new Hono<AppEnv>();

authRoutes.post("/login", loginAdmin);
authRoutes.get("/me", authMiddleware, getMe);

export default authRoutes;
