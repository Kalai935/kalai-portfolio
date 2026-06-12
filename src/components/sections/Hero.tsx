"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { LUXE } from "@/components/ui/Reveal";

const ROLES = ["AI Engineer", "RAG Architect", "Voice AI Builder", "Full-Stack Developer"];

const SOCIALS = [
  { href: "https://github.com/Kalai935", icon: Github, label: "GitHub" },
  { href: "https://www.linkedin.com/in/kalai-muthu-56850b382/", icon: Linkedin, label: "LinkedIn" },
  { href: "mailto:kalaimuthu098@gmail.com", icon: Mail, label: "Email" },
];

const RESUME_URL =
  "https://drive.google.com/file/d/1f8Kde84S7qNMGM7Y7sMahytlNve9Huxk/view?usp=sharing";

function LetterReveal({ text, delay, className }: { text: string; delay: number; className?: string }) {
  return (
    <span className={`flex justify-center overflow-hidden ${className ?? ""}`} aria-label={text}>
      {text.split("").map((letter, i) => (
        <motion.span
          key={i}
          initial={{ y: "115%", rotate: 4 }}
          animate={{ y: "0%", rotate: 0 }}
          transition={{ delay: delay + i * 0.04, duration: 0.9, ease: LUXE }}
          className="inline-block"
        >
          {letter === " " ? " " : letter}
        </motion.span>
      ))}
    </span>
  );
}

function RoleRotator() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="relative inline-block h-[1.4em] overflow-hidden align-bottom min-w-[12ch] text-left">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: LUXE }}
          className="absolute left-0 text-primary whitespace-nowrap"
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const contentY = useTransform(scrollYProgress, [0, 0.18], [0, -120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);

  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] flex items-center justify-center overflow-hidden">
      {/* Cinematic vignette over the persistent aurum field */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_45%,transparent_30%,#070708_88%)] pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-background to-transparent pointer-events-none" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 text-center px-6 max-w-7xl mx-auto w-full"
      >
        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8, ease: LUXE }}
          className="inline-flex items-center gap-2.5 glass-panel rounded-full px-4 py-2 mb-10"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-foreground/70">
            Junior AI Engineer @ Elephant Brain Labs
          </span>
        </motion.div>

        {/* Editorial name — two stacked lines, one identity */}
        <h1 className="leading-[0.95] mb-8 select-none flex flex-col items-center">
          <LetterReveal
            text="KALAI"
            delay={0.35}
            className="font-medium tracking-tight text-ivory-gradient text-[18vw] sm:text-[14vw] md:text-[11vw] lg:text-[9.5rem]"
          />
          <LetterReveal
            text="Muthu"
            delay={0.7}
            className="font-display italic text-gold-gradient text-[16vw] sm:text-[12.5vw] md:text-[10vw] lg:text-[8.5rem] -mt-[0.14em] pr-[0.08em]"
          />
        </h1>

        {/* Rotating role line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="text-lg md:text-2xl text-muted font-light tracking-wide"
        >
          <RoleRotator />
          <span className="mx-3 text-foreground/25">/</span>
          <span className="text-foreground/80">
            shipping production AI from Chennai
          </span>
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8, ease: LUXE }}
          className="mt-12 flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <a
            href="#work"
            className="group cursor-pointer px-9 py-4 bg-primary text-black font-semibold text-xs tracking-[0.22em] uppercase rounded-full transition-all duration-300 ease-luxe hover:shadow-[0_0_60px_rgba(226,185,111,0.4)] hover:scale-[1.04] inline-flex items-center gap-2"
          >
            View Work
            <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#contact"
            className="cursor-pointer px-9 py-4 border border-white/15 text-foreground font-semibold text-xs tracking-[0.22em] uppercase rounded-full hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
          >
            Get in Touch
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer px-9 py-4 text-muted font-semibold text-xs tracking-[0.22em] uppercase rounded-full hover:text-primary transition-colors duration-300 inline-flex items-center gap-2"
          >
            Resume <ArrowUpRight size={13} />
          </a>
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-10 flex justify-center gap-3"
        >
          {SOCIALS.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="cursor-pointer p-3.5 rounded-full border border-white/10 text-foreground/40 hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-300"
            >
              <Icon size={16} />
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-foreground/25 hover:text-primary/70 transition-colors duration-300 cursor-pointer z-10"
      >
        <span className="font-mono text-[9px] tracking-[0.35em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.a>
    </section>
  );
}
