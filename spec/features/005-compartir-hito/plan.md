# 005 · Compartir hito individual — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/tech-stack.md`._

## Enfoque

Dos piezas client pequeñas: un `ShareButton` por tarjeta (copia `URL + #id` al portapapeles) y un `useEffect` en `TimelineSection` que, al montar, lee `window.location.hash` y, si existe el elemento, hace `scrollIntoView` y añade una clase de resaltado temporal. Sin librerías.

## Implementación

1. En `src/components/timeline-item.tsx`: añadir `id={event.id}` al `<article>` de `FolioCard`.
2. Crear `ShareButton` (client) dentro del folio (cabecera de la tarjeta): construye `location.origin + location.pathname + "#" + event.id`, llama a `navigator.clipboard.writeText()` en un `try/catch`, y muestra "copiado ✓" (estado local, ~2 s).
3. En `src/components/timeline-section.tsx`: `useEffect` al montar que:
   - lee `window.location.hash`,
   - busca el elemento por id (solo si existe en el DOM),
   - hace `scrollIntoView({ behavior: reduced-motion ? "auto" : "smooth" })`,
   - añade una clase de anillo de resaltado (p. ej. `animate-ring` o un estado Tailwind condicional) y la retira a los ~3 s.
4. El resaltado se implementa con una clase CSS en `globals.css` que dibuja un anillo en `--verify`/`--flame` y solo se aplica con `@media (prefers-reduced-motion: no-preference)` para las animaciones.

## Decisiones

- **Hash manual, sin librería de scroll** — `scrollIntoView` nativo cubre el caso; el offset del sticky header se compensa con `scroll-margin-top` CSS en la tarjeta.
- **Resaltado por clase temporal** — se añade/retira una clase desde el `useEffect`; sin librería de animación.
- **Clipboard con fallback silencioso** — si falla, el botón no rompe la página; se muestra el feedback solo cuando el copy es exitoso.

## Riesgos

- **Tarjeta oculta por filtros (004)** — al compartir una tarjeta filtrada, el hash no resuelve; el `useEffect` verifica que el elemento exista antes de scrollear. Sin error.
- **FOUC con temas (006)** — sin impacto: esta feature no depende del tema.
