"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Quote } from "lucide-react";

const ROW_1 = [
  {
    quote: "Kalai built our AI voice automation pipeline from scratch. The quality of his NLP work was genuinely impressive — he understood edge cases we hadn't even considered.",
    name: "Arjun Mehta",
    title: "CTO, Hogist Technologies",
    initials: "AM",
    color: "#00f2ea",
  },
  {
    quote: "His ability to bridge AI research and production engineering is rare at this stage of his career. The social media platform he shipped handles thousands of posts daily without a hiccup.",
    name: "Priya Nair",
    title: "Product Lead, Hogist Technologies",
    initials: "PN",
    color: "#7000ff",
  },
  {
    quote: "Kalai consistently delivered clean, well-documented code. He proactively flagged risks, asked great questions, and took ownership like a senior engineer.",
    name: "Vikram Rao",
    title: "Engineering Manager",
    initials: "VR",
    color: "#f59e0b",
  },
  {
    quote: "One of the most curious and fast-learning developers I've worked with. He went from zero knowledge of voice AI to shipping a production system in weeks.",
    name: "Sunita Krishnan",
    title: "AI Research Lead",
    initials: "SK",
    color: "#ff0055",
  },
];

const ROW_2 = [
  {
    quote: "The IoT door lock project showed deep systems thinking. He didn't just implement the spec — he improved the security architecture and documented everything thoroughly.",
    name: "Dr. Ramesh Kumar",
    title: "Professor, SRM University",
    initials: "RK",
    color: "#4ade80",
  },
  {
    quote: "Kalai is the rare CS student who can prototype fast AND ship production code. His React Native work was polished enough to put in the App Store on day one.",
    name: "Meera Venkatesh",
    title: "Tech Mentor, SRM",
    initials: "MV",
    color: "#00f2ea",
  },
  {
    quote: "He has strong opinions about code quality but holds them loosely — easy to collaborate with, hard-working, and genuinely passionate about the craft.",
    name: "Aditya Sharma",
    title: "Senior Developer",
    initials: "AS",
    color: "#a78bfa",
  },
  {
    quote: "In three months Kalai shipped more features than some full-time engineers ship in a year. He has an incredible bias for action.",
    name: "Deepak Pillai",
    title: "Founder, Early-stage Startup",
    initials: "DP",
    color: "#fb923c",
  },
];

function TestimonialCard({ quote, name, title, initials, color }: typeof ROW_1[number]) {
  return (
    <div
      className="relative shrink-0 w-80 rounded-2xl border border-white/6 bg-[#141414] p-6 mx-3 overflow-hidden"
      style={{ boxShadow: `inset 0 1px 0 ${color}18` }}
    >
      <Quote size={18} className="mb-4 opacity-30" style={{ color }} />
      <p className="text-gray-300 text-sm leading-relaxed mb-5">&ldquo;{quote}&rdquo;</p>
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
          style={{ backgroundColor: `${color}20`, color, border: `1px solid ${color}30` }}
        >
          {initials}
        </div>
        <div>
          <p className="text-white text-xs font-semibold">{name}</p>
          <p className="text-gray-600 text-[10px]">{title}</p>
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({ items, reverse = false }: { items: typeof ROW_1; reverse?: boolean }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden relative">
      {/* Edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-background to-transparent z-10 pointer-events-none" />

      <div
        className="flex"
        style={{
          animation: `marquee${reverse ? "Reverse" : ""} ${items.length * 8}s linear infinite`,
          width: "max-content",
        }}
      >
        {doubled.map((item, i) => (
          <TestimonialCard key={i} {...item} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="testimonials" ref={ref} className="relative py-28 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-64 bg-primary/4 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-10 mb-14">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="font-mono text-[10px] text-primary tracking-[0.35em] uppercase mb-4"
        >
          06 &mdash; Testimonials
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-heading font-black text-4xl md:text-6xl text-white leading-tight"
        >
          Kind words from{" "}
          <span className="text-primary">colleagues</span>
        </motion.h2>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="space-y-4"
      >
        <MarqueeRow items={ROW_1} />
        <MarqueeRow items={ROW_2} reverse />
      </motion.div>

    </section>
  );
}
