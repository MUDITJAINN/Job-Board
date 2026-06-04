import { Link } from "react-router-dom";

const JobCard = ({ job }) => {
    return (
        <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full">
            <div>
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-1 mb-1">
                    {job.title}
                </h3>
                {/* Company Name */}
                <div className="text-sm font-semibold text-purple-600 dark:text-purple-400 mb-4">
                    {job.companyId?.name || "Premium Employer"}
                </div>
                {/* Meta details */}
                <div className="space-y-2 mb-6">
                    <div className="flex items-center text-sm text-gray-500 dark:text-zinc-400">
                        <span className="mr-2">📍</span>
                        {job.location || "Remote"}
                    </div>
                    <div className="flex items-center text-sm text-gray-500 dark:text-zinc-400 font-medium">
                        <span className="mr-2">💵</span>
                        {job.salary ? `₹${job.salary.toLocaleString()} / year` : "Salary Negotiable"}
                    </div>
                </div>
            </div>

            {/* Action */}
            <Link
                to={`/jobs/${job._id}`}
                className="w-full inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 dark:text-purple-300 dark:bg-purple-950/20 dark:hover:bg-purple-950/40 rounded-xl transition duration-150"
            >
                View Details
            </Link>
        </div>
    );
};

export default JobCard;