import type { Context } from "hono";
import { getPrisma } from "../lib/prisma";
import { validateBody } from "../middlewares/validator";
import {
  createPackageSchema,
  updatePackageSchema,
} from "../schemas/package.schema";
import type { AppEnv } from "../types/bindings";

export async function listPackages(c: Context<AppEnv>) {
  const prisma = getPrisma(c.env);
  try {
    const packages = await prisma.pricingPackage.findMany({
      orderBy: { sortOrder: "asc" },
    });
    return c.json({ packages });
  } finally {
    await prisma.$disconnect();
  }
}

export async function createPackage(c: Context<AppEnv>) {
  const { data, error } = await validateBody(c, createPackageSchema);
  if (error) return error;

  const prisma = getPrisma(c.env);
  try {
    const created = await prisma.pricingPackage.create({
      data,
    });
    return c.json({ package: created }, 201);
  } finally {
    await prisma.$disconnect();
  }
}

export async function updatePackage(c: Context<AppEnv>) {
  const id = c.req.param("id");
  const { data, error } = await validateBody(c, updatePackageSchema);
  if (error) return error;

  const prisma = getPrisma(c.env);
  try {
    const updated = await prisma.pricingPackage.update({
      where: { id },
      data,
    });
    return c.json({ package: updated });
  } finally {
    await prisma.$disconnect();
  }
}

export async function deletePackage(c: Context<AppEnv>) {
  const id = c.req.param("id");
  const prisma = getPrisma(c.env);
  try {
    await prisma.pricingPackage.delete({ where: { id } });
    return c.json({ deleted: true });
  } finally {
    await prisma.$disconnect();
  }
}
