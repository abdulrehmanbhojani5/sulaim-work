import { z } from "zod";
import { services } from "@/data/services";

const serviceSlugs = services.map((s) => s.slug) as [string, ...string[]];

export const appointmentSchema = z.object({
  patientName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .trim()
    .min(10, "Enter a valid phone number")
    .max(20, "Phone number is too long")
    .regex(/^[\d+\-\s()]+$/, "Phone number contains invalid characters"),
  email: z
    .string()
    .trim()
    .email("Enter a valid email")
    .optional()
    .or(z.literal("")),
  service: z.enum(serviceSlugs, {
    message: "Please select a dental service",
  }),
  preferredDate: z
    .string()
    .min(1, "Preferred date is required")
    .refine((val) => !Number.isNaN(Date.parse(val)), "Invalid date"),
  preferredTime: z.string().min(1, "Preferred time is required"),
  message: z.string().trim().max(1000, "Message is too long").optional(),
});

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .trim()
    .min(10, "Enter a valid phone number")
    .max(20, "Phone number is too long")
    .regex(/^[\d+\-\s()]+$/, "Phone number contains invalid characters"),
  email: z
    .string()
    .trim()
    .email("Enter a valid email")
    .optional()
    .or(z.literal("")),
  subject: z.string().trim().max(150).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message is too long"),
});

export const appointmentStatusSchema = z.object({
  status: z.enum(["pending", "confirmed", "cancelled", "completed"]),
  adminNotes: z.string().trim().max(1000).optional(),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
