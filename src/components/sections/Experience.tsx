"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { Reveal, LUXE } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const EXPERIENCE = [
  {
    role: "Junior AI Engineer",
    company: "Elephant Brain Labs",
    location: "Rome, Italy · Remote",
    period: "Mar 2026 — Present",
    current: true,
    project: "ELEA — Agentic AI Neuroscience Platform",
    highlights: [
      "Voice-based agentic onboarding with Azure OpenAI (GPT-4o-mini) and Azure Speech — intent detection, scene-based navigation, clinically context-aware flows.",
      "Multi-service WebSocket architecture (React 19 + FastAPI + EEG server) hitting sub-200ms real-time EEG communication.",
      "Enterprise RAG: hybrid retrieval (dense + sparse + ColBERT), GraphRAG citation/entity graphs, cross-encoder reranking — ~90% retrieval accuracy on RAGAS.",
      "EEG analytics with PostgreSQL, topographic brain mapping, voice biometric auth, HEXACO-100 / RST-PQ profiling, clinical Dash dashboard.",
    ],
    stack: ["Azure OpenAI", "FastAPI", "React 19", "Qdrant", "GraphRAG", "Dagster", "Redis", "PostgreSQL"],
  },
  {
    role: "AI & Automation Engineer",
    company: "Hogist Technologies",
    location: "Chennai, India",
    period: "Oct 2025 — Jan 2026",
    current: false,
    project: "Voice Sales Agent & Social Media Automation",
    highlights: [
      "AI voice agent for large-scale outbound sales with natural Indian voices — STT/TTS fine-tuned on Deepgram & ElevenLabs for Indian English accents.",
      "Validated reliability across 500+ concurrent calls; ~80% intent detection accuracy after fine-tuning.",
      "Full-stack social automation for Instagram, Facebook & YouTube — cut manual content effort by ~70% via Meta Graph API and YouTube Data API v3.",
      "AI Creative Scorer for platform-specific content feedback; Celery + Redis pipeline handling 1000+ concurrent scheduled tasks.",
    ],
    stack: ["Python", "Deepgram", "ElevenLabs", "Tele CMI", "Celery", "Redis", "Meta Graph API"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-40 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionHeading
        index="02"
        kicker="Experience"
        title="Where I've shipped."
        accent="shipped."
      />

      <div className="relative">
        {/* Timeline spine */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-white/10 to-transparent hidden sm:block" />

        <div className="space-y-16 md:space-y-24">
          {EXPERIENCE.map((job, i) => (
            <div
              key={job.company}
              className={`relative sm:pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-16 ${
                i % 2 === 1 ? "" : ""
              }`}
            >
              {/* Timeline node */}
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: LUXE, delay: 0.2 }}
                className="absolute left-0 md:left-1/2 top-2 -translate-x-1/2 hidden sm:flex h-3 w-3 items-center justify-center"
              >
                <span className={`h-3 w-3 rounded-full ${job.current ? "bg-primary shadow-[0_0_18px_rgba(226,185,111,0.8)]" : "bg-white/25"}`} />
              </motion.span>

              {/* Meta column */}
              <div className={`mb-6 md:mb-0 ${i % 2 === 1 ? "md:order-2 md:pl-16" : "md:text-right md:pr-16"}`}>
                <Reveal>
                  <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-primary mb-3">
                    {job.period} {job.current && "· Now"}
                  </p>
                  <h3 className="text-3xl md:text-4xl font-medium text-ivory-gradient mb-1">
                    {job.company}
                  </h3>
                  <p className="font-display italic text-xl text-gold-gradient mb-2">{job.role}</p>
                  <p className={`text-sm text-muted flex items-center gap-1.5 ${i % 2 === 1 ? "" : "md:justify-end"}`}>
                    <MapPin size={13} /> {job.location}
                  </p>
                </Reveal>
              </div>

              {/* Detail card */}
              <div className={i % 2 === 1 ? "md:order-1 md:pr-16" : "md:pl-16"}>
                <Reveal delay={0.12}>
                  <div className="glass-panel rounded-2xl p-7 md:p-8 hover:border-primary/25 transition-colors duration-500">
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted mb-4">
                      {job.project}
                    </p>
                    <ul className="space-y-3.5 mb-6">
                      {job.highlights.map((point, j) => (
                        <li key={j} className="flex gap-3 text-sm leading-relaxed text-foreground/75">
                          <span className="mt-2 h-1 w-1 rounded-full bg-primary shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {job.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10px] tracking-wider px-3 py-1.5 rounded-full bg-primary-dim text-primary/90 border border-primary/15"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
