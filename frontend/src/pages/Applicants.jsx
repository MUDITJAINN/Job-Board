import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

const Applicants = () => {
    const { jobId } = useParams();
    const [applicants, setApplicants] = useState([]);
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchJobDetails = async () => {
        try {
            const res = await api.get(`/jobs/${jobId}`);
            setJob(res.data);
        } catch (error) {
            console.error("Failed to load job details", error);
        }
    };

    const fetchApplicants = async () => {
        try {
            const res = await api.get(`/applications/applicants/${jobId}`);
            setApplicants(res.data);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to load applicants");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobDetails();
        fetchApplicants();
    }, [jobId]);

    const updateStatus = async (id, status) => {
        try {
            await api.patch(`/applications/${id}/status`, { status });
            toast.success(`Status updated to ${status}`);
            fetchApplicants();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update status");
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <Link
                to="/company"
                className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-purple-600 dark:text-zinc-400 dark:hover:text-purple-400 mb-6 transition"
            >
                ← Back to Company Dashboard
            </Link>

            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Job Applicants
                </h1>
                {job && (
                    <p className="text-gray-500 dark:text-zinc-400 mt-1">
                        Reviewing candidates for the <span className="font-semibold text-purple-600 dark:text-purple-400">{job.title}</span> listing.
                    </p>
                )}
            </div>

            {applicants.length === 0 ? (
                <div className="text-center py-16 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl">
                    <p className="text-gray-500 dark:text-zinc-400">No applicants have applied to this job yet.</p>
                </div>
            ) : (
                <div className="grid gap-6">
                    {applicants.map((app) => (
                        <div
                            key={app._id}
                            className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-6 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-md transition-shadow"
                        >
                            <div>
                                <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                                    {app.candidateId?.name}
                                </h4>
                                <p className="text-sm text-gray-500 dark:text-zinc-400 mt-0.5">
                                    {app.candidateId?.email}
                                </p>
                                <div className="mt-3 flex items-center gap-2">
                                    <span className="text-xs text-gray-400 dark:text-zinc-500">Current Status:</span>
                                    <span
                                        className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                                            app.status === "Accepted"
                                                ? "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400"
                                                : app.status === "Rejected"
                                                ? "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400"
                                                : app.status === "Interview"
                                                ? "bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400"
                                                : app.status === "Under Review"
                                                ? "bg-yellow-50 text-yellow-750 dark:bg-yellow-950/30 dark:text-yellow-400"
                                                : "bg-gray-100 text-gray-700 dark:bg-zinc-800 dark:text-zinc-350"
                                        }`}
                                    >
                                        {app.status}
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
                                <label className="text-xs font-semibold text-gray-500 dark:text-zinc-400">
                                    Update Status
                                </label>
                                <select
                                    value={app.status}
                                    onChange={(e) => updateStatus(app._id, e.target.value)}
                                    className="px-3 py-2 text-sm border border-gray-250 dark:border-zinc-700 rounded-lg bg-transparent text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-zinc-900 cursor-pointer"
                                >
                                    <option value="Applied">Applied</option>
                                    <option value="Under Review">Under Review</option>
                                    <option value="Interview">Interview</option>
                                    <option value="Accepted">Accepted</option>
                                    <option value="Rejected">Rejected</option>
                                </select>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Applicants;