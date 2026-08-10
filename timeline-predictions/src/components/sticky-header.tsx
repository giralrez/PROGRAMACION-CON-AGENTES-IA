"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "@/components/theme-toggle";

export default function StickyHeader({ total }: { total: number }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur-sm">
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
      <div className="h-[3px] w-full bg-line" role="progressbar" aria-label="Progreso de lectura" aria-valuenow={Math.round(pct * 100)} aria-valuemin={0} aria-valuemax={100}>
        <div
          className="h-full bg-linear-to-r from-flame to-verify"
          style={{ width: `${pct * 100}%` }}
        />
      </div>
    </header>
  );
}
