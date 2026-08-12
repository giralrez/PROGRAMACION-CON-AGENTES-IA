"use client";

import { motion } from "motion/react";
import { EASE } from "@/components/motion/variants";

interface TimelineControlsProps {
  query: string;
  figure: string;
  year: string;
  figures: string[];
  years: number[];
  resultCount: number;
  total: number;
  onQuery: (value: string) => void;
  onFigure: (value: string) => void;
  onYear: (value: string) => void;
  onClear: () => void;
}

export default function TimelineControls({
  query,
  figure,
  year,
  figures,
  years,
  resultCount,
  total,
  onQuery,
  onFigure,
  onYear,
  onClear,
}: TimelineControlsProps) {
  const hasFilters = query !== "" || figure !== "" || year !== "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="mb-10 rounded-xl border border-line bg-surface p-4 sm:p-5"
    >
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <div>
          <label htmlFor="timeline-search" className="mb-1 block font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
            Buscar
          </label>
          <input
            id="timeline-search"
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Cita, empresa, figura…"
            className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-bone placeholder:text-muted/60 focus:border-flame focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="timeline-figure" className="mb-1 block font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
            Figura
          </label>
          <select
            id="timeline-figure"
            value={figure}
            onChange={(e) => onFigure(e.target.value)}
            className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-bone focus:border-flame focus:outline-none"
          >
            <option value="">Todas</option>
            {figures.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="timeline-year" className="mb-1 block font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
            Año
          </label>
          <select
            id="timeline-year"
            value={year}
            onChange={(e) => onYear(e.target.value)}
            className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm text-bone focus:border-flame focus:outline-none"
          >
            <option value="">Todos</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <p className="font-mono text-xs text-muted">
          <span className="text-flame">{resultCount}</span> de {total} folios
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={onClear}
            className="rounded-full border border-line px-3 py-1 font-mono text-[11px] tracking-wider text-muted transition-[transform,color,border-color] duration-200 hover:scale-[1.03] hover:border-flame hover:text-flame active:scale-[0.96]"
          >
            Limpiar filtros
          </button>
        )}
      </div>
    </motion.div>
  );
}
