# 006 · Modo claro

**Estado:** planificado

## Qué hace

Añade una variante de tema claro activable con un botón en el header sticky. El tema se persiste en `localStorage` y se aplica mediante variables CSS (`data-theme="light"` en `<html>`), reutilizando los mismos tokens de `:root` que el tema oscuro.

## Por qué

El sitio es de lectura larga (12 folios + secciones); un modo claro mejora la legibilidad en exteriores y cubre la preferencia de una parte de los lectores. Al estar todo tokenizado en variables CSS, el coste es bajo y no rompe el sistema de diseño.

## Criterios de aceptación

- [ ] El botón de tema está visible en el header sticky (accesible, con label descriptivo y foco visible).
- [ ] Al pulsar, la página cambia entre oscuro y claro sin recargar ni parpadeo de fondo (anti-flash).
- [ ] El tema elegido persiste en `localStorage` y se restaura en la siguiente visita.
- [ ] Por defecto se usa el tema oscuro (el actual); si no hay preferencia guardada, se puede respetar `prefers-color-scheme` del sistema (decisión de implementación).
- [ ] Todos los tokens visuales (fondo, superficie, texto, línea, flame, verify) tienen valor coherente en ambos temas.
- [ ] El contraste de texto, flame y verify sobre el fondo claro cumple WCAG AA.
- [ ] El filtro (004), las anclas (005) y el feed (007) no se ven afectados por el tema.
- [ ] `tsc --noEmit` y `eslint` pasan sin errores ni warnings.

## Fuera de alcance

- Tres o más temas (p. ej. "contraste alto") — solo dos variantes.
- Sincronización de tema entre pestañas — se lee en cada carga, suficiente.
