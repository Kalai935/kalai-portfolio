"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Magnetic from "./Magnetic";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Work", href: "#work" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const RESUME_URL =
  "https://drive.google.com/file/d/1f8Kde84S7qNMGM7Y7sMahytlNve9Huxk/view?usp=sharing";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <nav
        className={`flex items-center justify-between px-6 md:px-10 transition-all duration-500 ${
          scrolled
            ? "py-3 bg-background/70 backdrop-blur-xl border-b border-white/[0.06]"
            : "py-5 bg-transparent"
        }`}
      >
        <Link
          href="#top"
          className="font-display italic text-2xl text-gold-gradient tracking-tight z-50 cursor-pointer"
        >
          Kalai Muthu
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Magnetic key={link.name}>
              <Link
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.25em] text-foreground/55 hover:text-primary transition-colors duration-300 relative group cursor-pointer"
              >
                {link.name}
                <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            </Magnetic>
          ))}
          <Magnetic>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary border border-primary/40 px-5 py-2.5 rounded-full hover:bg-primary hover:text-black transition-all duration-300 cursor-pointer inline-flex items-center gap-1.5"
            >
              Resume <ArrowUpRight size={12} />
            </a>
          </Magnetic>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          className="md:hidden z-50 cursor-pointer text-foreground"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* Mobile overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
              animate={{ opacity: 1, clipPath: "circle(150% at 92% 6%)" }}
              exit={{ opacity: 0, clipPath: "circle(0% at 92% 6%)" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 bg-background/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-7 md:hidden"
            >
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl font-display italic text-foreground hover:text-primary transition-colors cursor-pointer"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="mt-4 font-mono text-xs uppercase tracking-[0.3em] text-primary border border-primary/40 px-7 py-3 rounded-full cursor-pointer"
              >
                Resume
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
