import Link from "next/link";

export default function Footer() {
    return (
        <footer className="border-t border-white/10 mt-20">
            <div className="w-full max-w-[1200px] mx-auto py-20 px-4 md:px-0 grid grid-cols-1 md:grid-cols-4 gap-10">
                <div className="space-y-6">
                    <div className="font-bold text-2xl">Lundev</div>
                    <p className="text-gray-400 text-sm">
                        Award-winning furniture designs for the modern lifestyle.
                    </p>
                </div>

                <div className="flex flex-col space-y-4">
                    <h4 className="font-bold text-lg">Shop</h4>
                    <Link href="#" className="text-gray-400 hover:text-white transition-colors">Living Room</Link>
                    <Link href="#" className="text-gray-400 hover:text-white transition-colors">Bedroom</Link>
                    <Link href="#" className="text-gray-400 hover:text-white transition-colors">Kitchen</Link>
                    <Link href="#" className="text-gray-400 hover:text-white transition-colors">Office</Link>
                </div>

                <div className="flex flex-col space-y-4">
                    <h4 className="font-bold text-lg">Company</h4>
                    <Link href="#" className="text-gray-400 hover:text-white transition-colors">About Us</Link>
                    <Link href="#" className="text-gray-400 hover:text-white transition-colors">Careers</Link>
                    <Link href="#" className="text-gray-400 hover:text-white transition-colors">Contact</Link>
                    <Link href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
                </div>

                <div className="space-y-6">
                    <h4 className="font-bold text-lg">Newsletter</h4>
                    <p className="text-gray-400 text-sm">
                        Subscribe to receive updates, access to exclusive deals, and more.
                    </p>
                    <form className="flex gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="bg-transparent border border-white/20 rounded-full py-2 px-4 w-full text-white focus:outline-none focus:border-white transition-colors"
                        />
                        <button className="bg-white text-black p-2 rounded-full hover:bg-gray-200 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                            </svg>
                        </button>
                    </form>
                </div>
            </div>
            <div className="border-t border-white/10 py-6 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} Lundev Furniture. All rights reserved.
            </div>
        </footer>
    );
}
