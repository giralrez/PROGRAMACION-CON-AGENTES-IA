# 007 · Feed RSS de profecías — Tareas

_Checklist accionable derivada del `plan.md`. Marca `[x]` al completarlas._

- [x] Crear `src/app/feed.xml/route.ts` con `SITE_URL`, `escapeXml()` y generación del canal e items.
- [x] Añadir `metadata.alternates` con el feed en `layout.tsx`.
- [x] Verificar que la ruta se prerenderiza estática (`next build` la lista como `○`).
- [x] Validar el XML con un parser (o `curl` + inspección) en `next start`.
- [x] Verificar `tsc --noEmit` y `eslint` sin errores.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.
