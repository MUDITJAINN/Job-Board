import Job from "../models/Job.js";

export const createJob = async (req, res) => {
    try {
        const job = await Job.create({
            ...req.body,
            companyId: req.user.id,
        });

        res.status(201).json(job);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const getJobs = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const keyword = req.query.keyword || "";
        const location = req.query.location || "";
        const status = req.query.status || "";

        const query = {};

        if (keyword) {
            query.$or = [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } },
            ];
        }

        if (location) {
            query.location = { $regex: location, $options: "i" };
        }

        if (status) {
            query.status = status;
        }

        const jobs = await Job.find(query)
            .populate("companyId", "name email")
            .skip((page - 1) * limit)
            .limit(limit)
            .sort("-createdAt");

        const total = await Job.countDocuments(query);

        res.json({
            jobs,
            page,
            pages: Math.ceil(total / limit),
            total,
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const getJobById = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id)
            .populate("companyId", "name email");

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        res.json(job);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const updateJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        if (
            job.companyId.toString() !==
            req.user.id
        ) {
            return res.status(403).json({
                message: "Forbidden",
            });
        }

        const updatedJob = await Job.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
            }
        );

        res.json(updatedJob);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found",
            });
        }

        if (
            job.companyId.toString() !==
            req.user.id
        ) {
            return res.status(403).json({
                message: "Forbidden",
            });
        }

        await job.deleteOne();

        res.json({
            message: "Job deleted",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

export const getMyJobs = async (req, res) => {
    try {
        const jobs = await Job.find({
            companyId: req.user.id,
        });

        res.json(jobs);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};