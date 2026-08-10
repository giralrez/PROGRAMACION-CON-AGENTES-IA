# 007 · Feed RSS de profecías — Plan

_Cómo se implementa lo descrito en `spec.md`. Debe respetar la `constitution/tech-stack.md`._

## Enfoque

Una Route Handler de App Router (`src/app/feed.xml/route.ts`) exporta `GET()` que construye el XML con `timelineEvents` y lo devuelve con `Response`. Al no leer `request` ni usar funciones dinámicas, Next prerenderiza la ruta como estática en `next build`. Los `pubDate` se derivan de `event.year` (mes/día 01 como cota mínima conservadora).

## Implementación

1. Crear `src/app/feed.xml/route.ts`:
   - Constante `SITE_URL` con fallback local (`https://example.com` si no hay `NEXT_PUBLIC_SITE_URL`).
   - Función `escapeXml()` para textos con `&`, `<`, `>`, `"`, `'`.
   - Función `toRfc822(year: number)` → fecha `01 Jan YYYY` en formato RFC 822 (con la primera letra del mes de `event.date` si es parseable; si no, enero).
   - `GET()`: `<rss version="2.0">` → `<channel>` con title "Profecías Incumplidas", link `SITE_URL`, description, language es, lastBuildDate, y un `<item>` por evento.
   - `Response` con `Content-Type: application/rss+xml; charset=utf-8`.
2. `layout.tsx`: `metadata.alternates = { types: { "application/rss+xml": "/feed.xml" } }`.
3. Verificación: `next build` debe listar la ruta como `○` (estática); `curl /feed.xml` devuelve XML bien formado.

## Decisiones

- **Route Handler estático, no archivo manual** — el feed se genera del mismo array que la página; no hay contenido duplicado que mantener (coherente con "contenido vivo, código quieto").
- **`pubDate` conservador** — se usa el año del evento (1 de enero) para evitar inventar fechas; el `lastBuildDate` del canal sí refleja la fecha real de build.
- **`SITE_URL` por entorno** — permite desplegar con dominio propio sin tocar código; fallback local para dev.

## Riesgos

- **XML con caracteres especiales en las citas** — mitigado con `escapeXml()`.
- **Enlaces absolutos** — sin `SITE_URL` real el feed apunta al fallback; se documenta que hay que definir la variable en el despliegue.
