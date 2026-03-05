"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, GraduationCap } from "lucide-react";

const EXPERIENCES = [
  {
    role: "AI & Automation Engineer Intern",
    company: "Hogist Technologies",
    period: "Oct 2025 – Jan 2026",
    type: "work",
    icon: Building2,
    accent: "#00f2ea",
    bullets: [
      "Built an AI-powered voice sales automation agent for large-scale outbound calls using natural Indian voices (Deepgram STT + ElevenLabs TTS).",
      "Designed dynamic conversational flows with intent detection, objection handling, and response optimization using NLP modules.",
      "Developed a full-stack social media automation platform managing Instagram, Facebook, and YouTube via Meta Graph API & YouTube Data API v3.",
      "Implemented an AI Creative Scorer and used Celery/Redis for background task processing at scale.",
    ],
  },
  {
    role: "B.Tech — Computer Science & Engineering",
    company: "SRM Institute of Science and Technology",
    period: "2022 – Present",
    type: "education",
    icon: GraduationCap,
    accent: "#7000ff",
    bullets: [
      "Maintained a CGPA of 8.45 across all semesters.",
      "Specialized in AI, Machine Learning, and Full Stack Development.",
      "Led multiple capstone projects blending IoT, mobile development, and web technologies.",
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="relative py-28 px-4 md:px-10 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-accent/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="font-mono text-[10px] text-primary tracking-[0.35em] uppercase mb-4"
        >
          02 &mdash; Experience
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading font-black text-4xl md:text-6xl text-white mb-20 leading-tight"
        >
          Where I&apos;ve{" "}
          <span className="text-transparent" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.25)" }}>
            worked
          </span>
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="hidden md:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-white/6" />

          <div className="space-y-16">
            {EXPERIENCES.map((exp, i) => {
              const Icon = exp.icon;
              const isLeft = i % 2 === 0;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="relative md:grid md:grid-cols-2 md:gap-16"
                >
                  {/* Timeline dot */}
                  <div
                    className="hidden md:flex absolute left-1/2 top-8 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-background items-center justify-center z-10"
                    style={{ backgroundColor: exp.accent }}
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-background" />
                  </div>

                  {/* Spacer for right-side cards */}
                  {!isLeft && <div className="hidden md:block" />}

                  {/* Card */}
                  <div className="group rounded-2xl border border-white/6 bg-[#141414] p-7 relative overflow-hidden hover:border-white/12 transition-all duration-300">
                    <div
                      className="absolute inset-x-0 top-0 h-px opacity-60"
                      style={{ background: `linear-gradient(90deg, transparent, ${exp.accent}70, transparent)` }}
                    />
                    <div
                      className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-10 group-hover:opacity-20 transition-opacity"
                      style={{ backgroundColor: exp.accent }}
                    />

                    <div className="relative z-10">
                      <div className="flex items-start justify-between gap-4 mb-5 flex-wrap">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                            style={{ backgroundColor: `${exp.accent}15`, border: `1px solid ${exp.accent}30` }}
                          >
                            <Icon size={18} style={{ color: exp.accent }} />
                          </div>
                          <div>
                            <h3 className="text-white font-heading font-bold text-base leading-tight">{exp.role}</h3>
                            <p className="font-mono text-xs mt-0.5" style={{ color: exp.accent }}>{exp.company}</p>
                          </div>
                        </div>
                        <span className="shrink-0 text-[10px] font-mono text-gray-600 border border-white/6 px-2.5 py-1 rounded-full">
                          {exp.period}
                        </span>
                      </div>

                      <ul className="space-y-2.5">
                        {exp.bullets.map((b, bi) => (
                          <li key={bi} className="flex items-start gap-2.5 text-gray-400 text-sm leading-relaxed">
                            <span className="mt-2 w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: exp.accent }} />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Spacer for left-side cards */}
                  {isLeft && <div className="hidden md:block" />}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
