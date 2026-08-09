# 002 · Timeline de profecías

**Estado:** implementado ✅

## Qué hace

Presenta, en orden cronológico, un listado de tarjetas con predicciones fallidas de líderes de la industria tecnológica sobre la desaparición de los programadores por la IA. Cada tarjeta muestra fecha, autor, título/resumen, cuerpo explicativo y, cuando existe, la cita literal junto a la fuente que la respalda.

## Por qué

Es el cuerpo central del sitio: convierte el titular irónico de la home ("ya que seguimos") en evidencia concreta y verificable, tarjeta por tarjeta, en vez de quedarse en una afirmación genérica.

## Criterios de aceptación

- [x] El timeline se renderiza dinámicamente en `#timeline-list` a partir del array `MILESTONES` de `script.js`, sin contenido hardcodeado en `index.html`.
- [x] Las tarjetas se muestran en el mismo orden en que aparecen en el array `MILESTONES` (el render no reordena por su cuenta).
- [x] Cada tarjeta muestra como mínimo: `dateLabel`, `title`, `author`, `body`.
- [x] Cuando el hito tiene `quote` distinto de `null`, la tarjeta muestra la cita literal junto a un enlace visible a `source`.
- [x] Cuando `quote` es `null`, la tarjeta se renderiza igualmente sin sección de cita, sin dejar espacios vacíos o rotos.
- [x] El layout es responsive: por debajo de 760px las tarjetas pasan a una sola columna.
- [x] `node --check script.js` no reporta errores tras cualquier edición del array `MILESTONES`.

## Fuera de alcance

- Filtro o búsqueda de citas por autor/año — queda en backlog (`constitution/roadmap.md`).
- Paginación del timeline — no aplica mientras el volumen de hitos sea manejable en una sola vista con scroll.
- Edición de contenido desde una interfaz de administración — el contenido se edita directamente en `script.js` como archivo de código.
