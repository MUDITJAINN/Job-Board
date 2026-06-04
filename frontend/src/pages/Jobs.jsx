import { useEffect, useState } from "react";
import api from "../api/axios";
import JobCard from "../components/JobCard";
import toast from "react-hot-toast";

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [keyword, setKeyword] = useState("");
    const [location, setLocation] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    // Temp inputs for submit handling
    const [searchVal, setSearchVal] = useState("");
    const [locVal, setLocVal] = useState("");

    const fetchJobs = async () => {
        setLoading(true);
        try {
            // Display only 'open' jobs for candidates/general viewing
            const res = await api.get("/jobs", {
                params: {
                    keyword,
                    location,
                    status: "open",
                    page,
                    limit: 6,
                },
            });
            setJobs(res.data.jobs);
            setTotalPages(res.data.pages);
        } catch (error) {
            toast.error("Failed to load jobs");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, [keyword, location, page]);

    const handleSearch = (e) => {
        e.preventDefault();
        setKeyword(searchVal);
        setLocation(locVal);
        setPage(1); // reset page to 1 on new search
    };

    const clearFilters = () => {
        setSearchVal("");
        setLocVal("");
        setKeyword("");
        setLocation("");
        setPage(1);
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="text-center max-w-xl mx-auto mb-10">
                <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
                    Find Your Next Career
                </h1>
                <p className="mt-4 text-lg text-gray-500 dark:text-zinc-400">
                    Discover exciting job listings posted by top employers.
                </p>
            </div>

            {/* Search Filters Bar */}
            <form
                onSubmit={handleSearch}
                className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-gray-100 dark:border-zinc-800 shadow-sm flex flex-col md:flex-row gap-4 mb-8"
            >
                <div className="flex-1">
                    <input
                        type="text"
                        placeholder="Search job titles or keywords..."
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-zinc-700 bg-transparent text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                        value={searchVal}
                        onChange={(e) => setSearchVal(e.target.value)}
                    />
                </div>
                <div className="md:w-64">
                    <input
                        type="text"
                        placeholder="Filter by location (e.g. Remote)"
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 dark:border-zinc-700 bg-transparent text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                        value={locVal}
                        onChange={(e) => setLocVal(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <button
                        type="submit"
                        className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-semibold shadow-sm transition flex-1 cursor-pointer"
                    >
                        Search
                    </button>
                    {(keyword || location) && (
                        <button
                            type="button"
                            onClick={clearFilters}
                            className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-750 text-gray-700 dark:text-zinc-300 rounded-lg text-sm font-medium transition cursor-pointer"
                        >
                            Clear
                        </button>
                    )}
                </div>
            </form>

            {loading ? (
                <div className="flex justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
                </div>
            ) : jobs.length === 0 ? (
                <div className="text-center py-16 bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-xl">
                    <p className="text-gray-500 dark:text-zinc-400">No jobs found matching your criteria.</p>
                </div>
            ) : (
                <>
                    {/* Jobs Grid */}
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {jobs.map((job) => (
                            <JobCard key={job._id} job={job} />
                        ))}
                    </div>

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                        <div className="flex justify-center items-center gap-4 mt-12">
                            <button
                                disabled={page === 1}
                                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                                className="px-4 py-2 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg text-sm font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800 disabled:opacity-50 transition cursor-pointer"
                            >
                                Previous
                            </button>
                            <span className="text-sm font-semibold text-gray-700 dark:text-zinc-300">
                                Page {page} of {totalPages}
                            </span>
                            <button
                                disabled={page === totalPages}
                                onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                                className="px-4 py-2 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg text-sm font-medium text-gray-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-800 disabled:opacity-50 transition cursor-pointer"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Jobs;