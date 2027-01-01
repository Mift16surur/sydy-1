import type { Context } from "hono";
import type { ZodSchema } from "zod";

export async function validateBody<T>(
  c: Context,
  schema: ZodSchema<T>
): Promise<{ data: T; error: null } | { data: null; error: Response }> {
  let raw: unknown;
  try {
    raw = await c.req.json();
  } catch {
    return {
      data: null,
      error: c.json({ error: "Invalid JSON request body" }, 400),
    };
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return {
      data: null,
      error: c.json(
        {
          error: "Validasi gagal",
          details: parsed.error.flatten().fieldErrors,
        },
        400
      ),
    };
  }

  return { data: parsed.data, error: null };
}
