# 004 · Filtro y búsqueda — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/tech-stack.md`._

## Enfoque

Filtrado 100% en cliente, sin librerías. El Server Component `page.tsx` pasa `timelineEvents` por props a un componente client `TimelineSection`, que mantiene el estado del filtro (texto, figura, año) y renderiza solo las tarjetas que coinciden. Los componentes de tarjeta (`FolioCard`, `Stub`, `Avatar`, `ShareButton`) se extraen a `src/components/timeline-item.tsx` para reutilizarse.

## Implementación

1. Crear `src/components/timeline-controls.tsx` ("use client"): input de búsqueda, selects de figura y año (valores únicos derivados de los props), botón "limpiar" y contador de resultados. Accesible: `<label>` asociados, foco visible.
2. Crear `src/components/timeline-section.tsx` ("use client"): recibe `events` por props, gestiona el estado de filtros y renderiza el control + las tarjetas filtradas con la línea de timeline.
3. Extraer `Avatar`, `FolioCard`, `Stub`, `Stamp` y `TimelineItem` de `page.tsx` a `src/components/timeline-item.tsx` (client), añadiendo `id={event.id}` a cada tarjeta (necesario para la feature 005).
4. `page.tsx` pasa `<TimelineSection events={timelineEvents} />` y conserva el resto como Server Component.

## Decisiones

- **Cliente, no `searchParams`** — el filtro es instantáneo y no ensucia la URL; el volumen (12 items) hace innecesaria la sincronización de estado con el servidor.
- **Los selects se derivan de los datos** — se evita duplicar la lista de figuras/años a mano; al añadir una profecía nueva, los filtros la reflejan solos.
- **Render condicional simple** — al no haber paginación ni virtualización, filtrar es solo un `filter()` sobre el array; sin estado adicional.

## Riesgos

- **La feature 005 (anclas) puede apuntar a una tarjeta filtrada** — mitigación: el resaltado por hash solo ocurre si la tarjeta está visible; se documenta en el plan de 005.
- **Re-render costoso en el futuro** — irrelevante a 12 items; si el array creciera mucho se revisaría (no se optimiza de forma anticipada).
