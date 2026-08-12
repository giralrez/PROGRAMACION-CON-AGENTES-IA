# 004 · Filtro y búsqueda

**Estado:** planificado

## Qué hace

Permite filtrar el timeline de profecías en cliente: una búsqueda de texto libre y dos selectores (figura y año) que restringen las tarjetas visibles. Muestra el número de resultados ("N de 12 folios") y un botón para limpiar los filtros.

## Por qué

El timeline crece con cada profecía nueva; hoy las 12 tarjetas se muestran todas de golpe. El filtro convierte el archivo en algo explorable (buscar a un CEO concreto, un año concreto) sin añadir complejidad de servidor ni librerías.

## Criterios de aceptación

- [ ] La búsqueda de texto recorre al menos `figure`, `company`, `quote`, `context`, `interest` y `reality` de cada predicción.
- [ ] Los selectores de figura y año se alimentan de los valores únicos presentes en `timelineEvents` (no hardcodeados).
- [ ] Los filtros se combinan (texto + figura + año) y aplican en cliente, sin recargar la página ni peticiones extra.
- [ ] Se muestra el conteo de resultados ("N de 12") y cambia al aplicar filtros.
- [ ] El botón "limpiar" restaura el estado inicial (sin filtros).
- [ ] Con filtros activos, las tarjetas que no coinciden no se renderizan (ni dejan huecos vacíos).
- [ ] El estado de los filtros se conserva al alternar entre modo oscuro/claro.
- [ ] `tsc --noEmit` y `eslint` pasan sin errores ni warnings.

## Fuera de alcance

- Filtrado por fecha exacta o rango — basta con año.
- Ordenación (cronológica es la única) — no aplica.
- Filtros en el servidor vía `searchParams` — se decide en cliente por simplicidad (feature 004, plan).
