"use client";

import Image from "next/image";

export default function Story() {
    return (
        <section className="w-full max-w-[1200px] mx-auto py-20 px-4 md:px-0 flex flex-col md:flex-row gap-10 items-center">
            <div className="relative w-full md:w-1/2 h-[400px] md:h-[600px] rounded-[20px] overflow-hidden">
                <Image
                    src="/story.png"
                    alt="Our Story"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/30" />
            </div>
            <div className="w-full md:w-1/2 md:pl-10">
                <span className="text-sm font-medium tracking-[0.2em] text-gray-500 uppercase block mb-4">
                    Our Story
                </span>
                <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                    Designed for the <br /> Modern Home
                </h2>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                    At Lundev, we believe that furniture is not just about functionality;
                    it's about creating an emotion. Our award-winning designs blend
                    timeless elegance with modern simplicity to create spaces that
                    inspire.
                </p>
                <button className="py-3 px-8 bg-white text-black font-medium rounded-full hover:bg-gray-200 transition-colors">
                    Read More
                </button>
            </div>
        </section>
    );
}
