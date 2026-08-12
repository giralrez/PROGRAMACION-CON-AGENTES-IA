# 006 · Modo claro — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/tech-stack.md`._

## Enfoque

Todos los colores del tema viven ya como tokens Tailwind 4 mapeados en `globals.css`. Se convierten en variables CSS puras (`--ink`, `--surface`, `--bone`, `--muted`, `--line`, `--flame`, `--verify`, `--surface-2`) definidas en `:root` (tema oscuro) y redefinidas en `html[data-theme="light"]`. Un `ThemeToggle` client alterna el atributo `data-theme` en `<html>`, persiste en `localStorage` y un script inline en `<head>` lee la preferencia antes del primer render (anti-flash).

## Implementación

1. `globals.css`: reemplazar los valores fijos de `@theme` por `var(--token)` y declarar las variables en `:root` y `html[data-theme="light"]`:
   - Oscuro (actual): ink `#10131a`, surface `#181d27`, surface-2 `#1e2533`, bone `#e8e6df`, muted `#8a93a5`, line `#2a3140`, flame `#ff4b32`, verify `#34d399`.
   - Claro: ink `#f4f5f7`, surface `#ffffff`, surface-2 `#eceff4`, bone `#171b24`, muted `#5a6474`, line `#d7dde6`, flame `#d83a24` (AA sobre blanco), verify `#0d8a66` (AA sobre blanco).
2. Crear `src/components/theme-toggle.tsx` ("use client"): botón en `StickyHeader` que lee `localStorage["theme"]`, alterna `document.documentElement.dataset.theme` y guarda. Estado inicial: guardado → si no, `prefers-color-scheme` → si no, oscuro. Con `useEffect` para hidratación y label accesible ("Activar modo claro/oscuro").
3. `layout.tsx`: script inline en `<head>` (`<script dangerouslySetInnerHTML>` con la lectura de `localStorage` + `matchMedia`) que fija `data-theme` antes de pintar; el `body` ya usa `bg-ink text-bone` que fluyen de las variables.
4. Auditar `page.tsx` y componentes: `bg-ink/90`, `ring-ink`, gradientes de avatar (paleta Tailwind, válida en ambos temas) y el radial del hero (rgba flame, válido). Ajustar si algún hex fijo rompe el contraste en claro.

## Decisiones

- **CSS variables en `@theme`, no clases `dark:`** — la variante se aplica en `<html>`, así todos los componentes (incluidos los client) se recoloran automáticamente sin pasar props de tema.
- **Anti-flash con script inline** — el coste de un script de 5 líneas evita un parpadeo molesto de tema oscuro→claro en cada visita.
- **Respeto de `prefers-color-scheme` solo como primer arranque** — una vez el usuario pulsa el botón, su elección manda.

## Riesgos

- **Contraste en claro** — se eligen hexes verificados (flame/verify oscurecidos) y se revisa visualmente.
- **FOUC residual** — el script inline elimina el parpadeo de fondo; el cuerpo no pinta nada hasta que el script ha corrido (está en `<head>`).
