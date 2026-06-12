"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const STATS = [
  { value: 90, suffix: "%", label: "RAG retrieval accuracy (RAGAS)" },
  { value: 500, suffix: "+", label: "Concurrent voice calls validated" },
  { value: 1000, suffix: "+", label: "Scheduled tasks handled via Celery" },
  { value: 200, suffix: "ms", prefix: "<", label: "Real-time EEG latency" },
];

function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { duration: 2200, bounce: 0 });
  const display = useTransform(spring, (v) => `${prefix}${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  return <motion.span ref={ref}>{display}</motion.span>;
}

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-40 px-6 md:px-12 max-w-7xl mx-auto">
      <SectionHeading
        index="01"
        kicker="About"
        title="Engineering intelligence, end to end."
        accent="intelligence,"
      />

      <div className="grid md:grid-cols-12 gap-12 md:gap-16">
        {/* Narrative */}
        <div className="md:col-span-7 space-y-7">
          <Reveal>
            <p className="text-xl md:text-2xl leading-relaxed text-foreground/85 font-light">
              I&apos;m an AI Engineer and Computer Science undergraduate at{" "}
              <span className="text-foreground">SRM Institute of Science and Technology</span>{" "}
              building production-grade AI systems — not demos.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-base md:text-lg leading-relaxed text-muted">
              My work spans voice automation agents with NLP pipelines, real-time
              neuroscience platforms with EEG signal processing, and enterprise RAG
              pipelines with hybrid retrieval, GraphRAG, and vector databases like
              Qdrant and ChromaDB. I&apos;m fluent across the full stack — React,
              FastAPI, Node.js — with deep exposure to speech processing, LLM
              integration, and cloud deployment on AWS and Azure.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="text-base md:text-lg leading-relaxed text-muted">
              Currently shipping agentic AI for clinical neuroscience at{" "}
              <span className="text-primary">Elephant Brain Labs</span> (Rome, remote),
              where conversations, brainwaves, and knowledge graphs meet in real time.
            </p>
          </Reveal>

          {/* Education strip */}
          <Reveal delay={0.26}>
            <div className="pt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
                Education
              </span>
              <span className="gold-hairline flex-1 hidden sm:block" />
              <div className="w-full glass-panel rounded-2xl p-5 flex flex-wrap justify-between gap-4">
                <div>
                  <p className="text-foreground font-medium">B.Tech, Computer Science</p>
                  <p className="text-sm text-muted">SRM Institute of Science &amp; Technology</p>
                </div>
                <div className="text-right">
                  <p className="font-display italic text-2xl text-gold-gradient">8.45</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    CGPA · 2022–2026
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stats */}
        <div className="md:col-span-5">
          <div className="grid grid-cols-2 gap-4 md:sticky md:top-28">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={0.1 + i * 0.08}>
                <div className="glass-panel rounded-2xl p-6 h-full hover:border-primary/25 transition-colors duration-500 group">
                  <p className="font-display italic text-4xl md:text-5xl text-gold-gradient mb-3 group-hover:scale-[1.03] transition-transform duration-500 origin-left">
                    <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </p>
                  <p className="text-xs leading-relaxed text-muted">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
