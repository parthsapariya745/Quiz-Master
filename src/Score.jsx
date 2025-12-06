import { useContext } from "react";
import QuizContext from "../createContext";

const Score = () => {
    const { increaseScore } = useContext(QuizContext);

    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-purple-900 to-violet-900 text-white flex items-center justify-center px-4 py-12">
            <div className="w-full max-w-3xl">
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl md:text-5xl font-bold bg-linear-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                        Quiz Completed!
                    </h1>
                    <p className="text-xl text-gray-300 mt-3">Great job! Here's your result</p>
                </div>

                {/* Main Score Card */}
                <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
                    {/* Subtle gradient overlay */}
                    <div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent pointer-events-none" />

                    <div className="relative p-8 md:p-12">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
                            {/* Left: Big Score Circle */}
                            <div className="relative">
                                <div className="w-44 h-44 md:w-52 md:h-52 rounded-full bg-linear-to-tr from-purple-600 via-pink-500 to-rose-500 p-2 shadow-2xl">
                                    <div className="w-full h-full rounded-full bg-gray-900/90 backdrop-blur-sm border-4 border-white/20 flex flex-col items-center justify-center">
                                        <span className="text-6xl md:text-7xl font-extrabold">
                                            {increaseScore * 10}
                                        </span>
                                        <span className="text-2xl text-gray-400">%</span>
                                    </div>
                                </div>

                                {/* Trophy Icon */}
                                <div className="absolute -top-6 -right-6 bg-yellow-400 text-gray-900 rounded-full p-4 shadow-xl animate-pulse">
                                    <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2l2.9 6.2L21 9l-4.5 3.5L17.8 21 12 17.7 6.2 21l1.3-8.5L3 9l6.1-.8L12 2z"/>
                                    </svg>
                                </div>
                            </div>

                            {/* Right: Details */}
                            <div className="text-center md:text-left space-y-8">
                                <div>
                                    <p className="text-gray-400 text-lg">Your Final Score</p>
                                    <h2 className="text-5xl md:text-6xl font-bold mt-2">
                                        {increaseScore} <span className="text-3xl text-gray-400">/ 10</span>
                                    </h2>
                                </div>

                                <div className="flex flex-wrap justify-center gap-6">
                                    <div className="bg-green-500/20 border border-green-500/40 rounded-2xl p-6 text-center backdrop-blur-sm">
                                        <p className="text-green-400 text-sm font-medium uppercase tracking-wider">Correct</p>
                                        <p className="text-4xl font-bold text-green-300 mt-2">{increaseScore}</p>
                                    </div>
                                    <div className="bg-red-500/20 border border-red-500/40 rounded-2xl p-6 text-center backdrop-blur-sm">
                                        <p className="text-red-400 text-sm font-medium uppercase tracking-wider">Incorrect</p>
                                        <p className="text-4xl font-bold text-red-300 mt-2">{10 - increaseScore}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Button */}
                <div className="mt-10 text-center">
                    <button className="px-10 py-5 cursor-pointer rounded-2xl bg-linear-to-r from-pink-500 to-purple-600 text-white font-bold text-lg shadow-xl hover:shadow-pink-500/50 transform hover:scale-105 transition-all duration-300">
                        View Answers
                    </button>
                </div>
            </div>
        </div>
    );
};
export default Score;