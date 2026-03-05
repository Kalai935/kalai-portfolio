"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Github, ExternalLink, Smartphone, Lock, School, Bot, BarChart3, X } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "AI Voice Sales Agent",
    category: "AI · Voice · NLP",
    description:
      "Large-scale outbound sales automation using natural Indian voices. Fine-tuned Deepgram STT and ElevenLabs TTS, built dynamic conversational flows with intent detection and objection handling.",
    tech: ["Python", "Deepgram", "ElevenLabs", "Tele CMI", "NLP"],
    icon: Bot,
    accent: "#00f2ea",
    github: "https://github.com/Kalai935",
    live: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Social Media Automation",
    category: "Full Stack · AI · SaaS",
    description:
      "Centralized dashboard to manage content across Instagram, Facebook, and YouTube. AI Creative Scorer, Meta Graph API, YouTube Data API v3, Celery/Redis for background tasks.",
    tech: ["Next.js", "FastAPI", "Celery", "Redis", "Meta API"],
    icon: BarChart3,
    accent: "#7000ff",
    github: "https://github.com/Kalai935",
    live: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Hidden Camera Detector",
    category: "Mobile · AI · Privacy",
    description:
      "Privacy protection app using magnetometer data and TensorFlow.js to detect hidden surveillance devices in real time.",
    tech: ["React Native", "TensorFlow.js", "Expo"],
    icon: Smartphone,
    accent: "#ff0055",
    github: "https://github.com/Kalai935",
    live: "#",
    featured: false,
  },
  {
    id: 4,
    title: "Smart Door Lock System",
    category: "IoT · Embedded · Security",
    description:
      "Two-step verification security system using fingerprint scanning and 4x4 keypad with Wi-Fi remote monitoring via NodeMCU.",
    tech: ["Arduino", "NodeMCU", "IoT", "Embedded C"],
    icon: Lock,
    accent: "#f59e0b",
    github: "https://github.com/Kalai935",
    live: "#",
    featured: false,
  },
  {
    id: 5,
    title: "University Management System",
    category: "Desktop App · Java",
    description:
      "Centralized administration platform for student enrollment, faculty management, and course allocation with a full JDBC-backed persistence layer.",
    tech: ["Java Swing", "MySQL", "JDBC"],
    icon: School,
    accent: "#4ade80",
    github: "https://github.com/Kalai935",
    live: "#",
    featured: false,
  },
];

type Project = typeof PROJECTS[number];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const Icon = project.icon;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-lg w-full rounded-2xl border border-white/10 bg-[#141414] p-8 shadow-2xl"
        style={{ boxShadow: `0 0 80px ${project.accent}20` }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 p-1.5 rounded-full text-gray-500 hover:text-white hover:bg-white/10 transition-all"
        >
          <X size={16} />
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${project.accent}20`, border: `1px solid ${project.accent}40` }}
          >
            <Icon size={22} style={{ color: project.accent }} />
          </div>
          <div>
            <h3 className="text-white font-heading font-bold text-xl">{project.title}</h3>
            <p className="font-mono text-xs mt-0.5" style={{ color: project.accent }}>{project.category}</p>
          </div>
        </div>

        <p className="text-gray-300 text-sm leading-relaxed mb-6">{project.description}</p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((t) => (
            <span key={t} className="px-3 py-1 rounded-full text-xs border border-white/10 text-gray-400 bg-white/4">
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-white text-xs font-bold tracking-wider uppercase hover:bg-white/10 transition-all"
          >
            <Github size={14} /> GitHub
          </a>
          <a
            href={project.live}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-black text-xs font-bold tracking-wider uppercase transition-all hover:opacity-90 hover:scale-[1.03]"
            style={{ backgroundColor: project.accent }}
          >
            <ExternalLink size={14} /> Live Demo
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, index, onClick }: { project: Project; index: number; onClick: () => void }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = project.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick}
      className="group relative rounded-2xl border border-white/6 bg-[#141414] p-6 cursor-pointer overflow-hidden transition-all duration-300 hover:border-white/15 hover:-translate-y-1"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 0%, ${project.accent}15 0%, transparent 60%)` }}
      />
      <div
        className="absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${project.accent}80, transparent)` }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${project.accent}15`, border: `1px solid ${project.accent}30` }}
          >
            <Icon size={18} style={{ color: project.accent }} />
          </div>
          <ExternalLink size={14} className="text-gray-700 group-hover:text-gray-400 transition-colors mt-1" />
        </div>

        <h3 className="text-white font-heading font-bold text-base mb-1">{project.title}</h3>
        <p className="font-mono text-[10px] mb-3" style={{ color: project.accent }}>{project.category}</p>
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 group-hover:text-gray-400 transition-colors">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.tech.slice(0, 3).map((t) => (
            <span key={t} className="px-2 py-0.5 rounded-full text-[10px] border border-white/6 text-gray-500">{t}</span>
          ))}
          {project.tech.length > 3 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] text-gray-600">+{project.tech.length - 3}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  const featured = PROJECTS.filter((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-28 px-4 md:px-10 overflow-hidden">
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div ref={titleRef}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="font-mono text-[10px] text-primary tracking-[0.35em] uppercase mb-4"
          >
            03 &mdash; Projects
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading font-black text-4xl md:text-6xl text-white mb-16 leading-tight"
          >
            Things I&apos;ve{" "}
            <span className="text-transparent" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.25)" }}>
              shipped
            </span>
          </motion.h2>
        </div>

        {/* Featured — large cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {featured.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                onClick={() => setSelected(project)}
                className="group relative rounded-2xl border border-white/6 bg-[#141414] p-8 cursor-pointer overflow-hidden transition-all duration-300 hover:border-white/15 hover:-translate-y-1"
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(circle at 30% 0%, ${project.accent}12 0%, transparent 60%)` }}
                />
                <div
                  className="absolute inset-x-0 top-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${project.accent}80, transparent)` }}
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${project.accent}15`, border: `1px solid ${project.accent}30` }}
                    >
                      <Icon size={22} style={{ color: project.accent }} />
                    </div>
                    <span
                      className="text-[9px] font-mono px-2.5 py-1 rounded-full border"
                      style={{ color: project.accent, borderColor: `${project.accent}30` }}
                    >
                      Featured
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-2xl text-white mb-1">{project.title}</h3>
                  <p className="font-mono text-xs mb-4" style={{ color: project.accent }}>{project.category}</p>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full text-xs border border-white/6 text-gray-400">{t}</span>
                    ))}
                  </div>

                  <div
                    className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase"
                    style={{ color: project.accent }}
                  >
                    <span>View Details</span>
                    <ExternalLink size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Rest — compact grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rest.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onClick={() => setSelected(project)} />
          ))}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
