# Roadmap

_Orden y estado de las features. Es la vista de "qué hay hecho, qué toca ahora y qué viene". Cada entrada apunta a su carpeta en `features/`._

## Hecho ✅

_Núcleo del sitio, ya implementado, en orden de aparición en la página._

1. **001 · Contador en vivo** — contador de días transcurridos desde el lanzamiento de ChatGPT (30/11/2022), el día "0" de la cuenta atrás para nuestra extinción. *(Evolucionado al marcador de estadísticas de `page.tsx` tras el rebuild Next.js.)*
2. **002 · Timeline de profecías** — listado cronológico de predicciones fallidas de líderes tech, cada una con su cita real y fuente. *(Implementado como tarjetas-folio en `timeline-item.tsx`.)*
3. **003 · Sección realidad** — bloque "Mientras tanto, en la realidad" con datos duros (empleo, GitHub Octoverse, % de código generado por IA) que contrastan con las profecías.
4. **004 · Filtro y búsqueda** — búsqueda de texto y selectores de figura/año en cliente, con contador de resultados y botón para limpiar. (`timeline-controls.tsx` + `timeline-section.tsx`)
5. **005 · Compartir hito individual** — ancla `#id` por tarjeta, botón "compartir" que copia el enlace al portapapeles y resaltado temporal al llegar desde un hash.
6. **006 · Modo claro** — variante de tema claro mediante variables CSS (`data-theme="light"`), con persistencia en `localStorage` y anti-flash.
7. **007 · Feed RSS** — `/feed.xml` estático (RSS 2.0) generado desde `timelineEvents`, anunciado en el `<head>` con `alternate`.

## Siguiente 🔜

_No hay feature en curso actualmente. El núcleo del sitio está completo; el trabajo activo es de mantenimiento de contenido (nuevas citas, nuevos datos) dentro de las features existentes._

## Backlog / ideas 💡

_Sin comprometer ni ordenar del todo. Ideas que respetan la constitución (ver `tech-stack.md`)._

- **Más datos en la sección realidad** — añadir un dato nuevo de contraste (empleo, ofertas, Octoverse) cada vez que aparezca una fuente primaria verificable.
- **Prueba visual automatizada** — capturas de pantalla de la página (oscuro/claro, móvil/escritorio) para revisión regresiva al añadir contenido.
- **Compartir con Web Share API** — usar `navigator.share` cuando esté disponible como complemento al portapapeles de la feature 005.

> Cada feature nueva se crea como `features/NNN-nombre-feature/` con `spec.md`, `plan.md` y `tasks.md` antes de tocar código.
