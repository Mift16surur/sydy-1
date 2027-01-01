import { Hono } from "hono";
import publicRoutes from "./public.routes";
import authRoutes from "./auth.routes";
import adminRoutes from "./admin.routes";
import type { AppEnv } from "../types/bindings";

const apiRoutes = new Hono<AppEnv>();

apiRoutes.route("/", publicRoutes);
apiRoutes.route("/auth", authRoutes);
apiRoutes.route("/admin", adminRoutes);

export default apiRoutes;
