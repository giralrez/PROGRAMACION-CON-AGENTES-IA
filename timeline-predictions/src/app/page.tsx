import { timelineEvents } from "@/data/predictions";

const avatarGradients: Record<string, string> = {
  "sam-altman": "from-emerald-400 to-teal-600",
  "emad-mostaque": "from-purple-400 to-indigo-600",
  "elon-musk": "from-sky-400 to-blue-600",
  "sundar-pichai": "from-blue-400 to-blue-700",
  "mark-zuckerberg": "from-blue-500 to-indigo-800",
  "mustafa-suleyman": "from-cyan-400 to-blue-600",
  "jensen-huang": "from-green-400 to-green-700",
  "matt-garman": "from-orange-400 to-orange-700",
  "satya-nadella": "from-sky-400 to-cyan-700",
  "dario-amodei": "from-violet-400 to-purple-700",
};

const avatarInitials: Record<string, string> = {
  "sam-altman": "SA",
  "emad-mostaque": "EM",
  "elon-musk": "EM",
  "sundar-pichai": "SP",
  "mark-zuckerberg": "MZ",
  "mustafa-suleyman": "MS",
  "jensen-huang": "JH",
  "matt-garman": "MG",
  "satya-nadella": "SN",
  "dario-amodei": "DA",
};

function Avatar({ image }: { image: string }) {
  const gradient = avatarGradients[image] ?? "from-gray-400 to-gray-600";
  const initials = avatarInitials[image] ?? "??";
  return (
    <div className={`flex size-14 shrink-0 items-center justify-center rounded-full bg-linear-to-br ${gradient} text-sm font-bold text-white shadow-lg ring-4 ring-zinc-800`}>
      {initials}
    </div>
  );
}

function QuoteIcon() {
  return (
    <svg className="size-5 shrink-0 opacity-50" fill="currentColor" viewBox="0 0 24 24">
      <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C9.591 11.69 11 13.166 11 15c0 1.933-1.567 3.5-3.5 3.5-1.271 0-2.404-.655-2.917-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C19.591 11.69 21 13.166 21 15c0 1.933-1.567 3.5-3.5 3.5-1.271 0-2.404-.655-2.917-1.179z" />
    </svg>
  );
}

