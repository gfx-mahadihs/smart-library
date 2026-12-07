import { z } from "zod";

export const registerSchema = z
  .object({
    role: z.enum(["student", "faculty"]).default("student"),
    fullName: z.string().trim().min(2, "Enter your full name").max(120),
    studentId: z
      .string()
      .trim()
      .max(40)
      .refine((v) => !v || /^[A-Za-z0-9-]+$/.test(v), "Use letters, numbers and dashes only")
      .optional()
      .default(""),
    email: z.string().trim().email("Enter a valid email address").max(255),
    password: z
      .string()
      .min(8, "Use at least 8 characters")
      .regex(/[A-Za-z]/, "Include at least one letter")
      .regex(/[0-9]/, "Include at least one number"),
    confirmPassword: z.string(),
  })
  .refine((value) => value.password === value.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });
