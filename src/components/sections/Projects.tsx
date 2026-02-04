"use client";

import { motion } from "framer-motion";
import { Github, Smartphone, Lock, School } from "lucide-react";
import Link from "next/link";

const projects = [
    {
        title: "Hidden Camera Detector",
        category: "Mobile App (React Native + AI)",
        description: "Privacy protection app using magnetometer data and TensorFlow.js for detecting hidden devices.",
        tech: ["React Native", "TensorFlow.js", "Expo"],
        icon: <Smartphone size={40} className="text-primary" />,
        link: "#",
    },
    {
        title: "Smart Door Lock System",
        category: "IoT + Embedded C",
        description: "Two-step verification security system using fingerprint scanning and 4x4 keypad with Wi-Fi remote monitoring.",
        tech: ["Arduino", "IoT", "NodeMCU"],
        icon: <Lock size={40} className="text-primary" />,
        link: "#",
    },
    {
        title: "University Management System",
        category: "Desktop App (Java)",
        description: "Centralized administration system for student enrollment, faculty data, and course allocation.",
        tech: ["Java Swing", "MySQL", "JDBC"],
        icon: <School size={40} className="text-primary" />,
        link: "#",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-20 px-6 md:px-20 relative z-10">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-heading font-bold mb-16 text-white"
                >
                    <span className="text-primary">03.</span> Projects
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="group h-[400px] perspective"
                        >
                            <div className="relative w-full h-full transition-all duration-700 transform style-preserve-3d group-hover:rotate-y-180">

                                {/* Front */}
                                <div className="absolute inset-0 backface-hidden glass-panel p-8 rounded-2xl flex flex-col justify-between overflow-hidden">
                                    <div className="absolute top-0 right-0 p-32 bg-primary/10 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/2" />

                                    <div>
                                        <div className="mb-6">{project.icon}</div>
                                        <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                                        <p className="text-primary font-mono text-sm">{project.category}</p>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {project.tech.map((t) => (
                                            <span key={t} className="text-xs border border-white/20 px-2 py-1 rounded">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Back */}
                                <div className="absolute inset-0 backface-hidden rotate-y-180 glass-panel bg-primary/10 p-8 rounded-2xl flex flex-col justify-center items-center text-center border-primary/30">
                                    <p className="text-gray-200 mb-8">{project.description}</p>
                                    <Link href={project.link} className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-gray-200 transition-colors">
                                        <Github size={18} />
                                        View Details
                                    </Link>
                                </div>

                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
