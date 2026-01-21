"use client";

import { motion } from "framer-motion";

export default function SocialProofBadge() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.5 }}
            className="fixed bottom-8 left-8 z-40 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-lg max-w-[280px] hidden md:block"
        >
            <div className="flex items-center gap-3">
                {/* Avatar stack */}
                <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="w-8 h-8 rounded-full bg-amber-500/80 border-2 border-white/20 flex items-center justify-center text-white text-xs font-bold"
                        >
                            {String.fromCharCode(64 + i)}
                        </div>
                    ))}
                </div>
                <div className="flex-1">
                    <div className="flex items-center gap-1 mb-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <svg
                                key={star}
                                className="w-3 h-3 text-amber-400 fill-current"
                                viewBox="0 0 20 20"
                            >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                    </div>
                    <p className="text-white/80 text-xs">
                        <span className="font-semibold text-white">500+</span> 5-star reviews
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
