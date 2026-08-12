# 001 · Contador en vivo — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/`._

## Enfoque

Cálculo puro en JavaScript vanilla: se obtiene la diferencia en milisegundos entre `new Date()` (fecha actual del cliente) y una constante `CHATGPT_LAUNCH_DATE` (30/11/2022), se convierte a días completos y se inyecta en el DOM. No requiere backend ni librerías de fechas: encaja directamente con el principio de simplicidad radical del `tech-stack.md`.

## Implementación

1. Definir constante de fecha de lanzamiento en `script.js` (formato ISO, coherente con el campo `date` del modelo de datos de `MILESTONES`).
2. Escribir función `calcularDiasDesdeLanzamiento()` que devuelva el número de días completos transcurridos.
3. Insertar en `index.html` el contenedor del hero con el elemento donde se renderiza el número (p. ej. `#dias-contador`) y su etiqueta fija ("días desde el día 0 — lanzamiento de ChatGPT").
4. En `script.js`, al cargar la página, invocar la función y escribir el resultado en el contenedor.
5. Aplicar estilos del hero en `styles.css`, usando las variables de tema definidas en `:root` (tipografía JetBrains Mono para el número, coherente con la estética terminal).
6. Verificar responsive del hero por debajo de 760px según convención de breakpoint del proyecto.

## Decisiones

- **Cálculo en cliente, no en build ni servidor** — coherente con "sin build, sin dependencias"; el costo de recalcular en cada carga es insignificante y evita necesidad de regenerar el sitio a diario.
- **Días completos (no horas/minutos)** — se descarta un contador más granular (horas, segundos) por mantener el tono del sitio (una cifra simple y contundente) y evitar complejidad de actualización en tiempo real vía `setInterval`.

## Riesgos

- **Diferencias de huso horario entre visitantes** — el conteo puede variar en ±1 día según la zona horaria del cliente. Mitigación: se acepta como comportamiento esperado, dado que el contador usa la fecha local del visitante; no se corrige a UTC porque no aporta valor al propósito del sitio.
