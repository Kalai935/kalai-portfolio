"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const CATEGORIES = [
  {
    label: "Languages",
    color: "#00f2ea",
    skills: [
      { name: "Python",     level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Java",       level: 80 },
      { name: "C++",        level: 72 },
      { name: "SQL",        level: 82 },
    ],
  },
  {
    label: "Frameworks",
    color: "#7000ff",
    skills: [
      { name: "React / Next.js",  level: 88 },
      { name: "Node.js / Express",level: 80 },
      { name: "FastAPI",          level: 75 },
      { name: "React Native",     level: 70 },
      { name: "TensorFlow",       level: 72 },
    ],
  },
  {
    label: "Tools & Infra",
    color: "#f59e0b",
    skills: [
      { name: "Docker",      level: 70 },
      { name: "Git / GitHub",level: 90 },
      { name: "Redis",       level: 68 },
      { name: "MongoDB",     level: 78 },
      { name: "MySQL",       level: 80 },
    ],
  },
  {
    label: "Currently Learning",
    color: "#ff0055",
    skills: [
      { name: "Kubernetes",      level: 35 },
      { name: "Rust",            level: 28 },
      { name: "LLM Fine-tuning", level: 55 },
      { name: "WebGL / Three.js",level: 48 },
    ],
  },
];

function Bar({ level, color, inView }: { level: number; color: string; inView: boolean }) {
  return (
    <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${level}%` } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="h-full rounded-full"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="relative py-28 px-4 md:px-10 overflow-hidden">
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary/4 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="font-mono text-[10px] text-primary tracking-[0.35em] uppercase mb-4"
        >
          04 &mdash; Skills
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading font-black text-4xl md:text-6xl text-white mb-16 leading-tight"
        >
          Tools of the{" "}
          <span className="text-primary">trade</span>
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {CATEGORIES.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
              className="rounded-2xl border border-white/6 bg-[#141414] p-6 relative overflow-hidden group"
            >
              {/* Top accent line */}
              <div
                className="absolute inset-x-0 top-0 h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${cat.color}60, transparent)` }}
              />
              {/* Corner glow */}
              <div
                className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"
                style={{ backgroundColor: cat.color }}
              />

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                  <p className="font-mono text-[10px] tracking-[0.25em] uppercase" style={{ color: cat.color }}>
                    {cat.label}
                  </p>
                </div>

                <div className="space-y-4">
                  {cat.skills.map((skill, si) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm text-gray-300">{skill.name}</span>
                        <span className="font-mono text-[10px] text-gray-600">{skill.level}%</span>
                      </div>
                      <Bar level={skill.level} color={cat.color} inView={inView} />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
