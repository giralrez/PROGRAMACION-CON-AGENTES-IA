# Tech stack y convenciones

_Cómo está construido el proyecto y las reglas que todo el código debe respetar. Es la referencia técnica que ningún plan de feature debería contradecir._

## Tecnologías

- **Lenguaje:** HTML + CSS + JavaScript vanilla. Sin TypeScript.
- **Framework / runtime:** ninguno. No hay build, ni dependencias, ni gestor de paquetes.
- **Fuentes externas:** Google Fonts (JetBrains Mono e Inter). Nada más se carga de terceros.
- **Base de datos:** no aplica. Todo el contenido vive en el array `MILESTONES` de `script.js`.
- **Tests:** no hay suite automatizada. La validación es `node --check script.js` + revisión visual en el navegador.
- **Despliegue:** archivos estáticos servidos tal cual (sin proceso de build ni CI de compilación).

## Archivos / módulos clave

- `index.html` — hero/contador, sección "Mientras tanto, en la realidad" y footer. Estructura fija de la página.
- `script.js` — array `MILESTONES` con todo el contenido del timeline, el render (`renderMilestones()` dentro de `#timeline-list`) y los contadores en vivo.
- `styles.css` — tema oscuro estilo terminal, con variables CSS en `:root`.
- `spec/` — documentación para Spec Driven Development: `constitution/` (misión, tech-stack, roadmap) y `features/NNN-nombre/` (spec, plan, tasks).
- `AGENTS.md` — guía operativa del proyecto para agentes de codificación.

## Comandos

- `python3 -m http.server 8765` — arranca el servidor en local (→ `http://localhost:8765`).
- `node --check script.js` — valida la sintaxis del JS tras editarlo.
- _(sin lint configurado)_ — revisión manual de estilo siguiendo las convenciones de abajo.
- _(sin build)_ — el sitio se sirve tal cual; el despliegue son los archivos estáticos.

## Arquitectura

Todo el contenido vive en el array `MILESTONES` de `script.js`; `index.html` solo contiene el hero/contador, la sección "Mientras tanto, en la realidad" y el footer. El timeline completo se renderiza en JS a partir de `MILESTONES`, inyectándose en `#timeline-list` mediante `renderMilestones()`.

## Modelo de datos: campos de un hito (`MILESTONES`)

- `date` (ISO o `"today"`) — ordena el timeline y calcula el "hace N días". **El render NO ordena**: hay que mantener el array en orden cronológico.
- `dateLabel` — etiqueta de fecha legible mostrada en la tarjeta.
- `title`, `author`, `body` — textos de la tarjeta.
- `quote` (opcional) — cita literal; `null` si el hito no tiene cita.
- `source` — URL de la fuente que respalda la cita o el dato.

## Convenciones

- Todo el contenido y la interfaz del sitio se redactan en español.
- Cada hito con `quote` distinto de `null` debe traer su `source` verificable; no se publican citas sin fuente.
- Nombres de variables y funciones en camelCase (JS estándar).
- El orden visual del timeline lo determina el orden del array `MILESTONES`; si se reordena visualmente, se reordena el array (el render no aplica ordenamiento propio).
- Layout responsive: en pantallas angostas la disposición del timeline pasa a una sola columna por debajo de 760px.

## Estilo visual

- Tema oscuro, estética de terminal.
- Tipografías: JetBrains Mono (código/datos) e Inter (texto), vía Google Fonts.
- Tokens de color y espaciado definidos como variables CSS en `:root` (`styles.css`).
- Breakpoint principal: 760px (columna única del timeline por debajo de este ancho).

## Límites duros

- No añadir dependencias, build ni framework: el valor del proyecto es que son solo 3 archivos, sin tooling.
- No añadir una cita sin verificarla antes con búsqueda web y sin enlazar su `source` real.
- No subir `.DS_Store` ni la carpeta `.claude/` (ya están en `.gitignore`).
- No reordenar el render sin reordenar también el array `MILESTONES` que lo alimenta.
