import express from "express";

import auth from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { createJobSchema, updateJobSchema } from "../validations/job.validation.js";

import {
    createJob,
    getJobs,
    getJobById,
    updateJob,
    deleteJob,
    getMyJobs,
} from "../controllers/job.controller.js";

const router = express.Router();

router.get("/", getJobs);

router.get("/my-jobs",
    auth,
    authorize("company"),
    getMyJobs
);

router.get("/:id", getJobById);

router.post("/",
    auth,
    authorize("company"),
    validate(createJobSchema),
    createJob
);

router.put("/:id",
    auth,
    authorize("company"),
    validate(updateJobSchema),
    updateJob
);

router.delete("/:id",
    auth,
    authorize("company"),
    deleteJob
);

export default router;