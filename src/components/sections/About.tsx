"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  MapPin, Zap, Code2, Database, Globe, Server, Cpu,
  BrainCircuit, GitBranch, Terminal, Layers, Smartphone,
} from "lucide-react";

const TECH = [
  { icon: Code2,       label: "Python",     color: "#3b82f6" },
  { icon: Code2,       label: "Java",       color: "#f59e0b" },
  { icon: Globe,       label: "TypeScript", color: "#06b6d4" },
  { icon: Layers,      label: "React",      color: "#38bdf8" },
  { icon: Layers,      label: "Next.js",    color: "#e5e5e5" },
  { icon: Server,      label: "Node.js",    color: "#4ade80" },
  { icon: Database,    label: "MongoDB",    color: "#22c55e" },
  { icon: Database,    label: "MySQL",      color: "#f97316" },
  { icon: BrainCircuit,label: "TensorFlow", color: "#ef4444" },
  { icon: Terminal,    label: "Docker",     color: "#60a5fa" },
  { icon: GitBranch,   label: "Git",        color: "#f43f5e" },
  { icon: Smartphone,  label: "React Native",color: "#a78bfa" },
];

const STATS = [
  { value: "8.45", label: "CGPA" },
  { value: "5+",   label: "Projects" },
  { value: "1+",   label: "Yrs Exp" },
  { value: "6",    label: "Certs" },
];

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState({});

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setStyle({ transform: `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.02)` });
  };
  const onLeave = () => setStyle({});

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ ...style, transition: "transform 0.18s ease" }}
      className={className}
    >
      {children}
    </div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section id="about" ref={ref} className="relative py-28 px-4 md:px-10 overflow-hidden">
      {/* Glow blobs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <motion.p {...fadeUp(0)} className="font-mono text-[10px] text-primary tracking-[0.35em] uppercase mb-4">
          01 &mdash; About
        </motion.p>

        {/* Bento grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[minmax(140px,auto)]">

          {/* Profile card — tall, spans 1 col × 2 rows */}
          <motion.div {...fadeUp(0.05)} className="row-span-2 col-span-1">
            <TiltCard className="h-full">
              <div className="h-full rounded-2xl border border-white/6 bg-[#141414] p-6 flex flex-col justify-between overflow-hidden relative">
                <div className="absolute inset-0 bg-linear-to-br from-primary/10 via-transparent to-transparent" />
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-primary/30 to-accent/30 flex items-center justify-center mb-4 text-2xl font-heading font-black text-white border border-white/10">
                    KM
                  </div>
                  <h3 className="font-heading font-bold text-white text-lg leading-tight">Kalai Muthu</h3>
                  <p className="text-primary text-xs font-mono mt-1 tracking-wider">Full Stack Dev</p>
                </div>
                <div className="relative z-10 space-y-2">
                  <div className="flex items-center gap-2 text-gray-400 text-xs">
                    <MapPin size={11} className="text-primary" />
                    Chennai, India
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-xs">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Open to work
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Bio card — wide, 2 cols × 1 row on md */}
          <motion.div {...fadeUp(0.1)} className="col-span-1 md:col-span-2">
            <div className="h-full rounded-2xl border border-white/6 bg-[#141414] p-6 flex flex-col justify-center">
              <h2 className="font-heading font-black text-2xl md:text-4xl text-white leading-tight mb-3">
                I build things<br />
                <span className="text-primary">that think</span> &amp; ship.
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                CS grad from SRM Institute with a passion for AI, clean UI, and systems that scale.
                I bridge the gap between complex algorithms and delightful user experiences.
              </p>
            </div>
          </motion.div>

          {/* Stats card */}
          <motion.div {...fadeUp(0.15)}>
            <div className="h-full rounded-2xl border border-white/6 bg-[#141414] p-5 flex items-center justify-around">
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-heading font-black text-xl text-white">{s.value}</p>
                  <p className="text-[10px] text-gray-500 tracking-widest uppercase mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Currently building card */}
          <motion.div {...fadeUp(0.2)} className="col-span-1 md:col-span-1">
            <div className="h-full rounded-2xl border border-white/6 bg-[#141414] p-5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <Zap size={13} className="text-primary" />
                  <span className="font-mono text-[9px] text-primary tracking-widest uppercase">Now building</span>
                </div>
                <p className="text-white text-sm font-medium leading-snug">AI Voice Sales Automation Agent</p>
                <p className="text-gray-500 text-xs mt-1">@ Hogist Technologies</p>
              </div>
            </div>
          </motion.div>

          {/* Tech stack — wide, spans 3 cols */}
          <motion.div {...fadeUp(0.25)} className="col-span-2 md:col-span-3">
            <div className="h-full rounded-2xl border border-white/6 bg-[#141414] p-5">
              <p className="font-mono text-[9px] text-gray-500 tracking-[0.3em] uppercase mb-4">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {TECH.map(({ icon: Icon, label, color }) => (
                  <div
                    key={label}
                    className="group flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/6 bg-white/3 hover:border-white/20 hover:bg-white/[0.07] transition-all duration-200 cursor-default"
                  >
                    <Icon size={12} style={{ color }} />
                    <span className="text-xs text-gray-400 group-hover:text-gray-200 transition-colors">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Vibe card */}
          <motion.div {...fadeUp(0.3)}>
            <div className="h-full rounded-2xl border border-white/6 bg-[#141414] p-5 flex flex-col justify-between">
              <div className="flex items-center gap-2">
                <Cpu size={14} className="text-accent" />
                <span className="font-mono text-[9px] text-gray-500 tracking-widest uppercase">Focus</span>
              </div>
              <div>
                <p className="text-white text-sm font-medium">AI + Full Stack</p>
                <p className="text-gray-500 text-xs mt-1">Building AI-native apps</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
