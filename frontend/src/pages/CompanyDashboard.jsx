import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import toast from "react-hot-toast";

const CompanyDashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMyJobs = async () => {
        try {
            const res = await api.get("/jobs/my-jobs");
            setJobs(res.data);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to fetch jobs");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyJobs();
    }, []);

    const toggleStatus = async (jobId, currentStatus) => {
        const newStatus = currentStatus === "open" ? "closed" : "open";
        try {
            await api.put(`/jobs/${jobId}`, { status: newStatus });
            toast.success(`Job status updated to ${newStatus}`);
            fetchMyJobs();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to update status");
        }
    };

    const deleteJob = async (jobId) => {
        if (!window.confirm("Are you sure you want to delete this job?")) return;
        try {
            await api.delete(`/jobs/${jobId}`);
            toast.success("Job deleted successfully");
            fetchMyJobs();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to delete job");
        }
    };

    const openJobs = jobs.filter((j) => j.status === "open").length;

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                        Company Dashboard
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Manage your job listings and review incoming applications.
                    </p>
                </div>
                <Link
                    to="/company/create-job"
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 shadow-md hover:shadow-lg transition-all duration-200"
                >
                    + Post a New Job
                </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-6 shadow-sm">
                    <p className="text-sm font-medium text-gray-500 dark:text-zinc-400">Total Postings</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{jobs.length}</p>
                </div>
                <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-6 shadow-sm">
                    <p className="text-sm font-medium text-gray-500 dark:text-zinc-400">Active Listings</p>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">{openJobs}</p>
                </div>
                <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-6 shadow-sm">
                    <p className="text-sm font-medium text-gray-500 dark:text-zinc-400">Closed Listings</p>
                    <p className="text-3xl font-bold text-red-500 dark:text-red-400 mt-2">{jobs.length - openJobs}</p>
                </div>
            </div>

            {jobs.length === 0 ? (
                <div className="text-center py-16 bg-white dark:bg-zinc-900 rounded-xl border border-gray-100 dark:border-zinc-800 shadow-sm">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No jobs listed yet</h3>
                    <p className="text-gray-500 dark:text-zinc-400 mb-6 max-w-sm mx-auto">
                        Get started by publishing your first job listing to find candidates.
                    </p>
                    <Link
                        to="/company/create-job"
                        className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 transition"
                    >
                        Create Job
                    </Link>
                </div>
            ) : (
                <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-100 dark:border-zinc-800 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-100 dark:divide-zinc-800">
                            <thead className="bg-gray-50 dark:bg-zinc-800/50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-zinc-400">
                                        Job Role
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-zinc-400">
                                        Location
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-zinc-400">
                                        Salary
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-zinc-400">
                                        Status
                                    </th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-zinc-400">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
                                {jobs.map((job) => (
                                    <tr key={job._id} className="hover:bg-gray-50/50 dark:hover:bg-zinc-800/30 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="font-semibold text-gray-900 dark:text-white">
                                                {job.title}
                                            </div>
                                            <div className="text-xs text-gray-400 dark:text-zinc-500 mt-0.5">
                                                Posted on {new Date(job.createdAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-zinc-300">
                                            {job.location || "Remote"}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-zinc-300">
                                            {job.salary ? `₹${job.salary.toLocaleString()}` : "N/A"}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span
                                                className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                                                    job.status === "open"
                                                        ? "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400"
                                                        : "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400"
                                                }`}
                                            >
                                                {job.status === "open" ? "Active" : "Closed"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex justify-end gap-3">
                                                <Link
                                                    to={`/company/applicants/${job._id}`}
                                                    className="inline-flex items-center px-3 py-1.5 rounded-md text-xs font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 dark:text-purple-300 dark:bg-purple-950/30 dark:hover:bg-purple-950/50 transition"
                                                >
                                                    Applicants
                                                </Link>
                                                <button
                                                    onClick={() => toggleStatus(job._id, job.status)}
                                                    className={`inline-flex items-center px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                                                        job.status === "open"
                                                            ? "text-orange-700 bg-orange-50 hover:bg-orange-100 dark:text-orange-300 dark:bg-orange-950/30 dark:hover:bg-orange-950/50"
                                                            : "text-green-700 bg-green-50 hover:bg-green-100 dark:text-green-300 dark:bg-green-950/30 dark:hover:bg-green-950/50"
                                                    }`}
                                                >
                                                    {job.status === "open" ? "Close Listing" : "Reopen Listing"}
                                                </button>
                                                <button
                                                    onClick={() => deleteJob(job._id)}
                                                    className="inline-flex items-center px-3 py-1.5 rounded-md text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 dark:text-red-300 dark:bg-red-950/30 dark:hover:bg-red-950/50 transition cursor-pointer"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CompanyDashboard;
