"use client";

import Image from "next/image";

const materials = [
    {
        id: 1,
        name: "Italian Leather",
        description: "Supple full-grain leather",
        image: "/leather_sphere.png",
    },
    {
        id: 2,
        name: "Walnut Wood",
        description: "Natural grain patterns",
        image: "/wood_sphere.png",
    },
    {
        id: 3,
        name: "Velvet Fabric",
        description: "Soft touch textiles",
        image: "/velvet_sphere.png",
    },
];

export default function ExperienceTexture() {
    return (
        <section className="w-full bg-linear-to-br from-[#1a3a4a] to-[#0d2633] py-20 overflow-hidden">
            <div className="max-w-[1200px] mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="text-white">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                            Experience the Texture
                        </h2>
                        <p className="text-white/70 text-lg mb-8 max-w-md">
                            Interactive models on 3D rotating models.
                            Immersive Showcases with 3D rotating touch,
                            fabric, and Metal Finishes.
                        </p>
                        <button className="group flex items-center gap-2 text-white font-medium hover:gap-4 transition-all duration-300">
                            Explore Materials
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-5 h-5 transition-transform group-hover:translate-x-1"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                            </svg>
                        </button>
                    </div>

                    {/* Right - Material Sphere Images */}
                    <div className="relative flex justify-center items-center gap-6 md:gap-10">
                        {materials.map((material) => (
                            <div
                                key={material.id}
                                className="group relative flex flex-col items-center"
                            >
                                {/* Sphere Image */}
                                <div className="relative w-28 h-28 md:w-40 md:h-40 rounded-full overflow-hidden shadow-2xl transform transition-all duration-500 group-hover:scale-110 group-hover:-translate-y-3">
                                    <Image
                                        src={material.image}
                                        alt={material.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                {/* Material name below */}
                                <div className="mt-4 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <p className="text-white font-medium text-sm">{material.name}</p>
                                    <p className="text-white/50 text-xs">{material.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
