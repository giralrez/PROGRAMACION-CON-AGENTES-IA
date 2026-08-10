# 005 · Compartir hito individual

**Estado:** planificado

## Qué hace

Cada tarjeta del timeline tiene una ancla propia (`#id`) y un botón "compartir" que copia el enlace directo (`URL + #id`) al portapapeles. Al abrir la página con un hash válido, se hace scroll hasta la tarjeta y se resalta con un anillo temporal.

## Por qué

Las profecías son contenido muy compartible (titulares, redes sociales). Sin anclas, quien recibe un enlace tiene que buscar la tarjeta manualmente entre las 12. Con esta feature, cada folio es un destino directo.

## Criterios de aceptación

- [ ] Cada tarjeta del timeline tiene `id` único igual al campo `id` de su predicción.
- [ ] El botón "compartir" copia `origin + pathname + #id` al portapapeles (API `navigator.clipboard`).
- [ ] Al copiar, el botón muestra feedback visual ("copiado ✓") durante unos segundos.
- [ ] Si `navigator.clipboard` no está disponible, la acción falla sin romper la página (sin estado roto).
- [ ] Al cargar con `#id` válido, la página hace scroll suave hasta la tarjeta.
- [ ] La tarjeta destino muestra un anillo de resaltado temporal (~3 s) que desaparece solo.
- [ ] El resaltado y scroll respetan `prefers-reduced-motion` (sin animación).
- [ ] Si el hash apunta a una tarjeta oculta por filtros (feature 004), no hay error: se ignora el resaltado.
- [ ] `tsc --noEmit` y `eslint` pasan sin errores ni warnings.

## Fuera de alcance

- Compartir vía `navigator.share` (Web Share API) — la copia al portapapeles cubre el caso; se podría añadir después.
- Historial de hash al hacer scroll — no aplica, el ancla solo se usa al compartir/abrir.
