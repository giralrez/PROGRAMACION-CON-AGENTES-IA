"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import type { Prediction } from "@/data/predictions";
import TimelineControls from "@/components/timeline-controls";
import { TimelineItem } from "@/components/timeline-item";
import { EASE } from "@/components/motion/variants";

function TimelineLine() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease: EASE }}
      className="absolute top-0 left-1/2 -ml-px hidden h-full w-px origin-top bg-linear-to-b from-transparent via-line to-transparent lg:block"
    />
  );
}

export default function TimelineSection({ events }: { events: Prediction[] }) {
  const [query, setQuery] = useState("");
  const [figure, setFigure] = useState("");
  const [year, setYear] = useState("");

  const figures = useMemo(
    () => Array.from(new Set(events.map((e) => e.figure))).sort((a, b) => a.localeCompare(b)),
    [events]
  );
  const years = useMemo(
    () => Array.from(new Set(events.map((e) => e.year))).sort((a, b) => b - a),
    [events]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      if (figure !== "" && e.figure !== figure) return false;
      if (year !== "" && e.year !== Number(year)) return false;
      if (q !== "") {
        const hay = [e.figure, e.company, e.quote, e.context, e.interest, e.reality]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [events, query, figure, year]);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "") return;
    const el = document.getElementById(hash);
    if (el === null) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    el.classList.add("hit-highlight");
    const timer = window.setTimeout(() => el.classList.remove("hit-highlight"), 3000);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="relative">
      <TimelineControls
        query={query}
        figure={figure}
        year={year}
        figures={figures}
        years={years}
        resultCount={filtered.length}
        total={events.length}
        onQuery={setQuery}
        onFigure={setFigure}
        onYear={setYear}
        onClear={() => {
          setQuery("");
          setFigure("");
          setYear("");
        }}
      />

      <div className="relative">
        <TimelineLine />
        <div className="relative space-y-16 lg:space-y-24">
          {filtered.length === 0 ? (
            <p className="rounded-xl border border-dashed border-line p-8 text-center font-mono text-sm text-muted">
              Ningún folio coincide con los filtros.
            </p>
          ) : (
            filtered.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.6), ease: EASE }}
              >
                <TimelineItem event={event} index={index} total={events.length} />
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
