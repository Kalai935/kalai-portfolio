"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github, MessageCircle } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-20 px-6 relative overflow-hidden">
            <div className="max-w-4xl mx-auto text-center relative z-10">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="text-5xl md:text-8xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600 mb-8"
                >
                    Let's Talk
                </motion.h2>

                <p className="text-gray-400 mb-12 text-lg">
                    Have a project in mind or want to discuss AI, IoT, or Web Dev? <br />
                    I'm ready to bring your ideas to life.
                </p>

                <div className="flex flex-col md:flex-row justify-center gap-8 mb-16">
                    <a href="mailto:kalaimuthu098@gmail.com" className="group flex items-center gap-4 p-6 glass-panel rounded-2xl hover:bg-primary/10 transition-all">
                        <div className="p-4 bg-gray-800 rounded-full group-hover:bg-primary group-hover:text-black transition-colors">
                            <Mail size={24} />
                        </div>
                        <div className="text-left">
                            <p className="text-sm text-gray-500">Email Me</p>
                            <p className="text-white font-bold group-hover:text-primary transition-colors">kalaimuthu098@gmail.com</p>
                        </div>
                    </a>

                    <div className="group flex items-center gap-4 p-6 glass-panel rounded-2xl hover:bg-secondary/10 transition-all">
                        <div className="p-4 bg-gray-800 rounded-full group-hover:bg-secondary group-hover:text-white transition-colors">
                            <Phone size={24} />
                        </div>
                        <div className="text-left">
                            <p className="text-sm text-gray-500">Call Me</p>
                            <p className="text-white font-bold group-hover:text-secondary transition-colors">+91 7305891889</p>
                        </div>
                    </div>
                </div>

                <div className="flex justify-center gap-6">
                    <a
                        href="https://www.linkedin.com/in/kalai-muthu-56850b382/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all"
                    >
                        <Linkedin size={20} />
                    </a>
                    <a
                        href="https://github.com/Kalai935?tab=repositories"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all"
                    >
                        <Github size={20} />
                    </a>
                    <a href="#" className="p-3 rounded-full border border-white/10 hover:bg-white hover:text-black transition-all">
                        <MessageCircle size={20} />
                    </a>
                </div>
            </div>

            {/* Footer */}
            <footer className="mt-20 text-center text-gray-600 text-sm">
                © {new Date().getFullYear()} Kalai Muthu. Built with Next.js, Tailwind & Framer Motion.
            </footer>
        </section>
    );
}
