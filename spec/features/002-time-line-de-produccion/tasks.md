# 002 · Timeline de profecías — Tareas

_Checklist accionable derivada del `plan.md`. Tareas pequeñas y concretas; marca `[x]` al completarlas._

- [x] Definir el modelo de datos de un hito dentro de `MILESTONES` (`date`, `dateLabel`, `title`, `author`, `body`, `quote`, `source`).
- [x] Cargar el contenido inicial de predicciones verificadas, en orden cronológico.
- [x] Implementar `renderMilestones()` con bloque condicional de cita (`quote !== null`).
- [x] Insertar contenedor `#timeline-list` en `index.html`.
- [x] Estilar tarjetas y línea de timeline en `styles.css`.
- [x] Implementar breakpoint responsive a una columna por debajo de 760px.
- [x] Verificar que cada hito con `quote` tenga `source` verificable antes de publicarlo.
- [x] Ejecutar `node --check script.js` tras cargar el contenido.
- [x] Validar contra los criterios de aceptación de `spec.md`.
- [x] Mover la feature a "Hecho" en `../../constitution/roadmap.md`.

## Mantenimiento (checklist recurrente)

- [ ] Antes de añadir un hito nuevo: verificar la cita con búsqueda web y enlazar su `source` real (regla de `tech-stack.md`).
- [ ] Insertar el hito nuevo en la posición cronológica correcta dentro de `MILESTONES` (el render no reordena).
- [ ] Revisar que la nueva tarjeta se vea correctamente en móvil (columna única) tras el cambio.
