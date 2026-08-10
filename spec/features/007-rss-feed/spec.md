# 007 · Feed RSS de profecías

**Estado:** planificado

## Qué hace

Genera un feed RSS 2.0 estático (`/feed.xml`) a partir del array `timelineEvents`: un `<item>` por predicción con su cita, fecha, figura y enlace directo a la tarjeta (`#id`). La página lo anuncia con `<link rel="alternate" type="application/rss+xml">`.

## Por qué

Las profecías son contenido que cambia con el tiempo (citas nuevas). Un feed permite a los lectores suscribirse y enterarse de cada predicción nueva sin volver al sitio, reutilizando la única fuente de verdad (`timelineEvents`) sin duplicar contenido.

## Criterios de aceptación

- [ ] `GET /feed.xml` devuelve XML válido con `Content-Type: application/rss+xml` y cabecera `application/rss+xml; charset=utf-8`.
- [ ] El canal declara `title`, `link`, `description`, `language="es"` y `lastBuildDate` coherente.
- [ ] Hay un `<item>` por predicción con `title` (figura + fecha), `link` (a la ancla `#id` de la tarjeta), `description` (la cita) y `pubDate` derivado de la fecha del evento.
- [ ] La ruta se prerenderiza como estático (no es dinámica por request).
- [ ] `layout.tsx` anuncia el feed con `metadata.alternates.types["application/rss+xml"]`.
- [ ] El XML es bien formado (se valida con un parser o inspección).
- [ ] `tsc --noEmit` y `eslint` pasan sin errores ni warnings.

## Fuera de alcance

- Feed Atom o JSON Feed — solo RSS 2.0 por simplicidad.
- Suscripción/gestión de lectores — el feed es un archivo estático servido tal cual.
- Dominio configurable en runtime — la URL base es una constante (con `NEXT_PUBLIC_SITE_URL` si se define en el entorno).
