import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, { message: "name" }),
  email: z.string().trim().email({ message: "email" }),
  company: z.string().trim().optional(),
  message: z.string().trim().min(20, { message: "message" }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
