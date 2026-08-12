"use client";

import { motion } from "motion/react";
import { EASE } from "@/components/motion/variants";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,75,50,0.08),_transparent_60%)]" />
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative mx-auto max-w-3xl px-4 pt-16 pb-12 text-center sm:px-6 lg:pt-24 lg:pb-16"
      >
        <motion.p
          variants={item}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 font-mono text-xs tracking-[0.2em] text-muted uppercase"
        >
          <span className="size-1.5 rounded-full bg-flame" aria-hidden="true" />
          Noviembre 2022 — Junio 2026
        </motion.p>
        <motion.h1
          variants={item}
          className="font-display text-5xl font-semibold tracking-tight text-bone sm:text-6xl lg:text-7xl"
        >
          Profecías
          <span className="block text-flame italic">Incumplidas</span>
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-6 font-display text-xl leading-relaxed text-bone/90 italic sm:text-2xl"
        >
          La línea del tiempo de los que anunciaron el fin de los programadores
        </motion.p>
        <motion.p variants={item} className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted">
          Desde que ChatGPT irrumpió, los CEOs de las tecnológicas más grandes del mundo compitieron
          por ver quién profetizaba más fuerte el fin de la programación humana. Cada declaración
          inflaba las expectativas de sus empresas. Esta es la cronología de cómo se equivocaron
          — y de por qué los desarrolladores no solo siguen aquí, sino que son más que nunca.
        </motion.p>
        <motion.div
          variants={item}
          className="mt-8 flex flex-wrap justify-center gap-6 font-mono text-xs text-muted"
        >
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-flame" aria-hidden="true" /> Profecía
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-bone" aria-hidden="true" /> El negocio detrás
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-verify" aria-hidden="true" /> Realidad
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}