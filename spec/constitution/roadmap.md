# Roadmap

_Orden y estado de las features. Es la vista de "qué hay hecho, qué toca ahora y qué viene". Cada entrada apunta a su carpeta en `features/`._

## Hecho ✅

_Núcleo del sitio, ya implementado, en orden de aparición en la página._

1. **001 · Contador en vivo** — contador de días transcurridos desde el lanzamiento de ChatGPT (30/11/2022), el día "0" de la cuenta atrás para nuestra extinción.
2. **002 · Timeline de profecías** — listado cronológico de predicciones fallidas de líderes tech, cada una con su cita real y fuente.
3. **003 · Sección realidad** — bloque "Mientras tanto, en la realidad" con datos duros (empleo, GitHub Octoverse, % de código generado por IA) que contrastan con las profecías.

## Siguiente 🔜

_No hay feature en curso actualmente. El núcleo del sitio está completo; el trabajo activo es de mantenimiento de contenido (nuevas citas, nuevos datos) dentro de las features existentes._

## Backlog / ideas 💡

_Sin comprometer ni ordenar del todo. Ideas que respetan la constitución (sin build, sin dependencias, sin framework)._

- **Filtro/búsqueda de citas** — permitir filtrar el timeline por autor o año, resuelto en JS vanilla sin librerías.
- **Compartir hito individual** — enlace directo (ancla) a una tarjeta específica del timeline para compartir en redes.
- **Modo claro** — variante de tema usando las mismas variables CSS de `:root`.
- **RSS/feed de nuevas profecías** — generado de forma estática a partir del array `MILESTONES`.

> Cada feature nueva se crea como `features/NNN-nombre-feature/` con `spec.md`, `plan.md` y `tasks.md` antes de tocar código.
