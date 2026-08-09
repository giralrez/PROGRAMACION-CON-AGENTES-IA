# 001 · Contador en vivo

**Estado:** implementado ✅

## Qué hace

Muestra en el hero de la página un contador en vivo con la cantidad de días transcurridos desde el lanzamiento público de ChatGPT (30/11/2022), presentado como el día "0" de la cuenta atrás para "nuestra extinción" como programadores.

## Por qué

Es la pieza de entrada del sitio: fija de inmediato el tono (irónico, pero con un dato real y verificable) y ancla temporalmente todo lo que sigue en el timeline de profecías, que se mide en relación a esta misma fecha.

## Criterios de aceptación

- [x] El contador muestra el número de días completos transcurridos desde el 30/11/2022 hasta la fecha actual del visitante.
- [x] El contador se actualiza correctamente cada día sin intervención manual (se calcula en cliente a partir de la fecha del sistema).
- [x] La fecha de referencia (30/11/2022) y su etiqueta ("día 0", lanzamiento de ChatGPT) son visibles junto al número, no solo el conteo.
- [x] El contador es legible y correcto en dispositivos móviles y de escritorio (responsive).
- [x] No depende de ninguna librería externa de fechas; se calcula con JavaScript estándar.

## Fuera de alcance

- Selección de otra fecha de referencia por parte del usuario — no aplica, la fecha es fija y forma parte de la identidad del sitio.
- Comparación con otros hitos de lanzamiento de IA — eso es contenido propio del timeline (ver `002-time-line-de-produccion`), no del contador.
