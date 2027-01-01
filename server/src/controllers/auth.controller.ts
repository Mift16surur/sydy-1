import type { Context } from "hono";
import bcrypt from "bcryptjs";
import { getPrisma } from "../lib/prisma";
import { signAdminToken } from "../lib/jwt";
import { validateBody } from "../middlewares/validator";
import { loginSchema } from "../schemas/auth.schema";
import type { AppEnv } from "../types/bindings";

export async function loginAdmin(c: Context<AppEnv>) {
  const { data, error } = await validateBody(c, loginSchema);
  if (error) return error;

  const prisma = getPrisma(c.env);
  try {
    const admin = await prisma.adminUser.findUnique({
      where: { email: data.email.toLowerCase() },
    });

    if (!admin) {
      return c.json({ error: "Email atau password salah" }, 401);
    }

    const valid = await bcrypt.compare(data.password, admin.passwordHash);
    if (!valid) {
      return c.json({ error: "Email atau password salah" }, 401);
    }

    const token = await signAdminToken(
      { sub: admin.id, email: admin.email, name: admin.name },
      c.env.JWT_SECRET
    );

    return c.json({
      token,
      user: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
      },
    });
  } finally {
    await prisma.$disconnect();
  }
}

export async function getMe(c: Context<AppEnv>) {
  const user = c.get("adminUser");
  return c.json({ user });
}
