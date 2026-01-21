"use client";

import Image from "next/image";

interface Product {
    id: number;
    image: string;
    name: string;
    price: string;
    category: string;
}

const products: Product[] = [
    {
        id: 1,
        image: "/best1.png",
        name: "Geometric Bookshelf",
        price: "$1,299.00",
        category: "Storage",
    },
    {
        id: 2,
        image: "/best2.png",
        name: "Minimalist Oak Desk",
        price: "$850.00",
        category: "Office",
    },
    {
        id: 3,
        image: "/best3.png",
        name: "Bouclé Lounge Chair",
        price: "$699.00",
        category: "Seating",
    },
];

export default function BestSellers() {
    return (
        <section className="w-full max-w-[1200px] mx-auto py-20 px-4 md:px-0">
            <div className="flex justify-between items-end mb-10">
                <div>
                    <span className="text-sm font-medium tracking-[0.2em] text-gray-500 uppercase block mb-2">
                        Trending
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold">Best Sellers</h2>
                </div>
                <button className="hidden md:block py-2 px-6 border border-white/20 rounded-full hover:bg-white hover:text-black transition-colors">
                    View All
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {products.map((product) => (
                    <div key={product.id} className="group cursor-pointer">
                        <div className="relative h-[500px] w-full overflow-hidden rounded-[20px] mb-6">
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                        </div>
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-gray-400 text-sm mb-1">{product.category}</p>
                                <h3 className="text-xl font-medium">{product.name}</h3>
                            </div>
                            <span className="text-lg font-medium">{product.price}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-10 md:hidden flex justify-center">
                <button className="py-2 px-6 border border-white/20 rounded-full hover:bg-white hover:text-black transition-colors">
                    View All
                </button>
            </div>
        </section>
    );
}
