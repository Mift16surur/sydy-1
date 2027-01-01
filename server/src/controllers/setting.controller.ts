import type { Context } from "hono";
import { getPrisma } from "../lib/prisma";
import { validateBody } from "../middlewares/validator";
import { updateSettingSchema } from "../schemas/setting.schema";
import type { AppEnv } from "../types/bindings";

export async function getSettings(c: Context<AppEnv>) {
  const prisma = getPrisma(c.env);
  try {
    const settings = await prisma.siteSetting.findUnique({
      where: { id: "default" },
    });
    return c.json({ settings });
  } finally {
    await prisma.$disconnect();
  }
}

export async function updateSettings(c: Context<AppEnv>) {
  const { data, error } = await validateBody(c, updateSettingSchema);
  if (error) return error;

  const prisma = getPrisma(c.env);
  try {
    const existing = await prisma.siteSetting.findUnique({
      where: { id: "default" },
    });

    if (!existing) {
      return c.json({ error: "Site settings belum di-seed" }, 404);
    }

    const settings = await prisma.siteSetting.update({
      where: { id: "default" },
      data,
    });

    return c.json({ settings });
  } finally {
    await prisma.$disconnect();
  }
}

export async function getDashboardSummary(c: Context<AppEnv>) {
  const prisma = getPrisma(c.env);
  try {
    const [totalProjects, totalPackages, totalInquiries, newInquiries, recentInquiries] =
      await Promise.all([
        prisma.portfolioProject.count(),
        prisma.pricingPackage.count(),
        prisma.inquiry.count(),
        prisma.inquiry.count({ where: { status: "NEW" } }),
        prisma.inquiry.findMany({
          orderBy: { createdAt: "desc" },
          take: 5,
        }),
      ]);

    return c.json({
      stats: {
        totalProjects,
        totalPackages,
        totalInquiries,
        newInquiries,
      },
      recentInquiries,
    });
  } finally {
    await prisma.$disconnect();
  }
}
