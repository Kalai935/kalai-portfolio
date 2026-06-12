"use client";

import { useEffect, useState, ReactNode } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";

const LUXE = [0.16, 1, 0.3, 1] as const;

/** Thin gold scroll-progress hairline pinned to the top edge. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 h-[2px] origin-left z-[60] bg-gradient-to-r from-[#9a7637] via-[#e2b96f] to-[#f6e2b8]"
    />
  );
}

/**
 * Cinematic preloader: counts up while the page warms, then the curtain
 * lifts and children mount fresh so every entrance animation fires
 * exactly once, after the reveal.
 */
export default function LoadGate({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Ease the counter 0 -> 100 over ~1.8s
    const start = performance.now();
    const DURATION = 1800;
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 250);
      }
    };
    raf = requestAnimationFrame(tick);

    // Lock scroll while the curtain is up
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (done) document.body.style.overflow = "";
  }, [done]);

  return (
    <>
      <ScrollProgress />
      <AnimatePresence>
        {!done && (
          <motion.div
            exit={{ y: "-100%" }}
            transition={{ duration: 1, ease: LUXE }}
            className="fixed inset-0 z-[100] bg-[#070708] flex flex-col items-center justify-center"
          >
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: LUXE }}
              className="font-display italic text-4xl md:text-5xl text-gold-gradient mb-6"
            >
              Kalai Muthu
            </motion.p>
            <div className="w-44 h-px bg-white/10 relative overflow-hidden mb-4">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#9a7637] to-[#f6e2b8]"
                style={{ width: `${count}%` }}
              />
            </div>
            <p className="font-mono text-[10px] tracking-[0.4em] text-white/30 tabular-nums">
              {String(count).padStart(3, "0")} %
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      {done && children}
    </>
  );
}
