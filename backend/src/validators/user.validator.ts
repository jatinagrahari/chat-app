import * as z from "zod";

export const registerUserSchema = z.object({
  userName: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username must be at most 20 characters")
    .regex(/^[a-z0-9_]+$/, "Only letters, numbers and underscores allowed"),

  email: z.string().trim().toLowerCase().pipe(z.email("Invalid email address")),

  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(50, "Full name must be at most 50 characters"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(64, "Password must be at most 64 characters"),
});

export const loginUserSchema = z.object({
  identifier: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Username or email is required"),
  password: z.string().min(1, "Password is required"),
});
