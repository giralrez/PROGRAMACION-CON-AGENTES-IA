# Misión

**Profecías Incumplidas** es una web estática en español (Next.js 16, prerenderizada) que documenta con humor, pero con rigor, las veces que líderes de la industria tecnológica han predicho la desaparición de los programadores por culpa de la IA.

## Para quién

Desarrolladores, curiosos del sector tech y cualquiera que quiera reírse de las profecías apocalípticas sobre "el fin de la programación", contrastadas con datos reales y verificables. No es un sitio de opinión: cada afirmación se sostiene con una fuente.

## Qué construimos

El sitio se organiza en tres piezas núcleo:

1. **Marcador de profecías** — 12 predicciones emitidas, 0 cumplidas, con datos de contraste (desarrolladores en GitHub, empleo tech) que resumen la evidencia en un vistazo.

2. **Timeline de profecías** — cada predicción fallida de un líder tech presentada en una tarjeta-folio con la cita real, el detonante, el negocio que había detrás de la declaración y la realidad que la desmintió.

3. **Sección realidad** — datos duros y actualizados (empleo en tech, GitHub Octoverse, ofertas de trabajo) que contrastan el discurso apocalíptico con la evidencia disponible.

## Principios rectores

- **Rigor por encima de humor.** El tono es irónico, pero ninguna cita se publica sin verificarla y sin dejar constancia de su fuente.
- **Contenido vivo, código quieto.** El sitio se actualiza agregando datos (citas nuevas, cifras nuevas) al array `timelineEvents`, no reescribiendo arquitectura.
- **Extensible con criterio.** Filtros, anclas para compartir, modo claro y feed RSS amplían la utilidad del sitio sin complicar el modelo de datos.

## Implementación

La implementación real vive en `timeline-predictions/` (Next.js 16 + Tailwind 4 + TypeScript). Cada feature se documenta en `spec/features/NNN-nombre-feature/` antes de tocar código.
