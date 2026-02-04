"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certs = [
    "Deep Learning Specialization",
    "AWS Cloud Practitioner",
    "Google Cloud: Generative AI",
    "Full Stack Web Development",
    "IBM Data Science",
    "Microsoft AI Concepts"
];

export default function Certifications() {
    return (
        <section className="py-20 px-6 bg-black/50">
            <div className="max-w-6xl mx-auto">
                <h3 className="text-3xl font-heading font-bold text-center mb-12 text-white">
                    Certifications
                </h3>

                <div className="flex flex-wrap justify-center gap-6">
                    {certs.map((cert, i) => (
                        <motion.div
                            key={cert}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-center gap-3 px-6 py-4 glass-panel rounded-full hover:border-primary/50 transition-colors"
                        >
                            <Award className="text-primary" size={20} />
                            <span className="text-white font-medium">{cert}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
