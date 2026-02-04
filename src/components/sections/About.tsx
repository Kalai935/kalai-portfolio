"use client";

import { motion } from "framer-motion";
import { Code, Database, Globe, Server } from "lucide-react";

const skills = [
    { name: "Java/Python/C++", level: 90, icon: <Code /> },
    { name: "React/Next.js", level: 85, icon: <Globe /> },
    { name: "Node.js/Express", level: 80, icon: <Server /> },
    { name: "MySQL/MongoDB", level: 75, icon: <Database /> },
];

export default function About() {
    return (
        <section id="about" className="py-20 px-6 md:px-20 relative">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-6xl font-heading font-bold mb-8 text-white">
                        <span className="text-primary">01.</span> About Me
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                        I am a <span className="text-primary">Computer Science Graduate</span> with a CGPA of 8.45 from SRM Institute of Science and Technology.
                        My journey bridges the gap between complex algorithms and intuitive user experiences.
                    </p>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                        Currently seeking opportunities to bring my technical prowess in <span className="text-secondary">AI, Web Development, and IoT</span> to a dynamic tech environment.
                        I thrive on solving problems and optimizing performance.
                    </p>

                    <div className="grid grid-cols-2 gap-4 mt-8">
                        <div className="p-4 glass-panel rounded-xl">
                            <h3 className="text-2xl font-bold text-white mb-2">8.45</h3>
                            <p className="text-gray-400 text-sm uppercase tracking-wider">CGPA</p>
                        </div>
                        <div className="p-4 glass-panel rounded-xl">
                            <h3 className="text-2xl font-bold text-white mb-2">5+</h3>
                            <p className="text-gray-400 text-sm uppercase tracking-wider">Projects</p>
                        </div>
                    </div>
                </motion.div>

                {/* Skills Visual */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="space-y-6">
                        {skills.map((skill, index) => (
                            <div key={skill.name} className="relative">
                                <div className="flex items-center gap-3 mb-2 text-white">
                                    <span className="text-primary">{skill.icon}</span>
                                    <span className="font-bold tracking-wide">{skill.name}</span>
                                </div>
                                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.5, delay: index * 0.1 }}
                                        className="h-full bg-gradient-to-r from-primary to-accent"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Decorative Orb */}
                    <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -z-10" />
                </motion.div>
            </div>
        </section>
    );
}
