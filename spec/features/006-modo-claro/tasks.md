# 006 · Modo claro — Tareas

_Checklist accionable derivada del `plan.md`. Marca `[x]` al completarlas._

- [x] Convertir tokens de `@theme` a variables CSS en `globals.css` (`:root` oscuro + `html[data-theme="light"]`).
- [x] Elegir hexes de flame/verify con contraste AA sobre fondo claro.
- [x] Crear `ThemeToggle` en `src/components/theme-toggle.tsx` y montarlo en `StickyHeader`.
- [x] Añadir script anti-flash inline en `<head>` de `layout.tsx`.
- [x] Auditar hexes fijos en `page.tsx`/componentes (gradientes, radial) en ambos temas.
- [x] Verificar persistencia en `localStorage` y respeto de `prefers-color-scheme` inicial.
- [x] Verificar `tsc --noEmit` y `eslint` sin errores.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.
