"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, MapPin, ArrowUp, ArrowUpRight } from "lucide-react";
import { Reveal, RevealWords } from "@/components/ui/Reveal";
import Magnetic from "@/components/ui/Magnetic";
import AmbientVideo from "@/components/ui/AmbientVideo";

const LINKS = [
  { href: "mailto:kalaimuthu098@gmail.com", icon: Mail, label: "kalaimuthu098@gmail.com" },
  { href: "tel:+917305891889", icon: Phone, label: "+91 73058 91889" },
  { href: "https://github.com/Kalai935", icon: Github, label: "github.com/Kalai935" },
  { href: "https://www.linkedin.com/in/kalai-muthu-56850b382/", icon: Linkedin, label: "linkedin.com/in/kalai-muthu" },
];

export default function Contact() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <section id="contact" className="relative pt-28 md:pt-44 pb-10 px-6 md:px-12 overflow-hidden">
      {/* Liquid gold ambient — Higgsfield-generated cinematic loop */}
      <AmbientVideo
        src="/videos/liquid-gold.mp4"
        className="absolute inset-0 pointer-events-none opacity-[0.32]"
        overlayClassName="bg-gradient-to-b from-background via-background/55 to-background/80"
      />
      <div className="absolute inset-x-0 bottom-0 h-[60vh] bg-[radial-gradient(ellipse_55%_45%_at_50%_100%,rgba(226,185,111,0.08),transparent_70%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-primary mb-8">
              06 — What&apos;s next
            </p>
          </Reveal>

          <h2 className="text-[11vw] sm:text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight leading-[1.04] mb-6">
            <RevealWords text="Let's build something" className="text-ivory-gradient" />
            <br />
            <span className="inline-block overflow-hidden align-bottom">
              <motion.em
                initial={{ y: "110%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block font-display italic font-normal text-gold-gradient"
              >
                intelligent.
              </motion.em>
            </span>
          </h2>

          <Reveal delay={0.25}>
            <p className="text-muted max-w-xl mx-auto text-base md:text-lg leading-relaxed mb-12">
              Open to AI engineering roles, ambitious products and hard problems.
              If it involves agents, retrieval or real-time systems — I&apos;m listening.
            </p>
          </Reveal>

          <Reveal delay={0.35}>
            <Magnetic>
              <a
                href="mailto:kalaimuthu098@gmail.com"
                className="group inline-flex items-center gap-3 px-12 py-5 bg-primary text-black font-semibold text-xs tracking-[0.25em] uppercase rounded-full cursor-pointer transition-all duration-400 hover:shadow-[0_0_70px_rgba(226,185,111,0.45)] hover:scale-[1.04]"
              >
                Start a Conversation
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
          </Reveal>
        </div>

        {/* Contact rail */}
        <Reveal delay={0.15}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
            {LINKS.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group glass-panel rounded-2xl p-5 flex items-center gap-4 hover:border-primary/30 transition-colors duration-500 cursor-pointer"
              >
                <span className="p-2.5 rounded-xl bg-primary-dim text-primary shrink-0">
                  <Icon size={16} />
                </span>
                <span className="text-sm text-foreground/70 group-hover:text-foreground transition-colors duration-300 truncate">
                  {label}
                </span>
              </a>
            ))}
          </div>
        </Reveal>

        {/* Footer */}
        <div className="gold-hairline mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 pb-6">
          <p className="font-display italic text-lg text-gold-gradient">Kalai Muthu</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted flex items-center gap-2">
            <MapPin size={11} /> Chennai, India · © {new Date().getFullYear()}
          </p>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-3 rounded-full border border-white/10 text-foreground/40 hover:text-primary hover:border-primary/40 transition-all duration-300 cursor-pointer"
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
