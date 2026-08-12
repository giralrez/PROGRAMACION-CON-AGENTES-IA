"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import type { Prediction } from "@/data/predictions";
import { avatarPhotos } from "@/data/avatar-images";
import { EASE } from "@/components/motion/variants";

const avatarGradients: Record<string, string> = {
  "sam-altman": "from-emerald-400 to-teal-600",
  "emad-mostaque": "from-purple-400 to-indigo-600",
  "elon-musk": "from-sky-400 to-blue-600",
  "elon-musk-2026": "from-sky-400 to-blue-600",
  "sundar-pichai": "from-blue-400 to-blue-700",
  "thomas-dohmke": "from-rose-400 to-red-600",
  "mark-zuckerberg": "from-blue-500 to-indigo-800",
  "jensen-huang": "from-green-400 to-green-700",
  "matt-garman": "from-orange-400 to-orange-700",
  "satya-nadella": "from-sky-400 to-cyan-700",
  "dario-amodei": "from-violet-400 to-purple-700",
  "eric-schmidt": "from-amber-400 to-orange-600",
};

const avatarInitials: Record<string, string> = {
  "sam-altman": "SA",
  "emad-mostaque": "EM",
  "elon-musk": "EM",
  "elon-musk-2026": "EM",
  "sundar-pichai": "SP",
  "thomas-dohmke": "TD",
  "mark-zuckerberg": "MZ",
  "jensen-huang": "JH",
  "matt-garman": "MG",
  "satya-nadella": "SN",
  "dario-amodei": "DA",
  "eric-schmidt": "ES",
};

export function Avatar({ image, className }: { image: string; className?: string }) {
  const sizeClass = className ?? "size-14 text-sm";
  const photo = avatarPhotos[image];

  if (photo) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-full bg-surface-2 shadow-lg ring-4 ring-ink ${sizeClass}`}
      >
        <Image src={photo} alt="" fill sizes="160px" className="object-cover" loading="lazy" />
      </div>
    );
  }

  const gradient = avatarGradients[image] ?? "from-gray-400 to-gray-600";
  const initials = avatarInitials[image] ?? "??";
  return (
    <div
      className={`flex items-center justify-center rounded-full bg-linear-to-br font-bold text-white shadow-lg ring-4 ring-ink ${gradient} ${sizeClass}`}
    >
      {initials}
    </div>
  );
}

function ShareButton({ event }: { event: Prediction }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}${window.location.pathname}#${event.id}`
      );
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className="shrink-0 rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[10px] tracking-wider text-muted transition-[transform,color,border-color] duration-200 hover:scale-[1.03] hover:border-flame hover:text-flame active:scale-[0.96]"
      aria-label={`Compartir la predicción de ${event.figure}`}
    >
      {copied ? "copiado ✓" : "compartir"}
    </button>
  );
}

function Stamp() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 1.3 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, ease: EASE }}
      className="pointer-events-none absolute -top-3 right-4 hidden select-none sm:block"
    >
      <span className="block -rotate-6 rounded border-2 border-flame px-3 py-1 font-mono text-xs font-bold tracking-[0.3em] text-flame uppercase opacity-80">
        Incumplida
      </span>
    </motion.div>
  );
}

export function FolioCard({ event }: { event: Prediction }) {
  return (
    <article
      id={event.id}
      className="relative scroll-mt-24 rounded-xl border border-line bg-surface transition-[transform,box-shadow] duration-200 hover:scale-[1.015] hover:shadow-[var(--shadow-card)]"
    >
      <Stamp />

      <div className="flex items-center gap-4 border-b border-line p-5">
        <Avatar image={event.image} className="size-12 text-xs" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold text-bone">{event.figure}</p>
          <p className="truncate text-sm text-muted">
            {event.role} · {event.company}
          </p>
        </div>
        <time className="hidden shrink-0 font-mono text-[11px] tracking-wider text-muted sm:block">
          {event.date}
        </time>
        <ShareButton event={event} />
      </div>

      <div className="space-y-5 p-5">
        <div>
          <p className="mb-2 font-mono text-[11px] font-semibold tracking-[0.25em] text-flame uppercase">
            Profecía
          </p>
          <p className="font-display text-xl leading-snug text-bone italic">
            <span className="mr-1 font-display text-2xl text-flame not-italic">&ldquo;</span>
            {event.quote}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-muted">
          <span className="font-mono text-[11px] font-semibold tracking-[0.25em] text-bone uppercase">El detonante · </span>
          {event.context}
        </p>

        <p className="text-sm leading-relaxed text-muted">
          <span className="font-mono text-[11px] font-semibold tracking-[0.25em] text-bone uppercase">El negocio detrás · </span>
          {event.interest}
        </p>
      </div>

      <div aria-hidden="true" className="mx-5 border-t-2 border-dashed border-line" />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.15, ease: EASE }}
        className="relative p-5"
      >
        <p className="mb-2 font-mono text-[11px] font-semibold tracking-[0.25em] text-verify uppercase">
          Realidad
        </p>
        <p className="text-sm leading-relaxed text-bone/90">{event.reality}</p>
      </motion.div>
    </article>
  );
}

function Stub({ event, index, total }: { event: Prediction; index: number; total: number }) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <div className="flex h-full flex-col justify-center gap-4">
      <p className="font-mono text-[11px] font-semibold tracking-[0.3em] text-muted uppercase">
        Folio {num} / {String(total).padStart(2, "0")}
      </p>
      <div className="flex items-center gap-5">
        <Avatar image={event.image} className="size-20 text-2xl" />
        <div>
          <p className="font-display text-3xl text-bone">{event.figure}</p>
          <p className="mt-1 text-sm text-muted">
            {event.role} · {event.company}
          </p>
          <p className="mt-2 font-mono text-xs text-muted">
            {event.date} <span className="text-line">—</span>{" "}
            <span className="text-flame">sin cumplir</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function TimelineItem({ event, index, total }: { event: Prediction; index: number; total: number }) {
  const isLeft = index % 2 === 0;
  return (
    <div className="relative">
      <motion.div
        aria-hidden="true"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.1, ease: EASE }}
        className="absolute top-1/2 left-1/2 z-10 hidden size-4 -ml-2 -mt-2 rounded-full border-2 bg-ink lg:block"
        style={{ borderColor: event.color }}
      >
        <div className="mx-auto mt-[3px] size-1.5 rounded-full" style={{ backgroundColor: event.color }} />
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
        <div className={isLeft ? "lg:col-start-1" : "lg:col-start-2"}>
          <div className="lg:hidden">
            <FolioCard event={event} />
          </div>
          <div className="hidden lg:block">
            {isLeft ? <FolioCard event={event} /> : <Stub event={event} index={index} total={total} />}
          </div>
        </div>
        <div className={isLeft ? "lg:col-start-2" : "lg:col-start-1"}>
          <div className="hidden lg:block">
            {isLeft ? <Stub event={event} index={index} total={total} /> : <FolioCard event={event} />}
          </div>
        </div>
      </div>
    </div>
  );
}
