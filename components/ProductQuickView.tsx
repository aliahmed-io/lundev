"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

interface Product {
    id: number;
    name: string;
    price: string;
    image: string;
    category: string;
    description?: string;
}

interface ProductQuickViewProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function ProductQuickView({ product, isOpen, onClose }: ProductQuickViewProps) {
    const [selectedColor, setSelectedColor] = useState(0);
    const colors = ["#8B4513", "#2C1810", "#D4A574", "#4A4A4A"];

    if (!product) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-[900px] md:max-h-[600px] bg-white rounded-3xl overflow-hidden z-[101] shadow-2xl"
                    >
                        <div className="grid md:grid-cols-2 h-full">
                            {/* Image side */}
                            <div className="relative h-64 md:h-full bg-[#F5F3EF]">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover"
                                />
                                {/* Category badge */}
                                <span className="absolute top-4 left-4 px-3 py-1 bg-black/80 text-white text-xs uppercase tracking-wider rounded-full">
                                    {product.category}
                                </span>
                            </div>

                            {/* Content side */}
                            <div className="p-8 flex flex-col">
                                {/* Close button */}
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>

                                <div className="flex-1">
                                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                                        {product.name}
                                    </h2>
                                    <p className="text-2xl font-semibold text-amber-600 mb-4">
                                        {product.price}
                                    </p>
                                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                        {product.description || "Crafted with premium materials and exceptional attention to detail. This piece brings both comfort and elegance to any living space."}
                                    </p>

                                    {/* Color options */}
                                    <div className="mb-6">
                                        <p className="text-sm font-medium text-gray-900 mb-3">Color</p>
                                        <div className="flex gap-3">
                                            {colors.map((color, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => setSelectedColor(index)}
                                                    className={`w-8 h-8 rounded-full transition-transform ${selectedColor === index ? "ring-2 ring-offset-2 ring-amber-500 scale-110" : ""
                                                        }`}
                                                    style={{ backgroundColor: color }}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    {/* Features */}
                                    <div className="flex gap-4 text-xs text-gray-500 mb-6">
                                        <span className="flex items-center gap-1">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                                            </svg>
                                            Free Shipping
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                            </svg>
                                            30-Day Returns
                                        </span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-3">
                                    <button className="flex-1 py-3 bg-amber-500 hover:bg-amber-600 text-white font-medium rounded-full transition-colors">
                                        Add to Cart
                                    </button>
                                    <button className="w-12 h-12 border-2 border-gray-200 hover:border-amber-500 rounded-full flex items-center justify-center transition-colors">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
