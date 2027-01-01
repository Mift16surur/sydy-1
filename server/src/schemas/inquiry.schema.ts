import { z } from "zod";

export const createInquirySchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Format email tidak valid"),
  phone: z.string().min(8, "Nomor WhatsApp/Telepon minimal 8 digit"),
  company: z.string().nullable().optional(),
  packageName: z.string().nullable().optional(),
  message: z.string().min(5, "Pesan minimal 5 karakter"),
});

export const updateInquirySchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "IN_PROGRESS", "CLOSED"]).optional(),
  notes: z.string().nullable().optional(),
});

export type CreateInquiryInput = z.infer<typeof createInquirySchema>;
export type UpdateInquiryInput = z.infer<typeof updateInquirySchema>;
