import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
    {
        candidateId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        jobId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Job",
            required: true,
        },

        status: {
            type: String,
            enum: [
                "Applied",
                "Under Review",
                "Interview",
                "Rejected",
                "Accepted",
            ],
            default: "Applied",
        },
    },
    { timestamps: true }
);

applicationSchema.index(
    { candidateId: 1, jobId: 1 },
    { unique: true }
);

export default mongoose.model(
    "Application",
    applicationSchema
);