function TimelineCard({ event, index }: { event: typeof timelineEvents[0]; index: number }) {
  const isLeft = index % 2 === 0;

  return (
    <div className="group relative">
      <div className={`flex items-center gap-6 ${isLeft ? "flex-row" : "flex-row-reverse"}`}>
        <div className={`hidden w-1/2 lg:block ${isLeft ? "text-right" : "text-left"}`}>
          {isLeft ? (
            <div className="space-y-3">
              <span className="inline-block rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-400">
                {event.date}
              </span>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900/80">
                <div className="mb-3 flex items-center gap-3">
                  <Avatar image={event.image} />
                  <div>
                    <p className="font-semibold text-zinc-100">{event.figure}</p>
                    <p className="text-sm text-zinc-500">{event.role}, {event.company}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <QuoteIcon />
                  <p className="text-sm italic leading-relaxed text-zinc-300">
                    &ldquo;{event.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-zinc-500">
                  {event.context}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <span className="inline-block rounded-full bg-emerald-950/50 px-3 py-1 text-xs font-medium text-emerald-400">
                Realidad
              </span>
              <div className="rounded-2xl border border-emerald-900/30 bg-emerald-950/20 p-6 backdrop-blur-sm transition-all duration-300 hover:border-emerald-800/50 hover:bg-emerald-950/40">
                <p className="text-sm leading-relaxed text-zinc-300">
                  {event.reality}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-col items-center">
          <div className={`z-10 flex size-10 items-center justify-center rounded-full border-2 transition-all duration-300 group-hover:scale-110`}
          style={{
            borderColor: event.color,
            backgroundColor: `${event.color}20`,
          }}>
            <div className="size-2 rounded-full" style={{ backgroundColor: event.color }} />
          </div>
        </div>

        <div className={`hidden w-1/2 lg:block ${isLeft ? "text-left" : "text-right"}`}>
          {!isLeft ? (
            <div className="space-y-3">
              <span className="inline-block rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-400">
                {event.date}
              </span>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900/80">
                <div className="mb-3 flex items-center gap-3">
                  <Avatar image={event.image} />
                  <div>
                    <p className="font-semibold text-zinc-100">{event.figure}</p>
                    <p className="text-sm text-zinc-500">{event.role}, {event.company}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <QuoteIcon />
                  <p className="text-sm italic leading-relaxed text-zinc-300">
                    &ldquo;{event.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-zinc-500">
                  {event.context}
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <span className="inline-block rounded-full bg-emerald-950/50 px-3 py-1 text-xs font-medium text-emerald-400">
                Realidad
              </span>
              <div className="rounded-2xl border border-emerald-900/30 bg-emerald-950/20 p-6 backdrop-blur-sm transition-all duration-300 hover:border-emerald-800/50 hover:bg-emerald-950/40">
                <p className="text-sm leading-relaxed text-zinc-300">
                  {event.reality}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="w-full lg:hidden space-y-3">
          <div className="flex items-center gap-3">
            <Avatar image={event.image} />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-zinc-100">{event.figure}</p>
                <span className="rounded-full bg-zinc-800 px-2.5 py-0.5 text-xs text-zinc-400">
                  {event.date}
                </span>
              </div>
              <p className="text-sm text-zinc-500">{event.role}, {event.company}</p>
            </div>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4">
            <div className="flex gap-2">
              <QuoteIcon />
              <p className="text-sm italic leading-relaxed text-zinc-300">
                &ldquo;{event.quote}&rdquo;
              </p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-500">{event.context}</p>
          </div>
          <div className="rounded-2xl border border-emerald-900/30 bg-emerald-950/20 p-4">
            <span className="mb-2 inline-block rounded-full bg-emerald-950/50 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
              Realidad
            </span>
            <p className="text-sm leading-relaxed text-zinc-300">{event.reality}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimelineLine() {
  return (
    <div className="absolute left-1/2 top-0 hidden h-full -translate-x-1/2 lg:block">
      <div className="h-full w-px bg-linear-to-b from-transparent via-zinc-700 to-transparent" />
    </div>
  );
}

function IntroSection() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-3xl px-4 pt-24 pb-16 text-center sm:px-6 lg:pt-32 lg:pb-20">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-4 py-1.5 text-sm text-zinc-400">
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
          Noviembre 2022 — Presente
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl lg:text-6xl">
          <span className="block">Profecías Incumplidas</span>
          <span className="mt-3 block bg-linear-to-r from-emerald-400 to-cyan-300 bg-clip-text text-2xl font-normal text-transparent sm:text-3xl">
            La línea del tiempo de los que anunciaron el fin de los programadores
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          Desde que ChatGPT irrumpió, los CEOs de las empresas tecnológicas más grandes del mundo
          compitieron por ver quién profetizaba más fuerte el fin de la programación humana.
          Cada declaración buscaba inflar las expectativas de sus empresas. Esta es la cronología
          de cómo se equivocaron — y cómo los desarrolladores no solo siguen aquí, sino que
          somos más que nunca.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-zinc-500">
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-emerald-400" /> Predicción
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-amber-400" /> Contexto empresarial
          </span>
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-zinc-600" /> Realidad
          </span>
        </div>
      </div>
    </div>
  );
}

function StatsBar() {
  const totalFigured = timelineEvents.length;
  return (
    <div className="mx-auto max-w-4xl px-4 pb-12 sm:px-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 text-center">
          <p className="text-2xl font-bold text-zinc-100">{totalFigured}</p>
          <p className="text-xs text-zinc-500">Figuras que predijeron el fin</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 text-center">
          <p className="text-2xl font-bold text-zinc-100">0</p>
          <p className="text-xs text-zinc-500">Predicciones cumplidas</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 text-center">
          <p className="text-2xl font-bold text-emerald-400">100M+</p>
          <p className="text-xs text-zinc-500">Desarrolladores en GitHub (2025)</p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-4 text-center">
          <p className="text-2xl font-bold text-emerald-400">12%</p>
          <p className="text-xs text-zinc-500">Crecimiento empleos tech (2024)</p>
        </div>
      </div>
    </div>
  );
}

function SourceSection() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-8">
        <h2 className="text-lg font-semibold text-zinc-100">Fuentes</h2>
        <ul className="mt-4 space-y-2 text-sm text-zinc-500">
          <li>• World Government Summit 2024 — Jensen Huang, NVIDIA</li>
          <li>• Town Hall interno AWS filtrado — Matt Garman, Amazon (agosto 2024)</li>
          <li>• &ldquo;60 Minutes Australia&rdquo; — Emad Mostaque, Stability AI (marzo 2023)</li>
          <li>• Microsoft Ignite 2024 — Satya Nadella, Microsoft</li>
          <li>• Google I/O 2023 — Sundar Pichai, Google</li>
          <li>• GitHub Octoverse Report 2024 — Crecimiento de desarrolladores</li>
          <li>• Bureau of Labor Statistics EE.UU. — Crecimiento empleo tech 2024</li>
          <li>• Financial Times, Bloomberg, Reuters — Reportes de contrataciones tech</li>
        </ul>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <IntroSection />
      <StatsBar />

      <div className="relative mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <TimelineLine />
        <div className="relative space-y-16 lg:space-y-24">
          {timelineEvents.map((event, index) => (
            <TimelineCard key={event.image} event={event} index={index} />
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-zinc-800 bg-linear-to-br from-zinc-900 to-zinc-950 p-8 text-center">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-xl font-bold text-zinc-100">¿Qué pasó realmente?</h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              La IA no eliminó a los programadores. Los hizo más productivos. Las empresas que
              anunciaban el fin del código humano eran las mismas que vendían las herramientas
              de IA, los chips para entrenarla o la nube para ejecutarla. Mientras predecían
              nuestra desaparición, competían por contratarnos.
            </p>
          </div>
        </div>
      </div>

      <SourceSection />

      <footer className="border-t border-zinc-800 py-8 text-center text-xs text-zinc-600">
        <p>Hecho con datos reales, citas verificables y cero hype.</p>
      </footer>
    </div>
  );
}
