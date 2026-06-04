import { z } from "zod";

export const registerSchema = z.object({
    body: z.object({
        name: z.string({
            required_error: "Name is required"
        }).trim().min(2, "Name must be at least 2 characters long"),
        email: z.string({
            required_error: "Email is required"
        }).trim().email("Invalid email format"),
        password: z.string({
            required_error: "Password is required"
        }).min(6, "Password must be at least 6 characters long"),
        role: z.enum(["candidate", "company"], {
            required_error: "Role is required",
            invalid_type_error: "Role must be either candidate or company"
        })
    })
});

export const loginSchema = z.object({
    body: z.object({
        email: z.string({
            required_error: "Email is required"
        }).trim().email("Invalid email format"),
        password: z.string({
            required_error: "Password is required"
        })
    })
});
