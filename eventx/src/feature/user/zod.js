import { z } from "zod";

const userSchema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name cannot exceed 50 characters"),

  email: z.string().email("Invalid Email address"),

  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(50, "Password cannot exceed 50 characters"),

  phone: z.string().regex(/^[0-9]{10}$/, "Phone must be exactly 10 digits"),

  role: z.enum(["customer", "admin", "organizer", "staff"]).default("customer"),

  isVerified: z.boolean().default(false),

  isActive: z.enum(["active", "inactive", "disabled"]).default("active"),
});

export default userSchema;
