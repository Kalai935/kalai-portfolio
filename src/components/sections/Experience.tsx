"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        role: "AI & Automation Engineer Intern",
        company: "Hogist Technologies",
        period: "Oct 2025 – Jan 2026",
        description: [
            "Project: AI-Powered Voice Sales Automation Agent – Built a system for large-scale outbound sales calls using natural Indian voices.",
            "Fine-tuned STT and TTS models (Deepgram, ElevenLabs) to handle Indian English accents and nuances.",
            "Designed dynamic conversational flows and integrated Tele CMI for scalable automated calling.",
            "Developed NLP modules for intent detection, objection handling, and response optimization.",
            "Project: Social Media Automation Tool – Developed a full-stack platform to manage content across Instagram, Facebook, and YouTube.",
            "Built a centralized dashboard for performance analytics and implemented AI-powered post scheduling.",
            "Integrated Meta Graph API and YouTube Data API v3 for publishing and analytics.",
            "Implemented an AI Creative Scorer and used Celery/Redis for background task processing.",
        ],
    },
    // Adding Education as part of experience timeline for flow
    {
        role: "B.Tech – CSE",
        company: "SRM Institute of Science and Technology",
        period: "2022 – Present",
        description: ["Maintained 8.45 CGPA.", "Specialized in AI, Machine Learning, and Full Stack Development."],
    },
];

export default function Experience() {
    return (
        <section id="experience" className="py-20 px-6 md:px-20 bg-black/30">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-heading font-bold mb-16 text-right text-white"
                >
                    Experience <span className="text-secondary">.02</span>
                </motion.h2>

                <div className="relative border-l-2 border-gray-800 ml-4 md:ml-10 space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative pl-8 md:pl-16"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-secondary shadow-[0_0_10px_#ff0055]" />

                            <div className="glass-panel p-8 rounded-2xl hover:bg-white/5 transition-colors duration-300">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                                        <p className="text-primary font-mono">{exp.company}</p>
                                    </div>
                                    <span className="px-4 py-1 rounded-full border border-gray-700 text-sm text-gray-400">
                                        {exp.period}
                                    </span>
                                </div>

                                <ul className="space-y-2">
                                    {exp.description.map((item, i) => (
                                        <li key={i} className="text-gray-300 text-sm md:text-base flex items-start gap-2">
                                            <span className="text-secondary mt-1">▹</span>
                                            <span>
                                                {item.startsWith("Project:") ? (
                                                    <>
                                                        <strong className="text-primary block mb-1 mt-2">
                                                            {item.split("–")[0]}
                                                        </strong>
                                                        {item.split("–").slice(1).join("–").trim()}
                                                    </>
                                                ) : (
                                                    item
                                                )}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
