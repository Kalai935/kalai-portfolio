"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

const NAME_LETTERS = "KALAI MUTHU".split("");

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number;
    let mouse = { x: -9999, y: -9999 };
    const SPACING = 38;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => { mouse = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", onMove);

    type Dot = { x: number; y: number; base: number; cur: number; target: number };
    const dots: Dot[] = [];
    const buildDots = () => {
      dots.length = 0;
      const cols = Math.ceil(canvas.width / SPACING) + 1;
      const rows = Math.ceil(canvas.height / SPACING) + 1;
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const b = Math.random() * 0.12;
          dots.push({ x: c * SPACING, y: r * SPACING, base: b, cur: b, target: b });
        }
    };
    buildDots();
    window.addEventListener("resize", buildDots);

    let frame = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;
      for (const d of dots) {
        if (frame % 90 === 0) d.target = Math.random() * 0.18;
        d.cur += (d.target - d.cur) * 0.04;
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const prox = Math.max(0, 1 - dist / 160);
        const alpha = d.cur + prox * 0.7;
        const r = 1 + prox * 1.5;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,242,234,${alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("resize", buildDots);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Dot grid canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />

      {/* Radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_50%,transparent_0%,#0a0a0a_75%)] pointer-events-none z-0" />

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none z-0" />

      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto w-full">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-mono text-[10px] md:text-xs text-primary tracking-[0.35em] uppercase mb-10"
        >
          Full Stack Developer &nbsp;&bull;&nbsp; AI Engineer &nbsp;&bull;&nbsp; Chennai, India
        </motion.p>

        {/* Letter-by-letter name */}
        <h1 className="font-heading font-black leading-none mb-8 overflow-hidden">
          <span className="flex justify-center flex-wrap" aria-label="Kalai Muthu">
            {NAME_LETTERS.map((letter, i) =>
              letter === " " ? (
                <span key={i} className="w-[0.25em] md:w-[0.3em]" />
              ) : (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: "100%", rotateX: -60 }}
                  animate={mounted ? { opacity: 1, y: "0%", rotateX: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.055, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block text-[15vw] sm:text-[12vw] md:text-[10vw] lg:text-[8.5vw] text-white select-none"
                  style={{ transformOrigin: "bottom center", perspective: "600px" }}
                >
                  {letter}
                </motion.span>
              )
            )}
          </span>
        </h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 1 }}
          className="text-lg md:text-2xl lg:text-3xl text-gray-400 font-light tracking-wide max-w-2xl mx-auto leading-relaxed"
        >
          Building{" "}
          <span className="text-white font-normal italic">intelligent experiences</span>
          {" "}— from AI pipelines to polished UIs.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7, duration: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <a
            href="#projects"
            className="px-8 py-3.5 bg-primary text-black font-bold text-xs tracking-[0.2em] uppercase rounded-full transition-all duration-300 hover:shadow-[0_0_50px_rgba(0,242,234,0.45)] hover:scale-[1.04]"
          >
            View Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 border border-white/15 text-white font-bold text-xs tracking-[0.2em] uppercase rounded-full hover:border-white/40 hover:bg-white/[0.04] transition-all duration-300"
          >
            Get in Touch
          </a>
          <a
            href="https://drive.google.com/file/d/1f8Kde84S7qNMGM7Y7sMahytlNve9Huxk/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 border border-primary/40 text-primary font-bold text-xs tracking-[0.2em] uppercase rounded-full hover:bg-primary/10 hover:border-primary/70 transition-all duration-300"
          >
            Resume
          </a>
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-8 flex justify-center gap-3"
        >
          {[
            { href: "https://github.com/Kalai935", icon: Github, label: "GitHub" },
            { href: "https://www.linkedin.com/in/kalai-muthu-56850b382/", icon: Linkedin, label: "LinkedIn" },
            { href: "mailto:kalaimuthu098@gmail.com", icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="p-3 rounded-full border border-white/10 text-white/35 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-300"
            >
              <Icon size={16} />
            </a>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/25 hover:text-white/60 transition-colors duration-300"
      >
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.div>
      </motion.a>
    </section>
  );
}
