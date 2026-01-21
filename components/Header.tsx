"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 100);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-100 transition-all duration-300 ${isScrolled
                ? "bg-black/80 backdrop-blur-md py-3 shadow-lg"
                : "bg-transparent py-5"
                }`}
        >
            <div className="max-w-[1200px] mx-auto grid grid-cols-[auto_1fr_auto] items-center text-white px-4 md:px-6">
                <div className="font-bold text-xl tracking-wide">Lundev</div>
                <nav className="flex justify-center">
                    <ul className="flex gap-8 m-0 p-0 list-none font-medium text-sm">
                        <li>
                            <Link href="/" className="hover:text-amber-400 transition-colors duration-300">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link href="/collections" className="hover:text-amber-400 transition-colors duration-300">
                                Collections
                            </Link>
                        </li>
                        <li>
                            <Link href="/designers" className="hover:text-amber-400 transition-colors duration-300">
                                Designers
                            </Link>
                        </li>
                        <li>
                            <Link href="/about" className="hover:text-amber-400 transition-colors duration-300">
                                About
                            </Link>
                        </li>
                    </ul>
                </nav>
                <div className="flex items-center gap-4">
                    {/* Search icon */}
                    <button className="tooltip hover:text-amber-400 transition-colors duration-300" data-tooltip="Search">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-5 h-5"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                    </button>
                    {/* Cart icon */}
                    <button className="tooltip hover:text-amber-400 transition-colors duration-300 relative" data-tooltip="Cart">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-5 h-5"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                        </svg>
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full text-[10px] flex items-center justify-center font-bold">
                            2
                        </span>
                    </button>
                </div>
            </div>
        </header>
    );
}
