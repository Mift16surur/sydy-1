import { z } from "zod";

const packageFeatureSchema = z.object({
  label: z.string().min(1),
  detail: z.string().optional(),
});

export const createPackageSchema = z.object({
  name: z.string().min(2, "Nama paket minimal 2 karakter"),
  slug: z.string().min(2, "Slug minimal 2 karakter"),
  description: z.string().min(5, "Deskripsi minimal 5 karakter"),
  price: z.coerce.number().int().nonnegative(),
  pricePrefix: z.string().nullable().optional(),
  renewalPrice: z.coerce.number().int().nonnegative().nullable().optional(),
  renewalText: z.string().nullable().optional(),
  isPopular: z.boolean().optional().default(false),
  badgeText: z.string().nullable().optional(),
  ctaText: z.string().optional().default("Pilih Paket"),
  features: z.array(packageFeatureSchema).default([]),
  sortOrder: z.coerce.number().int().optional().default(0),
  isActive: z.boolean().optional().default(true),
});

export const updatePackageSchema = createPackageSchema.partial();

export type CreatePackageInput = z.infer<typeof createPackageSchema>;
export type UpdatePackageInput = z.infer<typeof updatePackageSchema>;
