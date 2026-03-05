"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Github, Linkedin, Mail, Phone, ArrowUp, Send } from "lucide-react";

const SOCIALS = [
  { icon: Github,   label: "GitHub",   href: "https://github.com/Kalai935",                            color: "#e5e5e5" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/kalai-muthu-56850b382/",     color: "#0ea5e9" },
  { icon: Mail,     label: "Email",    href: "mailto:kalaimuthu098@gmail.com",                          color: "#00f2ea" },
  { icon: Phone,    label: "Phone",    href: "tel:+917305891889",                                       color: "#4ade80" },
];

function FloatingInput({
  id, label, type = "text", textarea = false,
}: {
  id: string; label: string; type?: string; textarea?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const active = focused || value.length > 0;

  const base =
    "w-full bg-transparent border border-white/10 rounded-xl px-4 text-white text-sm focus:outline-none focus:border-primary/50 transition-colors duration-200 resize-none";

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className={`absolute left-4 pointer-events-none transition-all duration-200 ${
          active ? "top-2 text-[10px] text-primary" : "top-1/2 -translate-y-1/2 text-sm text-gray-500"
        } ${textarea && !active ? "top-4 translate-y-0" : ""}`}
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          rows={5}
          className={`${base} pt-6 pb-3`}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setValue(e.target.value)}
          value={value}
        />
      ) : (
        <input
          id={id}
          type={type}
          className={`${base} h-14 pt-4`}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setValue(e.target.value)}
          value={value}
        />
      )}
    </div>
  );
}

function MagneticSocial({ icon: Icon, label, href, color }: typeof SOCIALS[number]) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * 0.35;
    const y = (e.clientY - top - height / 2) * 0.35;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "translate(0,0)";
  };

  return (
    <a
      ref={ref}
      href={href}
      target={href.startsWith("mailto") || href.startsWith("tel") ? undefined : "_blank"}
      rel="noopener noreferrer"
      aria-label={label}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group flex flex-col items-center gap-2 transition-all duration-150"
      style={{ transition: "transform 0.15s ease" }}
    >
      <div
        className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-white group-hover:border-white/25 transition-all duration-200"
        style={{ backgroundColor: `${color}08` }}
      >
        <Icon size={18} />
      </div>
      <span className="text-[9px] font-mono tracking-widest uppercase text-gray-600 group-hover:text-gray-400 transition-colors">
        {label}
      </span>
    </a>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" ref={ref} className="relative py-28 px-4 md:px-10 overflow-hidden">
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="font-mono text-[10px] text-primary tracking-[0.35em] uppercase mb-4"
        >
          07 &mdash; Contact
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — bold CTA */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h2 className="font-heading font-black text-5xl md:text-7xl text-white leading-tight mb-6">
              Let&apos;s work<br />
              <span className="text-primary">together.</span>
            </h2>
            <p className="text-gray-400 text-base leading-relaxed mb-12 max-w-sm">
              Have a project, a role, or just want to talk AI and web? My inbox is always open.
            </p>

            <div className="flex gap-5 flex-wrap">
              {SOCIALS.map((s) => (
                <MagneticSocial key={s.label} {...s} />
              ))}
            </div>

            <div className="mt-12 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-gray-400 text-sm">Available for full-time &amp; freelance work</span>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FloatingInput id="name"  label="Your name" />
                <FloatingInput id="email" label="Email address" type="email" />
              </div>
              <FloatingInput id="subject" label="Subject" />
              <FloatingInput id="message" label="Message" textarea />

              <button
                type="submit"
                className="group w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-primary text-black font-bold text-sm tracking-widest uppercase transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,242,234,0.35)] hover:scale-[1.02]"
              >
                {sent ? (
                  "Sent — I'll be in touch!"
                ) : (
                  <>
                    Send Message
                    <Send size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto mt-28 pt-8 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-600 text-xs font-mono">
        <p>© {new Date().getFullYear()} Kalai Muthu — Built with Next.js, Tailwind &amp; ☕</p>
        <a
          href="#"
          aria-label="Back to top"
          className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors group"
        >
          Back to top
          <span className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center group-hover:border-white/30 group-hover:bg-white/5 transition-all">
            <ArrowUp size={12} />
          </span>
        </a>
      </footer>
    </section>
  );
}
