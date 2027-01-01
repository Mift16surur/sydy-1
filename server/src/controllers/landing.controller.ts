import type { Context } from "hono";
import { getPrisma } from "../lib/prisma";
import type { AppEnv } from "../types/bindings";

export async function getLandingData(c: Context<AppEnv>) {
  const prisma = getPrisma(c.env);
  try {
    const [settings, packages, projects] = await Promise.all([
      prisma.siteSetting.findUnique({ where: { id: "default" } }),
      prisma.pricingPackage.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
      }),
      prisma.portfolioProject.findMany({
        where: { isPublished: true },
        orderBy: { sortOrder: "asc" },
      }),
    ]);

    return c.json({
      settings,
      packages,
      projects,
    });
  } finally {
    await prisma.$disconnect();
  }
}

export async function getProjectBySlug(c: Context<AppEnv>) {
  const slug = c.req.param("slug");
  const prisma = getPrisma(c.env);
  try {
    const project = await prisma.portfolioProject.findUnique({
      where: { slug },
    });

    if (!project || !project.isPublished) {
      return c.json({ error: "Proyek tidak ditemukan" }, 404);
    }

    const related = await prisma.portfolioProject.findMany({
      where: {
        isPublished: true,
        slug: { not: slug },
      },
      orderBy: { sortOrder: "asc" },
      take: 3,
    });

    return c.json({ project, related });
  } finally {
    await prisma.$disconnect();
  }
}
