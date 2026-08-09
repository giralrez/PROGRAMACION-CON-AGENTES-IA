# 003 · Sección realidad

**Estado:** implementado ✅

## Qué hace

Muestra el bloque "Mientras tanto, en la realidad": un conjunto de datos duros y verificables (cifras de empleo en tecnología, GitHub Octoverse, porcentaje de código generado por IA, entre otros) que contrastan directamente con las profecías recopiladas en el timeline.

## Por qué

Cierra el argumento del sitio: el timeline documenta lo que se predijo, y esta sección documenta lo que efectivamente ha ocurrido según fuentes primarias, dejando que el contraste hable por sí solo sin necesidad de opinión adicional.

## Criterios de aceptación

- [x] La sección se ubica en `index.html` como bloque fijo (no generado dinámicamente desde `MILESTONES`, a diferencia del timeline).
- [x] Cada dato mostrado (empleo, GitHub Octoverse, % código IA, etc.) cita explícitamente su fuente y, cuando aplica, el período o fecha de corte del dato.
- [x] Ningún dato se presenta sin fuente verificable enlazada.
- [x] El diseño visual de esta sección se distingue claramente del timeline (para que el usuario entienda que está pasando de "lo que se dijo" a "lo que ha pasado"), pero mantiene el mismo sistema de tokens de `styles.css`.
- [x] La sección es legible y mantiene su jerarquía visual en dispositivos móviles.

## Fuera de alcance

- Actualización automática de las cifras vía API — los datos se actualizan manualmente en `index.html` a medida que hay fuentes nuevas o más recientes; no hay integración en vivo con GitHub Octoverse ni otras fuentes.
- Visualizaciones tipo gráfico/chart — de momento los datos se presentan como texto/cifras destacadas, no como gráficas interactivas.
