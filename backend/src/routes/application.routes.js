import express from "express";

import auth from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { applyJobSchema, updateApplicationStatusSchema } from "../validations/application.validation.js";

import {
    applyJob,
    withdrawApplication,
    myApplications,
    getApplicants,
    updateApplicationStatus,
} from "../controllers/application.controller.js";

const router = express.Router();

router.post("/",
    auth,
    authorize("candidate"),
    validate(applyJobSchema),
    applyJob
);

router.get("/my-applications",
    auth,
    authorize("candidate"),
    myApplications
);

router.delete("/:id",
    auth,
    authorize("candidate"),
    withdrawApplication
);

router.get("/applicants/:jobId",
    auth,
    authorize("company"),
    getApplicants
);

router.patch("/:id/status",
    auth,
    authorize("company"),
    validate(updateApplicationStatusSchema),
    updateApplicationStatus
);

export default router;