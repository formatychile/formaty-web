# Biblioteca de imágenes del blog Formaty

Este directorio contiene los recursos visuales editoriales utilizados por los artículos del blog.

## Convenciones

- Formato preferido: WebP.
- Portadas: proporción 16:9, idealmente 1600 × 900 px.
- Imágenes interiores: ancho recomendado de 1200 px como máximo.
- Optimizar peso sin degradación visual perceptible; evitar archivos innecesariamente grandes.
- Nombres descriptivos, en minúsculas y separados por guiones.
- Usar texto alternativo descriptivo en los componentes Astro.
- Mantener las imágenes originales generadas o licenciadas; no reemplazarlas por recreaciones SVG cuando se soliciten originales rasterizadas.

## Organización

- Las portadas y figuras de artículos se guardan directamente aquí.
- Convención sugerida: `[tema]-portada.webp`, `[tema]-01.webp`, `[tema]-02.webp`.

## Referencias

Los artículos deben apuntar a las imágenes mediante rutas públicas, por ejemplo:
`/images/blog/obsolescencia-portada.webp`.
