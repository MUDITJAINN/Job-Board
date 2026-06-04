import { useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

const CandidateDashboard = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchApps = async () => {
        try {
            const res = await api.get("/applications/my-applications");
            setApplications(res.data);
        } catch (error) {
            toast.error("Failed to load applications");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApps();
    }, []);

    const withdrawApp = async (appId) => {
        if (!window.confirm("Are you sure you want to withdraw this application?")) return;
        try {
            await api.delete(`/applications/${appId}`);
            toast.success("Application withdrawn successfully");
            fetchApps();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to withdraw application");
        }
    };

    const acceptedCount = applications.filter((app) => app.status === "Accepted").length;
    const interviewCount = applications.filter((app) => app.status === "Interview").length;

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[50vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                    Candidate Dashboard
                </h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                    Track the status of your applications and manage your active career steps.
                </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
                <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-6 shadow-sm">
                    <p className="text-sm font-medium text-gray-500 dark:text-zinc-400">Applications Sent</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{applications.length}</p>
                </div>
                <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-6 shadow-sm">
                    <p className="text-sm font-medium text-gray-500 dark:text-zinc-400">Interviews Scheduled</p>
                    <p className="text-3xl font-bold text-purple-650 dark:text-purple-400 mt-2">{interviewCount}</p>
                </div>
                <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-6 shadow-sm">
                    <p className="text-sm font-medium text-gray-500 dark:text-zinc-400">Offers Accepted</p>
                    <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">{acceptedCount}</p>
                </div>
            </div>

            {applications.length === 0 ? (
                <div className="text-center py-16 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl">
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No applications yet</h3>
                    <p className="text-gray-500 dark:text-zinc-400 mb-6">
                        You haven't applied to any jobs yet. Check the listings to get started.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {applications.map((app) => (
                        <div
                            key={app._id}
                            className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl p-5 shadow-sm hover:shadow-md transition flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                        >
                            <div>
                                {app.jobId ? (
                                    <>
                                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                                            {app.jobId.title}
                                        </h3>
                                        <p className="text-sm font-semibold text-purple-600 dark:text-purple-400">
                                            {app.jobId.companyId?.name || "Premium Employer"}
                                        </p>
                                    </>
                                ) : (
                                    <h3 className="text-lg font-bold text-gray-400 dark:text-zinc-500 italic">
                                        [Position Deleted / No longer exists]
                                    </h3>
                                )}
                                <p className="text-xs text-gray-400 dark:text-zinc-500 mt-1">
                                    Applied on {new Date(app.createdAt).toLocaleDateString()}
                                </p>
                            </div>

                            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                                <span
                                    className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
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
                                <button
                                    onClick={() => withdrawApp(app._id)}
                                    className="px-3.5 py-1.5 text-xs font-semibold text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/20 rounded-lg border border-transparent hover:border-red-150 transition cursor-pointer"
                                >
                                    Withdraw
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CandidateDashboard;