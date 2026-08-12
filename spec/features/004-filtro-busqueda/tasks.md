# 004 · Filtro y búsqueda — Tareas

_Checklist accionable derivada del `plan.md`. Marca `[x]` al completarlas._

- [x] Crear `src/components/timeline-controls.tsx` con input, selects (figura/año), botón limpiar y contador de resultados.
- [x] Crear `src/components/timeline-section.tsx` con estado de filtros y renderizado condicional.
- [x] Extraer componentes de tarjeta a `src/components/timeline-item.tsx` con `id={event.id}`.
- [x] Conectar `<TimelineSection events={timelineEvents} />` en `page.tsx`.
- [x] Verificar combinación de filtros (texto + figura + año) y contador de resultados.
- [x] Verificar `tsc --noEmit` y `eslint` sin errores.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.
