import React from "react";
// React Icons library se import karna zaroori hai warna offline icons nahi milenge
import { FaFacebookF, FaInstagram, FaTwitter, FaGoogle } from "react-icons/fa";

export const Footer = () => {
    return (
        <footer className="w-full  bg-gray-200 text-gray-300 border-t border-gray-700 flex flex-col bottom-0 left-0">
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-6">
                {/* Navigation Links */}
                <nav className="flex flex-wrap justify-center gap-6 mb-6 text-sm font-medium">
                    <a
                        href="#"
                        className="hover:text-white transition-colors duration-200"
                    >
                        About Us
                    </a>
                    <a
                        href="#"
                        className="hover:text-white transition-colors duration-200"
                    >
                        Help
                    </a>
                    <a
                        href="#"
                        className="hover:text-white transition-colors duration-200"
                    >
                        Home
                    </a>
                    <a
                        href="#"
                        className="hover:text-white transition-colors duration-200"
                    >
                        Job Books
                    </a>
                </nav>

                {/* Social Icons */}
                <div className="flex justify-center gap-5">
                    <a
                        href="#"
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 text-white shadow hover:bg-blue-700 transition-transform duration-200 hover:scale-110"
                        aria-label="Facebook"
                    >
                        <FaFacebookF />
                    </a>
                    <a
                        href="#"
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white shadow hover:scale-110 transition-transform duration-200"
                        aria-label="Instagram"
                    >
                        <FaInstagram />
                    </a>
                    <a
                        href="#"
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-black text-white shadow hover:scale-110 transition-transform duration-200"
                        aria-label="Twitter"
                    >
                        <FaTwitter />
                    </a>
                    <a
                        href="#"
                        className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-red-600 border border-gray-400 shadow hover:bg-gray-100 transition-transform duration-200"
                        aria-label="Google"
                    >
                        <FaGoogle />
                    </a>
                </div>

                {/* Copyright */}
                <p className="mt-6 text-center text-xs text-gray-500">
                    © {new Date().getFullYear()} Freebook. All rights reserved.
                </p>
            </div>
        </footer>
    );
};
