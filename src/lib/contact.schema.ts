
import { z } from "zod";

const phoneRegex = /^[+()\-.\s\d]{7,20}$/;

export const contactSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be at most 100 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .optional()
    .refine(
      (val) => !val || phoneRegex.test(val),
      "Please enter a valid phone number"
    ),
  subject: z
    .string()
    .min(3, "Subject must be at least 3 characters")
    .max(150, "Subject must be at most 150 characters"),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be at most 2000 characters"),
consent: z
  .boolean()
  .refine((val) => val === true, {
    message: "You must consent to being contacted",
  }),

});


export type ContactFormData = z.infer<typeof contactSchema>;