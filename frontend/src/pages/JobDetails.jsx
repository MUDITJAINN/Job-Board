import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const JobDetails = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [job, setJob] = useState(null);
    const [hasApplied, setHasApplied] = useState(false);
    const [checkingApplication, setCheckingApplication] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const fetchJob = async () => {
        try {
            const res = await api.get(`/jobs/${id}`);
            setJob(res.data);
        } catch (error) {
            toast.error("Failed to load job details");
        }
    };

    const checkExistingApplication = async () => {
        if (user && user.role === "candidate") {
            setCheckingApplication(true);
            try {
                const res = await api.get("/applications/my-applications");
                const applied = res.data.some((app) => app.jobId?._id === id || app.jobId === id);
                setHasApplied(applied);
            } catch (error) {
                console.error("Error checking applications", error);
            } finally {
                setCheckingApplication(false);
            }
        }
    };

    useEffect(() => {
        fetchJob();
        checkExistingApplication();
    }, [id, user]);

    const applyJob = async () => {
        setSubmitting(true);
        try {
            await api.post("/applications", { jobId: id });
            toast.success("Applied Successfully!");
            setHasApplied(true);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to apply");
        } finally {
            setSubmitting(false);
        }
    };

    if (!job) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <Link
                to="/"
                className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-purple-600 dark:text-zinc-400 dark:hover:text-purple-400 mb-6 transition"
            >
                ← Back to Jobs
            </Link>

            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl p-6 md:p-8 shadow-sm">
                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 dark:border-zinc-800 pb-6 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                            {job.title}
                        </h1>
                        <p className="text-purple-600 dark:text-purple-400 font-semibold mt-1">
                            {job.companyId?.name || "Premium Employer"}
                        </p>
                    </div>
                    <div>
                        <span
                            className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                                job.status === "open"
                                    ? "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400"
                                    : "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400"
                            }`}
                        >
                            {job.status === "open" ? "Active" : "Closed"}
                        </span>
                    </div>
                </div>

                {/* Job Metadata */}
                <div className="grid grid-cols-2 gap-4 mb-8 bg-gray-50 dark:bg-zinc-800/40 p-4 rounded-xl">
                    <div>
                        <span className="block text-xs text-gray-400 dark:text-zinc-500">LOCATION</span>
                        <span className="font-semibold text-gray-700 dark:text-zinc-350">{job.location || "Remote"}</span>
                    </div>
                    <div>
                        <span className="block text-xs text-gray-400 dark:text-zinc-500">SALARY</span>
                        <span className="font-semibold text-gray-700 dark:text-zinc-350">
                            {job.salary ? `₹${job.salary.toLocaleString()} / year` : "Negotiable"}
                        </span>
                    </div>
                </div>

                {/* Description */}
                <div className="space-y-4 mb-8">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Job Description</h3>
                    <p className="text-gray-600 dark:text-zinc-300 leading-relaxed whitespace-pre-line">
                        {job.description}
                    </p>
                </div>

                {/* CTA Action Buttons */}
                <div className="border-t border-gray-100 dark:border-zinc-800 pt-6 flex justify-end">
                    {!user ? (
                        <Link
                            to="/login"
                            className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-semibold shadow-sm transition"
                        >
                            Log in to Apply
                        </Link>
                    ) : user.role === "candidate" ? (
                        job.status === "closed" ? (
                            <button
                                disabled
                                className="px-6 py-2.5 bg-gray-100 text-gray-400 dark:bg-zinc-800 dark:text-zinc-650 rounded-lg text-sm font-semibold cursor-not-allowed"
                            >
                                Job Closed
                            </button>
                        ) : hasApplied ? (
                            <button
                                disabled
                                className="px-6 py-2.5 bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-400 rounded-lg text-sm font-semibold cursor-not-allowed"
                            >
                                ✓ Applied
                            </button>
                        ) : (
                            <button
                                onClick={applyJob}
                                disabled={submitting || checkingApplication}
                                className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-semibold shadow-sm transition cursor-pointer disabled:opacity-50"
                            >
                                {submitting ? "Applying..." : "Apply Now"}
                            </button>
                        )
                    ) : (
                        <p className="text-xs text-gray-400 dark:text-zinc-500 italic">
                            Logged in as a Company user. Candidate profile required to apply.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default JobDetails;