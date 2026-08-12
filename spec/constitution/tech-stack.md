# Tech stack y convenciones

_Cómo está construido el proyecto y las reglas que todo el código debe respetar. Es la referencia técnica que ningún plan de feature debería contradecir._

## Tecnologías

- **Lenguaje:** TypeScript estricto (React 19 como JSX).
- **Framework / runtime:** Next.js 16 (App Router) + Tailwind CSS 4.
- **Fuentes:** `next/font/google` — Fraunces (display), Inter (cuerpo) y JetBrains Mono (datos). Sin cargas externas de terceros.
- **Base de datos:** no aplica. Todo el contenido vive en el array `timelineEvents` de `src/data/predictions.ts`.
- **Tests:** no hay suite automatizada. La validación es `tsc --noEmit` + `eslint` + `next build` + revisión visual en el navegador.
- **Despliegue:** `next build` genera HTML estático (prerenderizado); se sirve con `next start` o cualquier host compatible.

## Archivos / módulos clave

- `timeline-predictions/src/data/predictions.ts` — interfaz `Prediction` y array `timelineEvents` con todo el contenido del timeline (12 predicciones, 2022-2026).
- `timeline-predictions/src/app/page.tsx` — Server Component: hero, marcador, sección realidad, fuentes y footer; renderiza `<TimelineSection>`.
- `timeline-predictions/src/app/layout.tsx` — `metadata` (título, descripción, RSS) y carga de fuentes.
- `timeline-predictions/src/app/globals.css` — tema Tailwind 4: tokens como variables CSS en `:root` con variante clara (`html[data-theme="light"]`).
- `timeline-predictions/src/components/` — componentes: `sticky-header` (client), `theme-toggle` (client), `timeline-controls` (client, filtro), `timeline-section` (client), `timeline-item` (tarjetas folio).
- `timeline-predictions/src/app/feed.xml/route.ts` — feed RSS 2.0 estático generado desde `timelineEvents`.
- `spec/` — documentación para Spec Driven Development: `constitution/` (misión, tech-stack, roadmap) y `features/NNN-nombre/` (spec, plan, tasks).
- `AGENTS.md` — guía operativa del proyecto para agentes de codificación.

## Comandos (desde `timeline-predictions/`)

- `npm run dev` — arranca el servidor de desarrollo (→ `http://localhost:3000`).
- `npm run build` — compila la build de producción (HTML estático prerenderizado).
- `npm run start` — sirve la build de producción (requiere `build` previo).
- `npm run lint` — revisa el estilo con ESLint (debe pasar antes de cada commit).
- `npx tsc --noEmit` — valida tipos (debe pasar antes de cada commit).

## Arquitectura

La página es un Server Component que pasa `timelineEvents` por props a `TimelineSection` (client), que filtra (feature 004) y renderiza las tarjetas folio. El tema se aplica con variables CSS en `<html data-theme>` (feature 006). El feed RSS se genera en una ruta estática (feature 007).

## Modelo de datos: campos de una predicción (`Prediction`)

- `id` — slug único de la tarjeta, usado como ancla (`#id`) para compartir (feature 005).
- `date`, `year` — fecha legible y año (permite filtrar por año, feature 004).
- `figure`, `role`, `company` — quién lo dijo y dónde (permite filtrar por figura, feature 004).
- `quote` — la profecía literal.
- `context` — el detonante de la declaración.
- `interest` — el negocio detrás de la declaración.
- `reality` — lo que ocurrió realmente, con datos verificados.
- `image` — clave para avatar (gradiente e iniciales), `color` — color del punto en la línea.

## Convenciones

- Todo el contenido y la interfaz se redactan en español.
- Ninguna cita o dato se publica sin verificación previa con búsqueda web (las fuentes se listan en la sección "Fuentes" de la página).
- Nombres en camelCase (TypeScript estándar). Componentes en `src/components/` con nombre PascalCase.
- El orden visual del timeline lo determina el orden del array `timelineEvents`.
- Layout responsive: en pantallas angostas (`lg` breakpoint de Tailwind) el timeline pasa a una sola columna.
- Clientes mínimos: solo los componentes que necesitan estado del navegador llevan `"use client"`.

## Estilo visual

- Tema oscuro por defecto (estética de folio de archivo) con variante clara activable (feature 006).
- Tokens de color como variables CSS en `:root` (`globals.css`): `--ink`, `--surface`, `--bone`, `--muted`, `--line`, `--flame` (profecía), `--verify` (realidad).
- Tipografías: Fraunces (display), Inter (cuerpo), JetBrains Mono (datos/etiquetas), vía `next/font`.

## Límites duros

- No añadir dependencias de runtime nuevas sin avisar: el proyecto se mantiene con `next`, `react`, `react-dom` y Tailwind.
- No añadir una cita o dato sin verificarlo antes con búsqueda web y sin que quede reflejada su fuente en la sección "Fuentes".
- No romper `npm run lint` ni `tsc --noEmit`; el build debe generar estático sin errores.
- No subir `.env*`, claves ni tokens al repositorio (ver `.gitignore` de `timeline-predictions/`).
- No usar `any` en TypeScript sin justificarlo.
