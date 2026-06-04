import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },

        description: {
            type: String,
            required: true,
        },

        location: String,

        salary: Number,

        skills: [String],

        status: {
            type: String,
            enum: ["open", "closed"],
            default: "open",
        },

        companyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    { timestamps: true }
);

export default mongoose.model("Job", jobSchema);