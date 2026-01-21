"use client";

import { useState } from "react";

export default function Newsletter() {
    const [email, setEmail] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            setIsSubmitted(true);
            setEmail("");
        }
    };

    return (
        <section className="w-full bg-[#1a1a1a] py-20 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

            <div className="max-w-[800px] mx-auto px-4 md:px-6 text-center relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Join Our Newsletter
                </h2>
                <p className="text-gray-400 mb-8 max-w-lg mx-auto">
                    Subscribe to receive exclusive offers, new arrivals, and interior design inspiration delivered to your inbox.
                </p>

                {isSubmitted ? (
                    <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-6 max-w-md mx-auto">
                        <svg
                            className="w-12 h-12 text-amber-500 mx-auto mb-3"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <p className="text-white font-medium">Thank you for subscribing!</p>
                        <p className="text-gray-400 text-sm mt-1">Look out for exclusive offers in your inbox.</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                            className="flex-1 px-5 py-3 bg-white/10 border border-white/20 rounded-full text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-500 transition-colors duration-300"
                        />
                        <button
                            type="submit"
                            className="px-8 py-3 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-full transition-all duration-300 hover:scale-105 shadow-lg shadow-amber-500/20"
                        >
                            Subscribe
                        </button>
                    </form>
                )}

                <p className="text-gray-500 text-xs mt-6">
                    By subscribing, you agree to our Privacy Policy and consent to receive updates.
                </p>
            </div>
        </section>
    );
}
