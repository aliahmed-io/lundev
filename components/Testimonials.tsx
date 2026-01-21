"use client";

const testimonials = [
    {
        id: 1,
        quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
        author: "Daniel Khan",
        role: "Interior Designer",
    },
    {
        id: 2,
        quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.",
        author: "Sandra Kursow",
        role: "Architect",
        featured: true,
    },
    {
        id: 3,
        quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore magna.",
        author: "Michael Ross",
        role: "Home Owner",
    },
];

const awards = [
    { id: 1, name: "Design Excellence", year: "2024" },
    { id: 2, name: "Best Furniture", year: "2023" },
    { id: 3, name: "Innovation Award", year: "2023" },
    { id: 4, name: "Sustainability", year: "2022" },
];

export default function Testimonials() {
    return (
        <section className="w-full bg-[#F5F3EF] py-20">
            <div className="max-w-[1200px] mx-auto px-4 md:px-6">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-4">
                        Testimonials & Awards
                    </h2>
                </div>

                {/* Testimonials */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className={`relative p-8 rounded-2xl transition-all duration-300 ${testimonial.featured
                                ? "bg-linear-to-br from-amber-500 to-amber-600 text-white shadow-xl scale-105"
                                : "bg-white text-[#1a1a1a] hover:shadow-lg"
                                }`}
                        >
                            {/* Quote Icon */}
                            <svg
                                className={`w-10 h-10 mb-4 ${testimonial.featured ? "text-white/30" : "text-amber-500/30"}`}
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                            </svg>

                            <p className={`text-sm leading-relaxed mb-6 ${testimonial.featured ? "text-white/90" : "text-gray-600"}`}>
                                {testimonial.quote}
                            </p>

                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full ${testimonial.featured ? "bg-white/20" : "bg-amber-100"} flex items-center justify-center`}>
                                    <span className={`text-sm font-bold ${testimonial.featured ? "text-white" : "text-amber-600"}`}>
                                        {testimonial.author.charAt(0)}
                                    </span>
                                </div>
                                <div>
                                    <p className={`font-semibold text-sm ${testimonial.featured ? "text-white" : "text-[#1a1a1a]"}`}>
                                        {testimonial.author}
                                    </p>
                                    <p className={`text-xs ${testimonial.featured ? "text-white/70" : "text-gray-500"}`}>
                                        {testimonial.role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Awards */}
                <div className="flex flex-wrap justify-center gap-8 items-center pt-8 border-t border-gray-300">
                    {awards.map((award) => (
                        <div
                            key={award.id}
                            className="flex flex-col items-center text-center group cursor-pointer"
                        >
                            <div className="w-16 h-16 rounded-full border-2 border-amber-500/50 flex items-center justify-center mb-2 group-hover:bg-amber-500/10 transition-colors duration-300">
                                <svg
                                    className="w-8 h-8 text-amber-500"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                            </div>
                            <p className="text-sm font-medium text-[#1a1a1a]">{award.name}</p>
                            <p className="text-xs text-gray-500">{award.year}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
