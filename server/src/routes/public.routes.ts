import { Hono } from "hono";
import { getLandingData, getProjectBySlug } from "../controllers/landing.controller";
import { createInquiry } from "../controllers/inquiry.controller";
import type { AppEnv } from "../types/bindings";

const publicRoutes = new Hono<AppEnv>();

publicRoutes.get("/landing", getLandingData);
publicRoutes.get("/projects/:slug", getProjectBySlug);
publicRoutes.post("/inquiries", createInquiry);

export default publicRoutes;
