import { z } from "zod";

export const createProjectSchema = z.object({
  slug: z.string().min(2, "Slug minimal 2 karakter"),
  title: z.string().min(2, "Judul proyek minimal 2 karakter"),
  category: z.string().min(2, "Kategori minimal 2 karakter"),
  shortDescription: z.string().min(5, "Deskripsi singkat minimal 5 karakter"),
  fullDescription: z.string().min(5, "Deskripsi lengkap minimal 5 karakter"),
  clientName: z.string().nullable().optional(),
  demoUrl: z.string().nullable().optional(),
  demoLabel: z.string().nullable().optional(),
  iconName: z.string().optional().default("globe"),
  accentColor: z.string().optional().default("blue"),
  isFeatured: z.boolean().optional().default(false),
  techStack: z.array(z.string()).default([]),
  highlights: z.array(z.string()).default([]),
  imageUrl: z.string().nullable().optional(),
  sortOrder: z.coerce.number().int().optional().default(0),
  isPublished: z.boolean().optional().default(true),
});

export const updateProjectSchema = createProjectSchema.partial();

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type UpdateProjectInput = z.infer<typeof updateProjectSchema>;
