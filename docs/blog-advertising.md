# Espacios publicitarios del blog

La publicidad del blog se limita a dos ubicaciones: columnas laterales en escritorio y un espacio al final del artículo. No insertar anuncios dentro del cuerpo del contenido, entre párrafos, en la cabecera ni entre elementos de navegación.

## Componentes

- `src/components/ads/AdSlot.astro`: espacio publicitario reutilizable. Está desactivado por defecto mediante `enabled={false}`.
- `src/components/ads/BlogAdLayout.astro`: distribución con columnas laterales y espacio final.

## Comportamiento responsive

- Escritorio amplio: permite columnas laterales a ambos lados.
- Hasta 1180 px: oculta las columnas laterales para proteger el ancho de lectura.
- Móvil: mantiene únicamente el espacio al final del artículo.
- Los espacios laterales usan formato skyscraper; el espacio final es adaptable.

## Uso previsto

En una futura página de artículo, envolver el contenido con `BlogAdLayout` y activar los espacios individualmente solo cuando exista una creatividad publicitaria válida. Los slots laterales deben seguir desactivados en pantallas estrechas.

No se integra todavía ningún proveedor publicitario ni se inyectan scripts de terceros.
