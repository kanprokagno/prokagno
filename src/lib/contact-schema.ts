import { z } from "zod";

export const contactSchema = z
  .object({
    name: z.string().trim().min(1).max(120),
    email: z.string().trim().email().max(254),
    subject: z.string().trim().max(160).optional(),
    message: z.string().trim().min(1).max(5000),
  })
  .strict();

export type ContactFormInput = z.infer<typeof contactSchema>;