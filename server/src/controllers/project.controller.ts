import type { Context } from "hono";
import { getPrisma } from "../lib/prisma";
import { validateBody } from "../middlewares/validator";
import {
  createProjectSchema,
  updateProjectSchema,
} from "../schemas/project.schema";
import type { AppEnv } from "../types/bindings";

export async function listProjects(c: Context<AppEnv>) {
  const prisma = getPrisma(c.env);
  try {
    const projects = await prisma.portfolioProject.findMany({
      orderBy: { sortOrder: "asc" },
    });
    return c.json({ projects });
  } finally {
    await prisma.$disconnect();
  }
}

export async function createProject(c: Context<AppEnv>) {
  const { data, error } = await validateBody(c, createProjectSchema);
  if (error) return error;

  const prisma = getPrisma(c.env);
  try {
    const project = await prisma.portfolioProject.create({
      data,
    });
    return c.json({ project }, 201);
  } finally {
    await prisma.$disconnect();
  }
}

export async function updateProject(c: Context<AppEnv>) {
  const id = c.req.param("id");
  const { data, error } = await validateBody(c, updateProjectSchema);
  if (error) return error;

  const prisma = getPrisma(c.env);
  try {
    const project = await prisma.portfolioProject.update({
      where: { id },
      data,
    });
    return c.json({ project });
  } finally {
    await prisma.$disconnect();
  }
}

export async function deleteProject(c: Context<AppEnv>) {
  const id = c.req.param("id");
  const prisma = getPrisma(c.env);
  try {
    await prisma.portfolioProject.delete({ where: { id } });
    return c.json({ deleted: true });
  } finally {
    await prisma.$disconnect();
  }
}
