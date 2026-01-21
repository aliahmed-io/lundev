"use client";

import Image from "next/image";
import { useEffect, useState, useRef, useCallback } from "react";

interface SliderItem {
    id: number;
    image: string;
    title: string;
    category: string;
    description: string;
}

const sliderItems: SliderItem[] = [
    {
        id: 1,
        image: "/img1.png",
        category: "Design",
        title: "Luxury Armchair",
        description:
            "Experience the epitome of comfort and style with our award-winning luxury armchair. Crafted with premium leather and a modern minimal design.",
    },
    {
        id: 2,
        image: "/img2.png",
        category: "Interior",
        title: "Sleek Modern Sofa",
        description:
            "",
    },
    {
        id: 3,
        image: "/img3.png",
        category: "Furniture",
        title: "Walnut Coffee Table",
        description:
            "Add a touch of warmth to your room with this mid-century modern walnut coffee table. A perfect blend of functionality and artistic design.",
    },
    {
        id: 4,
        image: "/img4.png",
        category: "Lighting",
        title: "Gold Pendant Light",
        description:
            "",
    },
    {
        id: 5,
        image: "/img5.png",
        category: "Dining",
        title: "Velvet Dining Chair",
        description:
            "Dine in style with our designer velvet green chair. Gold legs and dramatic rim lighting make this a centerpiece for any dining room.",
    },
];

export default function HeroSlider() {
    const [itemActive, setItemActive] = useState(0);
    const countItem = sliderItems.length;
    const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

    const onNext = useCallback(() => {
        setItemActive((prev) => (prev >= countItem - 1 ? 0 : prev + 1));
    }, [countItem]);

    const startAutoPlay = useCallback(() => {
        if (autoPlayRef.current) clearInterval(autoPlayRef.current);
        autoPlayRef.current = setInterval(() => {
            onNext();
        }, 5000);
    }, [onNext]);

    useEffect(() => {
        startAutoPlay();
        return () => {
            if (autoPlayRef.current) clearInterval(autoPlayRef.current);
        };
    }, [startAutoPlay]);

    const onPrev = () => {
        setItemActive((prev) => (prev <= 0 ? countItem - 1 : prev - 1));
    };

    const onThumbnailClick = (index: number) => {
        setItemActive(index);
        startAutoPlay();
    };

    return (
        <div className="slider h-screen w-full relative overflow-hidden mt-[-50px]">
            {/* Slider Items */}
            <div className="list">
                {sliderItems.map((item, index) => (
                    <div
                        key={item.id}
                        className={`absolute inset-0 overflow-hidden transition-opacity duration-500 ${index === itemActive ? "opacity-100 z-10" : "opacity-0 z-0"
                            }`}
                    >
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover"
                            priority={index === 0}
                        />
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 slider-gradient-overlay pointer-events-none" />

                        {/* Content */}
                        <div className="absolute left-[10%] top-[15%] w-[600px] max-w-[80%] z-20 text-white">
                            <p
                                className={`uppercase tracking-[10px] text-sm mb-2 transform translate-y-[30px] blur-[20px] opacity-0 ${index === itemActive ? "animate-showContent" : ""
                                    }`}
                            >
                                {item.category}
                            </p>
                            <h2
                                className={`text-[50px] md:text-[100px] font-bold m-0 leading-[1.1] transform translate-y-[30px] blur-[20px] opacity-0 ${index === itemActive
                                    ? "animate-[showContent_0.5s_1s_ease-in-out_1_forwards]"
                                    : ""
                                    }`}
                            >
                                {item.title}
                            </h2>
                            <p
                                className={`mt-4 max-w-[500px] text-base leading-relaxed transform translate-y-[30px] blur-[20px] opacity-0 ${index === itemActive
                                    ? "animate-[showContent_0.5s_1.3s_ease-in-out_1_forwards]"
                                    : ""
                                    }`}
                            >
                                {item.description}
                            </p>
                            <button
                                className={`btn-ripple mt-8 px-8 py-3 bg-linear-to-r from-amber-500 to-amber-600 text-white font-medium rounded-full hover:from-amber-600 hover:to-amber-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-amber-500/30 transform translate-y-[30px] blur-[20px] opacity-0 ${index === itemActive
                                    ? "animate-[showContent_0.5s_1.5s_ease-in-out_1_forwards]"
                                    : ""
                                    }`}
                            >
                                Shop Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Arrows */}
            <div className="arrows absolute top-[30%] right-[50px] z-[100] flex flex-col gap-2">
                <button
                    onClick={onPrev}
                    className="w-10 h-10 rounded-[5px] bg-white/30 text-white border-none font-mono text-xl transition-all duration-300 hover:bg-white hover:text-black flex items-center justify-center cursor-pointer"
                >
                    &lt;
                </button>
                <button
                    onClick={onNext}
                    className="w-10 h-10 rounded-[5px] bg-white/30 text-white border-none font-mono text-xl transition-all duration-300 hover:bg-white hover:text-black flex items-center justify-center cursor-pointer"
                >
                    &gt;
                </button>
            </div>

            {/* Thumbnails */}
            <div className="thumbnail absolute bottom-[50px] left-0 right-0 z-11 flex gap-[10px] w-full h-[250px] px-[50px] box-border overflow-auto justify-center">
                {sliderItems.map((item, index) => (
                    <div
                        key={item.id}
                        onClick={() => onThumbnailClick(index)}
                        className={`relative w-[150px] h-[220px] flex-shrink-0 cursor-pointer transition-all duration-500 ${index === itemActive ? "brightness-150" : "brightness-50"
                            }`}
                    >
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-cover rounded-[10px]"
                        />
                        <div className="absolute bottom-[10px] left-[10px] right-[10px] text-sm font-medium text-white">
                            {item.title}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

