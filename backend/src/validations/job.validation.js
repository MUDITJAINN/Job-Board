import { z } from "zod";

export const createJobSchema = z.object({
    body: z.object({
        title: z.string({
            required_error: "Title is required"
        }).trim().min(3, "Title must be at least 3 characters long"),
        description: z.string({
            required_error: "Description is required"
        }).trim().min(10, "Description must be at least 10 characters long"),
        location: z.string().trim().optional(),
        salary: z.preprocess(
            (val) => (val === "" || val === undefined ? undefined : Number(val)),
            z.number({ invalid_type_error: "Salary must be a number" }).positive("Salary must be positive").optional()
        ),
        skills: z.array(z.string()).optional(),
        status: z.enum(["open", "closed"]).optional()
    })
});

export const updateJobSchema = z.object({
    body: z.object({
        title: z.string().trim().min(3, "Title must be at least 3 characters long").optional(),
        description: z.string().trim().min(10, "Description must be at least 10 characters long").optional(),
        location: z.string().trim().optional(),
        salary: z.preprocess(
            (val) => (val === "" || val === undefined ? undefined : Number(val)),
            z.number({ invalid_type_error: "Salary must be a number" }).positive("Salary must be positive").optional()
        ),
        skills: z.array(z.string()).optional(),
        status: z.enum(["open", "closed"]).optional()
    })
});
