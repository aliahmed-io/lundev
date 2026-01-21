"use client";

import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

interface CollectionItem {
    id: number;
    image: string;
    title: string;
    category: string;
    size: "large" | "medium" | "small";
}

const collections: CollectionItem[] = [
    {
        id: 1,
        image: "/img1.png",
        title: "Home Office",
        category: "Workspace",
        size: "large",
    },
    {
        id: 2,
        image: "/img2.png",
        title: "Living Room",
        category: "Relaxation",
        size: "medium",
    },
    {
        id: 3,
        image: "/best1.png",
        title: "Antique Lighting",
        category: "Lighting",
        size: "small",
    },
    {
        id: 4,
        image: "/best2.png",
        title: "Artisanal Ceramics",
        category: "Decor",
        size: "small",
    },
    {
        id: 5,
        image: "/img3.png",
        title: "Premium Armchairs",
        category: "Seating",
        size: "medium",
    },
    {
        id: 6,
        image: "/img4.png",
        title: "Bedroom Collection",
        category: "Comfort",
        size: "small",
    },
];

export default function FeaturedCollections() {
    return (
        <section className="w-full bg-[#F5F3EF] py-20">
            <div className="max-w-[1200px] mx-auto px-4 md:px-6">
                {/* Section Header */}
                <ScrollReveal>
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-4">
                            Featured Collections
                        </h2>
                        <p className="text-gray-600 max-w-xl mx-auto">
                            Discover our curated selection of premium furniture pieces designed for modern living
                        </p>
                    </div>
                </ScrollReveal>

                {/* Collections Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4" style={{ gridTemplateRows: '250px 250px' }}>
                    {/* Large item - spans 2 cols 2 rows */}
                    <ScrollReveal delay={0.1} className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-3xl cursor-pointer h-[300px] md:h-auto shadow-xl hover:shadow-2xl hover-lift" data-cursor="explore">
                        <Image
                            src={collections[0].image}
                            alt={collections[0].title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-6 left-6 text-white">
                            <span className="text-sm uppercase tracking-wider opacity-80">
                                {collections[0].category}
                            </span>
                            <h3 className="text-2xl font-semibold mt-1">{collections[0].title}</h3>
                        </div>
                    </ScrollReveal>

                    {/* Medium item */}
                    <ScrollReveal delay={0.2} className="col-span-1 row-span-1 relative group overflow-hidden rounded-3xl cursor-pointer h-[250px] shadow-lg hover-lift" data-cursor="explore">
                        <Image
                            src={collections[1].image}
                            alt={collections[1].title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 text-white">
                            <span className="text-xs uppercase tracking-wider opacity-80">
                                {collections[1].category}
                            </span>
                            <h3 className="text-lg font-semibold mt-0.5">{collections[1].title}</h3>
                        </div>
                    </ScrollReveal>

                    {/* Small items */}
                    <ScrollReveal delay={0.3} className="col-span-1 row-span-1 relative group overflow-hidden rounded-3xl cursor-pointer h-[250px] shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <Image
                            src={collections[2].image}
                            alt={collections[2].title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 text-white">
                            <span className="text-xs uppercase tracking-wider opacity-80">
                                {collections[2].category}
                            </span>
                            <h3 className="text-lg font-semibold mt-0.5">{collections[2].title}</h3>
                        </div>
                    </ScrollReveal>

                    {/* Row 2 */}
                    <ScrollReveal delay={0.4} className="col-span-1 row-span-1 relative group overflow-hidden rounded-3xl cursor-pointer h-[250px] shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <Image
                            src={collections[3].image}
                            alt={collections[3].title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 text-white">
                            <span className="text-xs uppercase tracking-wider opacity-80">
                                {collections[3].category}
                            </span>
                            <h3 className="text-lg font-semibold mt-0.5">{collections[3].title}</h3>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.5} className="col-span-1 row-span-1 relative group overflow-hidden rounded-3xl cursor-pointer h-[250px] shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <Image
                            src={collections[4].image}
                            alt={collections[4].title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 text-white">
                            <span className="text-xs uppercase tracking-wider opacity-80">
                                {collections[4].category}
                            </span>
                            <h3 className="text-lg font-semibold mt-0.5">{collections[4].title}</h3>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
