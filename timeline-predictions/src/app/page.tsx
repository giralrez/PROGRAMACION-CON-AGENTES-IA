import { timelineEvents } from "@/data/predictions";
import StickyHeader from "@/components/sticky-header";
import TimelineSection from "@/components/timeline-section";

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,75,50,0.08),_transparent_60%)]" />
      <div className="relative mx-auto max-w-3xl px-4 pt-16 pb-12 text-center sm:px-6 lg:pt-24 lg:pb-16">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 font-mono text-xs tracking-[0.2em] text-muted uppercase">
          <span className="size-1.5 rounded-full bg-flame" aria-hidden="true" />
          Noviembre 2022 — Junio 2026
        </p>
        <h1 className="font-display text-5xl font-semibold tracking-tight text-bone sm:text-6xl lg:text-7xl">
          Profecías
          <span className="block text-flame italic">Incumplidas</span>
        </h1>
        <p className="mt-6 font-display text-xl leading-relaxed text-bone/90 italic sm:text-2xl">
          La línea del tiempo de los que anunciaron el fin de los programadores
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted">
          Desde que ChatGPT irrumpió, los CEOs de las tecnológicas más grandes del mundo compitieron
          por ver quién profetizaba más fuerte el fin de la programación humana. Cada declaración
          inflaba las expectativas de sus empresas. Esta es la cronología de cómo se equivocaron
          — y de por qué los desarrolladores no solo siguen aquí, sino que son más que nunca.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-6 font-mono text-xs text-muted">
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-flame" aria-hidden="true" /> Profecía
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-bone" aria-hidden="true" /> El negocio detrás
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-verify" aria-hidden="true" /> Realidad
          </span>
        </div>
      </div>
    </section>
  );
}

function Scoreboard() {
  return (
    <section aria-label="Marcador" className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
        <div className="bg-surface p-5 text-center">
          <p className="font-display text-3xl text-flame">{timelineEvents.length}</p>
          <p className="mt-1 font-mono text-[11px] tracking-wider text-muted uppercase">Predicciones emitidas</p>
        </div>
        <div className="bg-surface p-5 text-center">
          <p className="font-display text-3xl text-verify">0</p>
          <p className="mt-1 font-mono text-[11px] tracking-wider text-muted uppercase">Cumplidas</p>
        </div>
        <div className="bg-surface p-5 text-center">
          <p className="font-display text-3xl text-bone">180M+</p>
          <p className="mt-1 font-mono text-[11px] tracking-wider text-muted uppercase">Desarrolladores en GitHub (2025)</p>
        </div>
        <div className="bg-surface p-5 text-center">
          <p className="font-display text-3xl text-bone">+400K</p>
          <p className="mt-1 font-mono text-[11px] tracking-wider text-muted uppercase">Empleos de dev en EE.UU. desde 2022</p>
        </div>
      </div>
    </section>
  );
}

function ClosingSection() {
  const dataPoints = [
    ["TPRI · BU", "Los empleos de desarrollador en EE.UU. crecieron en más de 400.000 desde que salió ChatGPT (2022): 2,5 millones en febrero de 2026, máximo histórico."],
    ["GitHub", "Octoverse 2025: 180M+ desarrolladores. Se une uno nuevo cada segundo; el 80% de los nuevos usa Copilot en su primera semana."],
    ["Indeed", "Las ofertas de software en EE.UU. subieron ~15% desde febrero de 2025 mientras las totales cayeron 7%. El 71% de la recuperación es de roles senior y de IA."],
    ["CodeRabbit", "El código generado por IA contiene 1,7× más bugs que el escrito por humanos."],
    ["Bain", "Las ganancias reales de productividad con asistentes de IA: 10-15%, no 10×."],
  ];
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
        <p className="mb-4 font-mono text-[11px] font-semibold tracking-[0.3em] text-verify uppercase">
          ¿Qué pasó realmente?
        </p>
        <blockquote className="font-display text-2xl leading-snug text-bone italic">
          <span className="mr-1 font-display text-3xl text-verify not-italic">&ldquo;</span>
          A medida que programar se vuelve más fácil, más gente debería programar, no menos.
          <span className="ml-1 font-display text-3xl text-verify not-italic">&rdquo;</span>
        </blockquote>
        <p className="mt-3 text-right font-mono text-xs text-muted">— Andrew Ng, fundador de DeepLearning.AI (2025)</p>

        <ul className="mt-8 space-y-3 border-t border-line pt-6">
          {dataPoints.map(([tag, text]) => (
            <li key={tag} className="flex gap-3 text-sm leading-relaxed text-bone/85">
              <span className="mt-0.5 h-fit shrink-0 rounded bg-surface-2 px-2 py-0.5 font-mono text-[11px] font-semibold text-verify">
                {tag}
              </span>
              {text}
            </li>
          ))}
        </ul>

        <p className="mt-8 border-t border-line pt-6 text-sm leading-relaxed text-muted">
          La IA no eliminó a los programadores. Los hizo más productivos, y el software que producen
          genera tanta demanda nueva que hace falta más gente, no menos. Las empresas que anunciaban
          el fin del código humano eran las mismas que vendían las herramientas de IA, los chips para
          entrenarla o la nube para ejecutarla. Mientras predecían nuestra desaparición,
          competían por contratarnos.
        </p>
      </div>
    </section>
  );
}

function SourcesSection() {
  const sources = [
    "GitHub Octoverse 2025 — 180M+ desarrolladores y crecimiento récord",
    "TPRI, Boston University (2026) — Empleo de desarrolladores en EE.UU.: +400K desde 2022",
    "Indeed Hiring Lab (julio 2026) — Rebote de ofertas de software y roles senior con IA",
    "CNBC (2022) y Freethink (2023) — Thomas Dohmke, GitHub: 80% del código con Copilot",
    "World Government Summit 2024 — Jensen Huang, NVIDIA",
    "Town hall interno de AWS filtrado (agosto 2024) — Matt Garman",
    "“60 Minutes Australia” (marzo 2023) — Emad Mostaque, Stability AI",
    "Microsoft Ignite 2024 — Satya Nadella",
    "Google I/O 2023 — Sundar Pichai",
    "All-hands de xAI filtrado (junio 2026) — Elon Musk",
    "CodeRabbit (2025) y Bain — Estudios de calidad del código generado por IA",
  ];
  return (
    <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-6">
      <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
        <h2 className="font-display text-2xl text-bone">Fuentes</h2>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
          {sources.map((source) => (
            <li key={source}>• {source}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <StickyHeader total={timelineEvents.length} />
      <main>
        <Hero />
        <Scoreboard />
        <div className="relative mx-auto max-w-6xl px-4 pb-8 sm:px-6">
          <TimelineSection events={timelineEvents} />
        </div>
        <ClosingSection />
        <SourcesSection />
      </main>
      <footer className="border-t border-line py-8 text-center font-mono text-xs text-muted">
        <p>Hecho con datos reales, citas verificables y cero hype.</p>
      </footer>
    </div>
  );
}
