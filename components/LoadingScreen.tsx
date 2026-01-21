"use client";

import { motion } from "framer-motion";

export default function LoadingScreen() {
    return (
        <div className="fixed inset-0 z-[9999] bg-[#010101] flex flex-col items-center justify-center">
            {/* Animated Couch SVG */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-8"
            >
                <svg
                    width="120"
                    height="80"
                    viewBox="0 0 120 80"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-amber-500"
                >
                    {/* Couch base */}
                    <motion.path
                        d="M10 55 L10 65 L110 65 L110 55"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    />
                    {/* Couch seat */}
                    <motion.path
                        d="M15 55 L15 45 L105 45 L105 55"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1, delay: 0.4 }}
                    />
                    {/* Couch back */}
                    <motion.path
                        d="M20 45 L20 25 C20 20 25 15 35 15 L85 15 C95 15 100 20 100 25 L100 45"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.2, delay: 0.6 }}
                    />
                    {/* Left armrest */}
                    <motion.path
                        d="M15 45 L5 45 L5 35 C5 30 8 28 15 28 L15 45"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    />
                    {/* Right armrest */}
                    <motion.path
                        d="M105 45 L115 45 L115 35 C115 30 112 28 105 28 L105 45"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    />
                    {/* Legs */}
                    <motion.path
                        d="M20 65 L20 75"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.3, delay: 1.2 }}
                    />
                    <motion.path
                        d="M100 65 L100 75"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.3, delay: 1.2 }}
                    />
                </svg>
            </motion.div>

            {/* Text */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1 }}
                className="text-center"
            >
                <h2 className="text-white text-xl font-light tracking-wide mb-2">
                    Get Comfy
                </h2>
                <p className="text-gray-500 text-sm">
                    Preparing something beautiful...
                </p>
            </motion.div>

            {/* Loading indicator - bottom right */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 right-8 flex items-center gap-2"
            >
                <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                        <motion.div
                            key={i}
                            className="w-1.5 h-1.5 bg-amber-500 rounded-full"
                            animate={{
                                scale: [1, 1.5, 1],
                                opacity: [0.5, 1, 0.5],
                            }}
                            transition={{
                                duration: 1,
                                repeat: Infinity,
                                delay: i * 0.2,
                            }}
                        />
                    ))}
                </div>
                <span className="text-gray-600 text-xs uppercase tracking-widest">Loading</span>
            </motion.div>

            {/* Brand name - bottom left */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-8"
            >
                <span className="text-white text-sm font-bold tracking-wider">Lundev</span>
            </motion.div>
        </div>
    );
}
