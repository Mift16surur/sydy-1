import type { Context } from "hono";
import { getPrisma } from "../lib/prisma";
import { validateBody } from "../middlewares/validator";
import {
  createInquirySchema,
  updateInquirySchema,
} from "../schemas/inquiry.schema";
import type { AppEnv } from "../types/bindings";

export async function createInquiry(c: Context<AppEnv>) {
  const { data, error } = await validateBody(c, createInquirySchema);
  if (error) return error;

  const prisma = getPrisma(c.env);
  try {
    const inquiry = await prisma.inquiry.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company ?? null,
        packageName: data.packageName ?? null,
        message: data.message,
      },
    });
    return c.json({ inquiry, message: "Pesan konsultasi berhasil dikirim" }, 201);
  } finally {
    await prisma.$disconnect();
  }
}

export async function listInquiries(c: Context<AppEnv>) {
  const prisma = getPrisma(c.env);
  try {
    const inquiries = await prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" },
    });
    return c.json({ inquiries });
  } finally {
    await prisma.$disconnect();
  }
}

export async function updateInquiry(c: Context<AppEnv>) {
  const id = c.req.param("id");
  const { data, error } = await validateBody(c, updateInquirySchema);
  if (error) return error;

  const prisma = getPrisma(c.env);
  try {
    const inquiry = await prisma.inquiry.update({
      where: { id },
      data,
    });
    return c.json({ inquiry });
  } finally {
    await prisma.$disconnect();
  }
}

export async function deleteInquiry(c: Context<AppEnv>) {
  const id = c.req.param("id");
  const prisma = getPrisma(c.env);
  try {
    await prisma.inquiry.delete({ where: { id } });
    return c.json({ deleted: true });
  } finally {
    await prisma.$disconnect();
  }
}
