"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import ThemeToggle from "@/components/theme-toggle";
import { EASE } from "@/components/motion/variants";

export default function StickyHeader({ total }: { total: number }) {
  const [scrolled, setScrolled] = useState(false);
  const [pct, setPct] = useState(0);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    setPct(max > 0 ? Math.min(latest / max, 1) : 0);
  });

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className={`sticky top-0 z-50 border-b backdrop-blur-md transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled ? "border-line bg-ink/90 shadow-md shadow-black/25" : "border-transparent bg-ink/70"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <p className="font-mono text-xs font-semibold tracking-[0.2em] text-bone uppercase">
          Profecías Incumplidas
        </p>
        <div className="flex items-center gap-3">
          <p className="hidden items-center gap-3 font-mono text-[11px] text-muted sm:flex">
            <span>
              <span className="text-flame">{total}</span> emitidas
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <span className="text-verify">0</span> cumplidas
            </span>
          </p>
          <ThemeToggle />
        </div>
      </div>
      <div
        className="h-[3px] w-full bg-line"
        role="progressbar"
        aria-label="Progreso de lectura"
        aria-valuenow={Math.round(pct * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className="h-full origin-left bg-linear-to-r from-flame to-verify"
          style={{ scaleX: scrollYProgress, willChange: "transform" }}
        />
      </div>
    </motion.header>
  );
}