"use client";

import { useRef, useState, MouseEvent } from "react";
import { motion } from "framer-motion";
import { Brain, Mic, Share2, ScanEye, GraduationCap, Fingerprint, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import AmbientVideo from "@/components/ui/AmbientVideo";

type Project = {
  icon: typeof Brain;
  badge: string;
  title: string;
  description: string;
  metrics: string[];
  stack: string[];
  featured: boolean;
  video?: string;
};

const PROJECTS: Project[] = [
  {
    icon: Brain,
    badge: "Enterprise · Production",
    title: "ELEA — Agentic Neuroscience Platform",
    description:
      "Real-time clinical platform fusing agentic voice AI, EEG signal processing and adaptive neurofeedback with an enterprise RAG knowledge base — hybrid retrieval, GraphRAG and cross-encoder reranking at ~90% accuracy.",
    metrics: ["<200ms EEG latency", "~90% RAGAS accuracy"],
    stack: ["Azure OpenAI", "FastAPI", "React 19", "Qdrant", "GraphRAG", "Dagster"],
    featured: true,
    video: "/videos/neural-brain.mp4",
  },
  {
    icon: Mic,
    badge: "Enterprise · Voice AI",
    title: "AI Voice Sales Agent",
    description:
      "Outbound sales automation speaking natural Indian English — fine-tuned Deepgram STT and ElevenLabs TTS, dynamic conversational flows, objection handling and telephony at scale via Tele CMI.",
    metrics: ["500+ concurrent calls", "~80% intent accuracy"],
    stack: ["Python", "Deepgram", "ElevenLabs", "NLP", "Tele CMI"],
    featured: true,
    video: "/videos/voice-wave.mp4",
  },
  {
    icon: Share2,
    badge: "Full-Stack · Automation",
    title: "Social Media Automation Suite",
    description:
      "Centralized command center for Instagram, Facebook and YouTube — AI post scheduler, auto-captions, content calendar, AI Creative Scorer, and bulk email automation on a Celery + Redis backbone.",
    metrics: ["~70% less manual effort", "1000+ tasks concurrent"],
    stack: ["Next.js", "Meta Graph API", "YouTube API v3", "Celery", "Redis"],
    featured: false,
  },
  {
    icon: ScanEye,
    badge: "Mobile · AI",
    title: "Hidden Camera Detector",
    description:
      "Cross-platform privacy app detecting hidden cameras through magnetometer field analysis and AI lens-reflection detection — real-time, on-device, with full dark/light theming.",
    metrics: ["Real-time detection", "On-device AI"],
    stack: ["React Native", "TensorFlow.js", "Expo"],
    featured: false,
  },
  {
    icon: GraduationCap,
    badge: "Desktop · Systems",
    title: "University Management System",
    description:
      "Centralized academic administration — enrollment, faculty, courses and exams with multi-role auth, session tracking and SQL-injection-safe prepared statements.",
    metrics: ["3 user roles", "Secure transactions"],
    stack: ["Java", "Swing", "JDBC", "MySQL"],
    featured: false,
  },
  {
    icon: Fingerprint,
    badge: "IoT · Embedded",
    title: "Smart Door Lock",
    description:
      "Two-step secure access combining passkey and biometric fingerprint verification, with Wi-Fi remote monitoring over ESP8266 — embedded C on Arduino driving servo lock control.",
    metrics: ["2-factor entry", "Wi-Fi monitoring"],
    stack: ["Arduino", "Embedded C", "R305 Sensor", "ESP8266"],
    featured: false,
  },
];

function SpotlightCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: -500, y: -500 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const Icon = project.icon;

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSpot({ x, y });
    setTilt({
      rx: ((y / rect.height - 0.5) * -5),
      ry: ((x / rect.width - 0.5) * 5),
    });
  };

  const onLeave = () => {
    setSpot({ x: -500, y: -500 });
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <Reveal delay={(index % 2) * 0.1} className={project.featured ? "md:col-span-3" : "md:col-span-2"}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        style={{ transformStyle: "preserve-3d", perspective: 1000 }}
        className="group relative h-full glass-panel rounded-3xl p-8 md:p-10 overflow-hidden hover:border-primary/30 transition-colors duration-500"
      >
        {/* Mouse spotlight */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(480px circle at ${spot.x}px ${spot.y}px, rgba(226,185,111,0.09), transparent 65%)`,
          }}
        />

        <div className="relative flex flex-col h-full" style={{ transform: "translateZ(28px)" }}>
          {/* Cinematic video header (featured projects) */}
          {project.video && (
            <AmbientVideo
              src={project.video}
              className="relative aspect-[21/9] rounded-2xl mb-7 border border-white/[0.06]"
              overlayClassName="bg-gradient-to-t from-surface/70 via-transparent to-transparent"
            />
          )}

          <div className="flex items-start justify-between mb-6">
            <div className="p-3.5 rounded-2xl bg-primary-dim border border-primary/15 text-primary">
              <Icon size={22} />
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-muted border border-white/10 rounded-full px-3 py-1.5">
              {project.badge}
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-medium text-ivory-gradient mb-4 leading-tight">
            {project.title}
          </h3>
          <p className="text-sm md:text-[15px] leading-relaxed text-muted mb-6 flex-1">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-5">
            {project.metrics.map((m) => (
              <span
                key={m}
                className="font-display italic text-sm text-gold-gradient border-b border-primary/25 pb-0.5"
              >
                {m}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10px] tracking-wider px-3 py-1.5 rounded-full bg-white/[0.03] text-foreground/55 border border-white/[0.07]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="work" className="relative py-28 md:py-40 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionHeading
        index="03"
        kicker="Selected Work"
        title="Systems that earn their keep."
        accent="earn"
      />

      <div className="grid md:grid-cols-6 gap-5 md:gap-6">
        {PROJECTS.map((project, i) => (
          <SpotlightCard key={project.title} project={project} index={i} />
        ))}
      </div>

      <Reveal delay={0.2} className="mt-12 text-center">
        <a
          href="https://github.com/Kalai935"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-muted hover:text-primary transition-colors duration-300 cursor-pointer"
        >
          More on GitHub
          <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </Reveal>
    </section>
  );
}
