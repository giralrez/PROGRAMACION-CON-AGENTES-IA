"use client";

import { useEffect, useState } from "react";

function getInitialTheme(): string {
  if (typeof window === "undefined") return "dark";
  const saved = window.localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<string>(() => getInitialTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      window.localStorage.setItem("theme", next);
      return next;
    });
  };

  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? "Activar modo oscuro" : "Activar modo claro"}
      className="rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[11px] tracking-wider text-muted transition-[transform,color,border-color,background-color] duration-200 hover:scale-[1.03] hover:border-flame hover:text-flame active:scale-[0.96]"
    >
      {isLight ? "Oscuro" : "Claro"}
    </button>
  );
}
