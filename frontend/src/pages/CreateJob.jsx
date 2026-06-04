import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import toast from "react-hot-toast";

const CreateJob = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        title: "",
        description: "",
        location: "",
        salary: "",
        skills: "",
    });
    const [submitting, setSubmitting] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        if (!form.title || !form.description) {
            toast.error("Title and Description are required");
            return;
        }
        if (form.description.length < 10) {
            toast.error("Description must be at least 10 characters long");
            return;
        }

        setSubmitting(true);
        try {
            // Prepare request body, parsing skills list and salary number
            const body = {
                title: form.title,
                description: form.description,
                location: form.location || undefined,
                salary: form.salary ? Number(form.salary) : undefined,
                skills: form.skills ? form.skills.split(",").map((s) => s.trim()).filter(Boolean) : [],
            };

            await api.post("/jobs", body);
            toast.success("Job posted successfully!");
            navigate("/company");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to post job");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="max-w-xl mx-auto px-4 py-8">
            <Link
                to="/company"
                className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-purple-600 dark:text-zinc-400 dark:hover:text-purple-400 mb-6 transition"
            >
                ← Back to Dashboard
            </Link>

            <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl p-6 md:p-8 shadow-sm">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Post a New Job</h2>
                    <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
                        Fill in the details below to publish your opening and start accepting applications.
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-zinc-300 mb-1">
                            Job Title *
                        </label>
                        <input
                            type="text"
                            required
                            className="appearance-none block w-full px-3 py-2.5 border border-gray-300 dark:border-zinc-700 placeholder-gray-400 dark:placeholder-zinc-550 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 sm:text-sm bg-transparent"
                            placeholder="e.g. Senior React Developer"
                            value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-zinc-300 mb-1">
                            Description * (Min. 10 chars)
                        </label>
                        <textarea
                            rows="5"
                            required
                            className="appearance-none block w-full px-3 py-2.5 border border-gray-300 dark:border-zinc-700 placeholder-gray-400 dark:placeholder-zinc-550 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 sm:text-sm bg-transparent"
                            placeholder="Provide a detailed description of the role, responsibilities, and qualifications..."
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 dark:text-zinc-300 mb-1">
                                Location
                            </label>
                            <input
                                type="text"
                                className="appearance-none block w-full px-3 py-2.5 border border-gray-300 dark:border-zinc-700 placeholder-gray-400 dark:placeholder-zinc-550 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 sm:text-sm bg-transparent"
                                placeholder="e.g. Remote / New Delhi"
                                value={form.location}
                                onChange={(e) => setForm({ ...form, location: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 dark:text-zinc-300 mb-1">
                                Salary (₹ / year)
                            </label>
                            <input
                                type="number"
                                className="appearance-none block w-full px-3 py-2.5 border border-gray-300 dark:border-zinc-700 placeholder-gray-400 dark:placeholder-zinc-550 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 sm:text-sm bg-transparent"
                                placeholder="e.g. 1200000"
                                value={form.salary}
                                onChange={(e) => setForm({ ...form, salary: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-gray-700 dark:text-zinc-300 mb-1">
                            Skills Required (Comma separated)
                        </label>
                        <input
                            type="text"
                            className="appearance-none block w-full px-3 py-2.5 border border-gray-300 dark:border-zinc-700 placeholder-gray-400 dark:placeholder-zinc-550 text-gray-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 sm:text-sm bg-transparent"
                            placeholder="e.g. React, Node.js, TailwindCSS"
                            value={form.skills}
                            onChange={(e) => setForm({ ...form, skills: e.target.value })}
                        />
                    </div>

                    <div className="pt-4 border-t border-gray-100 dark:border-zinc-800 flex justify-end">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-semibold shadow-sm transition disabled:opacity-50 cursor-pointer"
                        >
                            {submitting ? "Posting Job..." : "Publish Job"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateJob;