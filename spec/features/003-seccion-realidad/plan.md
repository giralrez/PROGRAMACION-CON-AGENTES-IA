# 003 · Sección realidad — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

A diferencia del timeline (feature 002), esta sección no se alimenta de un array dinámico: al ser un conjunto pequeño y estable de datos de contraste, se implementa como bloque HTML fijo dentro de `index.html`, con estilos propios en `styles.css`. Esto evita complejidad de renderizado innecesaria para un contenido que cambia con poca frecuencia (actualizaciones puntuales, no continuas como las citas del timeline).

## Implementación

1. Redactar y verificar cada dato a incluir (empleo en tech, GitHub Octoverse, % de código generado por IA), confirmando fuente primaria y fecha de corte antes de escribir el HTML.
2. Añadir en `index.html`, después del timeline, la sección `#mientras-tanto-realidad` con una tarjeta/bloque por cada dato: cifra destacada, descripción breve y enlace a la fuente.
3. Estilar la sección en `styles.css` reutilizando las variables de `:root` (tipografía, color), pero con una composición visual distinta (p. ej. cifras grandes tipo "stat card") que la diferencie claramente de las tarjetas del timeline.
4. Ajustar el layout responsive de la sección para mantener legibilidad de las cifras en pantallas angostas (por debajo de 760px).
5. Enlazar cada fuente citada, verificando que el enlace sea a la fuente primaria (no a un agregador o resumen de terceros) cuando sea posible.

## Decisiones

- **Contenido estático en HTML, no en `MILESTONES`** — se descarta modelar estos datos como parte del array de hitos porque conceptualmente no son "profecías fallidas": son contraevidencia, con su propio ciclo de actualización y su propio lugar fijo en la página. Mezclarlos en el mismo array complicaría el modelo de datos del timeline sin necesidad.
- **Sin gráficos/charts en esta iteración** — se prioriza shipping simple (texto y cifras destacadas) sobre visualización more rica, evitando introducir una librería de gráficos que rompería el límite duro de "sin dependencias".

## Riesgos

- **Datos que quedan desactualizados** — al no haber integración en vivo con fuentes como GitHub Octoverse, existe riesgo de que las cifras queden obsoletas. Mitigación: se documenta la fecha de corte junto a cada dato, para que el propio sitio sea transparente sobre cuán reciente es la información, y se revisa periódicamente como tarea de mantenimiento.
