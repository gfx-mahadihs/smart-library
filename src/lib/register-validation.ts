import { z } from "zod";

const optionalId = z
  .string()
  .trim()
  .max(40)
  .refine((v) => !v || /^[A-Za-z0-9-]+$/.test(v), "Use letters, numbers and dashes only")
  .optional()
  .default("");

export const registerSchema = z
  .object({
    role: z.enum(["student", "faculty"]).default("student"),
    fullName: z.string().trim().min(2, "Enter your full name").max(120),
    studentId: optionalId,
    phone: z
      .string()
      .trim()
      .max(24)
      .refine((v) => !v || /^[+0-9\s()-]{6,24}$/.test(v), "Enter a valid mobile number")
      .optional()
      .default(""),
    department: z.string().trim().max(80).optional().default(""),
    academicInfo: z.string().trim().max(120).optional().default(""),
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

export const adminRegisterSchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name").max(120),
    email: z.string().trim().email("Enter a valid email address").max(255),
    phone: z
      .string()
      .trim()
      .min(6, "Mobile contact number is required")
      .max(24)
      .regex(/^[+0-9\s()-]{6,24}$/, "Enter a valid mobile number"),
    employeeId: optionalId,
    designation: z.string().trim().max(80).optional().default(""),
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
