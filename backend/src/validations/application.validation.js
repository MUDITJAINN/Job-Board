import { z } from "zod";

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const applyJobSchema = z.object({
    body: z.object({
        jobId: z.string({
            required_error: "Job ID is required"
        }).regex(objectIdRegex, "Invalid Job ID format")
    })
});

export const updateApplicationStatusSchema = z.object({
    body: z.object({
        status: z.enum(["Applied", "Under Review", "Interview", "Accepted", "Rejected"], {
            required_error: "Status is required",
            invalid_type_error: "Invalid application status value"
        })
    })
});
