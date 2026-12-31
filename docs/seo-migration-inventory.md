# Inventario de migración SEO: Shopify → Astro

Última revisión: 30 de diciembre de 2026  
Repositorio: `formatychile/formaty-web`  
Dominio canónico previsto: `https://formaty.cl`

## URLs antiguas confirmadas

Estas rutas fueron identificadas en el inventario de la migración. Se incluyen variantes con y sin barra final porque pueden aparecer en enlaces históricos.

| URL antigua de Shopify | Destino en Astro | Estado |
|---|---|---|
| `/pages/quienes-somos` | `/#nosotros` | Redirección 301 preparada |
| `/pages/agenda` | `/#contacto` | Redirección 301 preparada; revisar si se debe recuperar el flujo de agenda |
| `/collections/todos-los-servicios-en-un-solo-lugar` | `/#servicios` | Redirección 301 preparada |

Las mismas reglas están definidas para las variantes terminadas en `/`.

## Antecedentes que requieren revisión antes de publicar

- La antigua agenda utilizaba el enlace de Calendly `https://calendly.com/formaty/formateo`. Confirmar que siga vigente y decidir si la URL antigua de agenda debe llevar directamente a Calendly o a la sección de contacto del nuevo sitio.
- La colección de servicios se encontraba en Shopify bajo el identificador `todos-los-servicios-en-un-solo-lugar`; el nuevo sitio presenta los servicios en la sección `/#servicios` y en páginas individuales.
- No se agregan rutas como `/pages/trabajos-anteriores` ni `/pages/agenda-tu-servicio` porque no están confirmadas en el inventario disponible.

## Rutas actuales de Astro observadas en el repositorio

- `/` — página principal.
- `/servicios/formateo-instalacion/`
- `/servicios/limpieza-mantenimiento/`
- `/servicios/diagnostico-optimizacion/`
- `/servicios/actualizacion-componentes/`
- `/servicios/clases-computacion-basica/`
- `/blog/` y artículos publicados bajo `/blog/{slug}/`.
- `/policies/privacy-policy`
- `/policies/terms-of-service`
- `/policies/refund-policy`

## Criterios para completar el inventario

1. No inventar rutas antiguas por analogía con los nombres de las secciones nuevas.
2. Recuperar las URLs históricas desde el sitemap de Shopify, exportación de contenido, Search Console o analítica antes de añadir más redirecciones.
3. Para cada URL, elegir una página equivalente con contenido e intención similares. Evitar redirigir masivamente a la portada.
4. Mantener las redirecciones 301 durante al menos un año después de la migración y revisar enlaces externos que sigan apuntando a Shopify.
5. No retirar Shopify ni cambiar DNS hasta verificar el despliegue, las redirecciones y la indexación del nuevo sitio.

## Automatización

El archivo `public/_redirects` contiene las reglas de Cloudflare Pages.  
El script `scripts/validate-seo-output.mjs` comprueba que las seis reglas confirmadas estén presentes en la salida de compilación.

La validación del repositorio no demuestra que las redirecciones estén activas en producción: eso requiere un despliegue y una prueba HTTP posterior.


## Revisión legal futura: protección de datos

La política de privacidad actualmente referencia la Ley N.º 19.628. La Ley N.º 21.855, publicada el 23 de noviembre de 2026, modificó la entrada en vigencia de la Ley N.º 21.719 al **15 de octubre de 2027**. Programar una revisión de la política de privacidad y de los procesos de tratamiento de datos antes de esa fecha; no reemplazar la referencia normativa antes de que corresponda. Fuente oficial: Biblioteca del Congreso Nacional, Ley N.º 21.855: https://www.bcn.cl/leychile/navegar?idNorma=1230520.

## Estado técnico de validación (31 de diciembre de 2026)

- Se incorporó una página personalizada `/404.html`, marcada `noindex,follow` y excluida del sitemap.
- El validador de compilación comprueba que cada página generada tenga un único canonical del mismo origen y correspondiente a su ruta; también exige `noindex,follow` en la página 404 y en las páginas de taxonomía.
- Se comprueban enlaces y recursos locales, destinos HTML y anclas. La última ejecución verificó 890 referencias locales en 94 páginas HTML.
- Se incorporó `package-lock.json` (lockfile v3) y CI instala dependencias con `npm ci` para mantener versiones reproducibles.
- La auditoría de dependencias registró cero vulnerabilidades y la barrera de CI bloquea alertas críticas o altas.
- Las opiniones del carrusel ya no muestran puntuación agregada ni fechas relativas estáticas. Se conservan las citas individuales y sus enlaces al perfil de Formaty en Google Maps; antes de publicar conviene comprobar que cada cita siga correspondiendo a una reseña vigente.

La validación automatizada comprueba el contenido generado, pero no sustituye la prueba HTTP de producción, la revisión editorial ni la comprobación manual de la información comercial.

## Auditoría de dependencias externas (31 de diciembre de 2026)

- Se reemplazó la imagen de la sección «Sobre Formaty» que apuntaba al CDN de Shopify por el recurso local `/images/servicios/actualizacion-componentes.webp`.
- El validador de compilación ahora recorre HTML y CSS generados y falla si detecta referencias a `cdn.shopify.com`.
- Se conserva el widget de Instagram de SociableKIT como integración externa independiente. Su funcionamiento depende de ese proveedor y debe probarse en el sitio publicado; no se ha sustituido ni eliminado.
- La ejecución CI posterior al cambio terminó correctamente: instalación `npm ci`, auditoría de dependencias, barrera de vulnerabilidades y compilación/validación SEO.

## Límite actual del inventario histórico

El repositorio documenta tres URLs antiguas confirmadas de Shopify y sus variantes con barra final. No contiene un sitemap histórico completo, exportación de Shopify ni exportación de Search Console que permita ampliar ese inventario con seguridad. No se añadirán redirecciones por suposición. Para completar esa fase hace falta una fuente histórica de URLs; hasta entonces se mantienen las seis reglas confirmadas.
