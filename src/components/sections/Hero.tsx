"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden px-4">
            <div className="z-10 text-center">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-primary font-mono text-sm md:text-base tracking-widest mb-4 uppercase"
                >
                    Welcome to the Future
                </motion.p>

                <h1 className="font-heading text-5xl md:text-8xl lg:text-9xl font-bold mb-6 relative group">
                    <span className="inline-block relative">
                        {/* Mobile: Breathing Animation */}
                        <motion.span
                            className="md:hidden block text-white"
                            animate={{
                                textShadow: [
                                    "0 0 10px rgba(0, 242, 234, 0.2)",
                                    "0 0 20px rgba(0, 242, 234, 0.5)",
                                    "0 0 10px rgba(0, 242, 234, 0.2)"
                                ],
                                color: ["#ffffff", "#e0f2fe", "#ffffff"]
                            }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        >
                            KALAI MUTHU
                        </motion.span>

                        {/* Desktop: Glitch & Gradient on Hover */}
                        <span className="hidden md:inline-block relative text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-500">
                            <motion.span
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8, type: "spring" }}
                            >
                                KALAI MUTHU
                            </motion.span>
                            <span className="absolute top-0 left-0 -z-10 w-full h-full text-primary opacity-0 group-hover:opacity-100 group-hover:animate-glitch translate-x-[2px]">
                                KALAI MUTHU
                            </span>
                            <span className="absolute top-0 left-0 -z-10 w-full h-full text-secondary opacity-0 group-hover:opacity-100 group-hover:animate-glitch -translate-x-[2px]">
                                KALAI MUTHU
                            </span>
                        </span>
                    </span>
                </h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="flex flex-col items-center gap-6"
                >
                    <h2 className="text-xl md:text-3xl text-gray-300 font-light tracking-wide">
                        Results-Oriented Computer Science Graduate
                    </h2>
                    <p className="max-w-2xl text-gray-400 text-sm md:text-base leading-relaxed">
                        Aspiring to deliver cutting-edge advancements with a blend of technical prowess and creativity.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="mt-12 flex flex-col md:flex-row gap-6 justify-center items-center"
                >
                    <Link
                        href="#projects"
                        className="px-8 py-4 bg-primary text-black font-bold text-lg rounded-full hover:bg-primary/80 transition-all hover:scale-105 shadow-[0_0_20px_rgba(0,242,234,0.5)]"
                    >
                        Explore Work
                    </Link>
                    <Link
                        href="#contact"
                        className="px-8 py-4 border border-white/20 hover:border-white/50 bg-white/5 backdrop-blur-sm text-white font-bold text-lg rounded-full hover:bg-white/10 transition-all"
                    >
                        Contact Me
                    </Link>
                    <a
                        href="https://drive.google.com/file/d/1f8Kde84S7qNMGM7Y7sMahytlNve9Huxk/view?usp=sharing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 border border-primary/50 text-primary font-bold text-lg rounded-full hover:bg-primary/10 hover:shadow-[0_0_20px_rgba(0,242,234,0.3)] transition-all"
                    >
                        Resume
                    </a>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <ArrowDown size={32} />
            </motion.div>
        </section>
    );
}
