import Application from "../models/Application.js";
import Job from "../models/Job.js";

export const applyJob = async (
    req,
    res
) => {
    try {
        const { jobId } = req.body;

        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        if (job.status === "closed") {
            return res.status(400).json({
                message: "Job closed",
            });
        }

        const existing =
            await Application.findOne({
                candidateId: req.user.id,
                jobId,
            });

        if (existing) {
            return res.status(400).json({
                message:
                    "Already applied to this job",
            });
        }

        const application =
            await Application.create({
                candidateId: req.user.id,
                jobId,
            });

        res.status(201).json(application);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const withdrawApplication =
    async (req, res) => {
        try {
            const application =
                await Application.findById(
                    req.params.id
                );

            if (!application) {
                return res.status(404).json({
                    message:
                        "Application not found",
                });
            }

            if (
                application.candidateId.toString() !==
                req.user.id
            ) {
                return res.status(403).json({
                    message: "Forbidden",
                });
            }

            await application.deleteOne();

            res.json({
                message:
                    "Application withdrawn",
            });
        } catch (error) {
            res.status(500).json({
                message: error.message,
            });
        }
    };

export const myApplications =
    async (req, res) => {
        try {
            const applications =
                await Application.find({
                    candidateId: req.user.id,
                })
                    .populate({
                        path: "jobId",
                        populate: {
                            path: "companyId",
                            select: "name email"
                        }
                    })
                    .sort("-createdAt");

            res.json(applications);
        } catch (error) {
            res.status(500).json({
                message: error.message,
            });
        }
    };

export const getApplicants =
    async (req, res) => {
        try {
            const job = await Job.findById(req.params.jobId);
            if (!job) {
                return res.status(404).json({
                    message: "Job not found",
                });
            }

            if (job.companyId.toString() !== req.user.id) {
                return res.status(403).json({
                    message: "Forbidden",
                });
            }

            const applications =
                await Application.find({
                    jobId: req.params.jobId,
                }).populate(
                    "candidateId",
                    "name email"
                );

            res.json(applications);
        } catch (error) {
            res.status(500).json({
                message: error.message,
            });
        }
    };

export const updateApplicationStatus =
    async (req, res) => {
        try {
            const application =
                await Application.findById(
                    req.params.id
                );

            if (!application) {
                return res.status(404).json({
                    message:
                        "Application not found",
                });
            }

            const job = await Job.findById(application.jobId);
            if (!job || job.companyId.toString() !== req.user.id) {
                return res.status(403).json({
                    message: "Forbidden",
                });
            }

            application.status =
                req.body.status;

            await application.save();

            res.json(application);
        } catch (error) {
            res.status(500).json({
                message: error.message,
            });
        }
    };