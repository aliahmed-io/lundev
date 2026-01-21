"use client";

import Image from "next/image";

const designers = [
    {
        id: 1,
        name: "Michael Williams",
        role: "Lead Designer",
        specialty: "Modern Minimalism",
        image: "/best1.png",
    },
    {
        id: 2,
        name: "Bernado J. Hofflin",
        role: "Interior Architect",
        specialty: "Scandinavian Design",
        image: "/best2.png",
    },
    {
        id: 3,
        name: "Sandra Benitez",
        role: "Creative Director",
        specialty: "Contemporary Art",
        image: "/best3.png",
    },
    {
        id: 4,
        name: "Schön Design",
        role: "Design Studio",
        specialty: "Luxury Interiors",
        image: "/story.png",
    },
];

export default function DesignerShowcase() {
    return (
        <section className="w-full bg-[#1a1a1a] py-20">
            <div className="max-w-[1200px] mx-auto px-4 md:px-6">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Designer Showcase
                    </h2>
                    <p className="text-gray-400 max-w-xl mx-auto">
                        Meet the visionaries behind our exclusive furniture collections
                    </p>
                </div>

                {/* Designers Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {designers.map((designer) => (
                        <div
                            key={designer.id}
                            className="group relative overflow-hidden rounded-2xl cursor-pointer"
                        >
                            {/* Image */}
                            <div className="relative h-80 w-full overflow-hidden">
                                <Image
                                    src={designer.image}
                                    alt={designer.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />
                            </div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 right-0 p-5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-white font-semibold text-lg">{designer.name}</h3>
                                <p className="text-amber-400 text-sm">{designer.role}</p>
                                <p className="text-gray-400 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    {designer.specialty}
                                </p>
                            </div>

                            {/* Border glow on hover */}
                            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-amber-500/30 transition-colors duration-300" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
