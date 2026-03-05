"use client";

import Link from "next/link";
import { useState } from "react";
import Magnetic from "./Magnetic";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
    { name: "About",      href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects",   href: "#projects" },
    { name: "Skills",     href: "#skills" },
    { name: "Contact",    href: "#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-transparent"
        >
            <Link href="/" className="text-2xl font-heading font-bold text-primary tracking-tighter z-50">
                KALAI<span className="text-white">.DEV</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                    <Magnetic key={link.name}>
                        <Link
                            href={link.href}
                            className="text-sm uppercase tracking-widest hover:text-primary transition-colors duration-300 relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                        </Link>
                    </Magnetic>
                ))}
                <Magnetic>
                    <a
                        href="https://drive.google.com/file/d/1f8Kde84S7qNMGM7Y7sMahytlNve9Huxk/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm uppercase tracking-widest text-primary border border-primary px-4 py-2 rounded-full hover:bg-primary hover:text-black transition-all duration-300"
                    >
                        Resume
                    </a>
                </Magnetic>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden z-50">
                <button onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ duration: 0.4 }}
                        className="fixed inset-0 bg-black/90 backdrop-blur-lg flex flex-col items-center justify-center gap-8 md:hidden"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-2xl font-heading uppercase text-white hover:text-primary transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a
                            href="https://drive.google.com/file/d/1f8Kde84S7qNMGM7Y7sMahytlNve9Huxk/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-2xl font-heading uppercase text-primary border border-primary px-6 py-2 rounded-full hover:bg-primary hover:text-black transition-all"
                            onClick={() => setIsOpen(false)}
                        >
                            Resume
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}
