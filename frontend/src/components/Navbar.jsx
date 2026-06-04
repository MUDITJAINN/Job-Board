import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-gray-100 dark:border-zinc-800 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link
                            to="/"
                            className="text-xl font-bold tracking-tight text-purple-600 dark:text-purple-400 hover:text-purple-700 transition"
                        >
                            💼 JobBoard
                        </Link>
                    </div>

                    {/* Navigation Actions */}
                    <div className="flex items-center gap-4">
                        <Link
                            to="/"
                            className="text-sm font-medium text-gray-700 hover:text-purple-600 dark:text-zinc-300 dark:hover:text-purple-400 transition"
                        >
                            Browse Jobs
                        </Link>

                        {!user ? (
                            <div className="flex items-center gap-2">
                                <Link
                                    to="/login"
                                    className="px-3.5 py-2 text-sm font-medium text-gray-700 hover:text-purple-600 dark:text-zinc-300 dark:hover:text-purple-400 transition"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="px-3.5 py-2 text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-lg shadow-sm transition"
                                >
                                    Register
                                </Link>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                {user.role === "candidate" && (
                                    <Link
                                        to="/candidate"
                                        className="text-sm font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 transition"
                                    >
                                        Candidate Dashboard
                                    </Link>
                                )}

                                {user.role === "company" && (
                                    <Link
                                        to="/company"
                                        className="text-sm font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 transition"
                                    >
                                        Company Dashboard
                                    </Link>
                                )}

                                <span className="text-gray-300 dark:text-zinc-700">|</span>

                                <div className="text-right hidden sm:block">
                                    <div className="text-xs font-semibold text-gray-900 dark:text-white">
                                        {user.name}
                                    </div>
                                    <div className="text-[10px] text-gray-400 dark:text-zinc-500 capitalize">
                                        {user.role}
                                    </div>
                                </div>

                                <button
                                    onClick={logout}
                                    className="px-3 py-1.5 text-xs font-semibold text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 dark:text-red-400 dark:bg-red-950/20 dark:hover:bg-red-950/40 rounded-md transition cursor-pointer"
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;