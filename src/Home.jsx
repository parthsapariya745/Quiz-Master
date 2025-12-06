import { Link } from "react-router-dom";
import Footer from "./Footer";

const Home = () => {
    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-purple-900 to-violet-900 text-white flex flex-col">
            {/* Main Content */}
            <main className="flex-1 flex items-center justify-center px-6 py-16">
                <div className="max-w-4xl w-full text-center space-y-12">

                    {/* Hero Section */}
                    <div className="space-y-7">
                        {/* Logo Icon */}
                        <div className="flex justify-center">
                            <div className="relative">
                                <div className="absolute inset-0 bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 blur-xl opacity-70 animate-pulse"></div>
                                <div className="relative w-28 h-28 bg-linear-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-purple-500/50 border border-white/20">
                                    <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5"
                                            d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5a4 4 0 100-8 4 4 0 000 8z" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Title */}
                        <div>
                            <h1 className="text-6xl md:text-7xl font-extrabold bg-linear-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight">
                                Quiz Master
                            </h1>
                            <p className="mt-4 text-xl md:text-2xl text-gray-300 font-light">
                                Challenge Your Mind. Master Your Knowledge.
                            </p>
                        </div>

                        {/* Description */}
                        <p className="max-w-2xl mx-auto text-lg text-gray-400 leading-relaxed">
                            Ready to test your skills? Dive into a fast-paced, exciting quiz with 10 challenging questions designed to push your limits.
                        </p>
                    </div>

                    {/* Start Button - Ab compact aur attractive */}
                    <Link to="/Quiz" className="block">
                        <button className="relative group px-10 py-5 rounded-2xl font-bold text-lg bg-linear-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-xl shadow-purple-600/40 transform transition-all hover:scale-105 hover:shadow-2xl active:scale-95 overflow-hidden">
                            <span className="relative z-10 flex items-center gap-3">
                                Start Quiz Now
                                <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </span>
                            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </button>
                    </Link>

                    {/* Stats Cards - Ab compact aur mobile-friendly */}
                    <div className="flex justify-center items-center gap-5 flex-wrap">
                        <div className="flex flex-col items-center">
                            <div className="p-5 rounded-2xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                                <span className="text-2xl font-extrabold text-white">10</span>
                            </div>
                            <p className="text-gray-400 text-xs mt-2 font-medium">Questions</p>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="p-5 rounded-2xl bg-linear-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
                                <span className="text-2xl font-extrabold text-white">5m</span>
                            </div>
                            <p className="text-gray-400 text-xs mt-2 font-medium">Duration</p>
                        </div>

                        <div className="flex flex-col items-center">
                            <div className="p-5 rounded-2xl bg-linear-to-br from-pink-500 to-rose-600 flex items-center justify-center shadow-lg shadow-pink-500/30">
                                <span className="text-xl font-extrabold text-white">Hard</span>
                            </div>
                            <p className="text-gray-400 text-xs mt-2 font-medium">Difficulty</p>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};
export default Home;