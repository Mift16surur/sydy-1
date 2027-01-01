import { Hono } from "hono";
import { authMiddleware } from "../middlewares/auth";
import {
  getDashboardSummary,
  getSettings,
  updateSettings,
} from "../controllers/setting.controller";
import {
  createPackage,
  deletePackage,
  listPackages,
  updatePackage,
} from "../controllers/package.controller";
import {
  createProject,
  deleteProject,
  listProjects,
  updateProject,
} from "../controllers/project.controller";
import {
  deleteInquiry,
  listInquiries,
  updateInquiry,
} from "../controllers/inquiry.controller";
import type { AppEnv } from "../types/bindings";

const adminRoutes = new Hono<AppEnv>();

adminRoutes.use("*", authMiddleware);

adminRoutes.get("/summary", getDashboardSummary);

adminRoutes.get("/settings", getSettings);
adminRoutes.put("/settings", updateSettings);

adminRoutes.get("/packages", listPackages);
adminRoutes.post("/packages", createPackage);
adminRoutes.put("/packages/:id", updatePackage);
adminRoutes.delete("/packages/:id", deletePackage);

adminRoutes.get("/projects", listProjects);
adminRoutes.post("/projects", createProject);
adminRoutes.put("/projects/:id", updateProject);
adminRoutes.delete("/projects/:id", deleteProject);

adminRoutes.get("/inquiries", listInquiries);
adminRoutes.put("/inquiries/:id", updateInquiry);
adminRoutes.delete("/inquiries/:id", deleteInquiry);

export default adminRoutes;
