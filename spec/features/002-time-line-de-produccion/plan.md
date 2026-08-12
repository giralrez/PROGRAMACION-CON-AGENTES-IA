# 002 · Timeline de profecías — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Renderizado 100% en cliente a partir de una única fuente de verdad: el array `MILESTONES` en `script.js`. Se evita cualquier plantilla server-side o build step: una función `renderMilestones()` recorre el array y genera el HTML de cada tarjeta, insertándolo en `#timeline-list`. Esto mantiene el contenido (citas, fuentes) y la estructura de renderizado desacoplados, facilitando agregar hitos nuevos sin tocar `index.html`.

## Implementación

1. Definir en `script.js` el modelo de datos de cada hito dentro de `MILESTONES`: `date`, `dateLabel`, `title`, `author`, `body`, `quote` (o `null`), `source`.
2. Cargar el contenido inicial de predicciones verificadas en el array, respetando orden cronológico.
3. Implementar `renderMilestones()`: por cada elemento de `MILESTONES`, construir el markup de la tarjeta (usando template strings), incluyendo bloque condicional de cita cuando `quote !== null`.
4. Insertar el contenedor `#timeline-list` (vacío) en `index.html`, y llamar `renderMilestones()` al cargar el script.
5. Estilar las tarjetas en `styles.css`: layout de timeline (línea vertical + tarjetas), tipografía JetBrains Mono para fechas/citas e Inter para el cuerpo de texto.
6. Implementar el breakpoint responsive (760px) que colapsa el timeline a una sola columna.
7. Verificar con `node --check script.js` tras cargar el contenido completo de hitos.

## Decisiones

- **Array en JS como fuente de datos, no JSON separado ni CMS** — mantiene el proyecto en "3 archivos", sin necesidad de fetch adicional ni de un endpoint; coherente con el límite duro de "no añadir dependencias ni build".
- **El render no ordena el array** — se decide explícitamente que el orden cronológico es responsabilidad de quien edita `MILESTONES`, no del código de render. Esto simplifica `renderMilestones()` y hace explícito en el propio dato el orden que se quiere mostrar.
- **Bloque de cita condicional en vez de string vacío** — se usa `quote: null` en vez de cadena vacía para diferenciar explícitamente "sin cita verificada todavía" de "cita vacía por error", evitando publicar tarjetas con apariencia de cita sin contenido real.

## Riesgos

- **Citas sin verificar o sin fuente** — mitigado por el límite duro de `tech-stack.md`: ninguna cita se agrega sin `source` verificable mediante búsqueda web previa.
- **Crecimiento del array sin límite** — si el timeline crece mucho, el rendimiento de renderizado en cliente podría degradarse. Mitigación diferida: no se optimiza de forma anticipada; se revisará (virtualización, paginación) solo si el volumen de hitos lo justifica.
