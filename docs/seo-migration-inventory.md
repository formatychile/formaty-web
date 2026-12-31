# Inventario de migración SEO: Shopify → Astro

Última revisión: 31 de diciembre de 2026  
Repositorio: `formatychile/formaty-web`  
Dominio canónico previsto: `https://formaty.cl`

## Criterio de migración acordado

La migración no busca reproducir íntegramente la antigua tienda Shopify. Se rescatará únicamente el contenido, las URLs y las señales SEO que sigan siendo útiles para el nuevo Formaty.

- Conservar o redirigir con 301 las URLs antiguas que tengan un equivalente real en el sitio nuevo.
- No recrear páginas, productos, idiomas ni estructuras de Shopify solo por conservarlas.
- No redirigir páginas irrelevantes a la portada: si no existe un equivalente útil, se podrá retirar la URL y dejar que responda 404 o 410 cuando la migración esté desplegada y comprobada.
- Mantener las políticas legales/comerciales que sigan siendo necesarias, adaptadas a la operación actual; retirar las que ya no correspondan solo después de revisar su contenido.
- No retirar Shopify ni cambiar DNS hasta verificar el despliegue, las redirecciones y la indexación del nuevo sitio.

## URLs antiguas confirmadas

### Páginas y colección

| URL antigua de Shopify | Destino / decisión | Estado |
|---|---|---|
| `/pages/quienes-somos` | `/#nosotros` | Redirección 301 preparada |
| `/pages/agenda` | `/#contacto` | Redirección 301 preparada; revisar si se debe recuperar el flujo de agenda |
| `/collections/todos-los-servicios-en-un-solo-lugar` | `/#servicios` | Redirección 301 preparada |
| `/en` | No recrear por defecto; evaluar retirada si no se decide mantener contenido inglés | Pendiente de decisión |

Las tres primeras rutas también tienen reglas para sus variantes terminadas en `/`.

### Productos Shopify identificados en Search Console

| URL antigua | Destino Astro propuesto | Estado |
|---|---|---|
| `/products/diagnostico-formateo-premium-instalacion-programas-a-domicilio` | `/servicios/formateo-instalacion/` | 301 propuesta; pendiente de incorporar y validar |
| `/products/actualizacion-de-componentes-para-computadoras-y-notebooks` | `/servicios/actualizacion-componentes/` | 301 propuesta; pendiente de incorporar y validar |
| `/products/limpieza-interna-cambio-de-pasta-termica-notebook-y-pc` | `/servicios/limpieza-mantenimiento/` | 301 propuesta; pendiente de incorporar y validar |
| `/products/clase-de-computacion-basica-aprende-desde-cero-con-formaty-cl` | `/servicios/clases-computacion-basica/` | 301 propuesta; pendiente de incorporar y validar |

Los informes compartidos muestran 37 elementos de fichas de comerciantes asociados a estas cuatro URLs únicas. Las variantes de producto no se deben tratar como páginas independientes.

### Políticas Shopify detectadas en enlaces internos

| URL antigua | Destino / decisión | Estado |
|---|---|---|
| `/policies/contact-information` | Revisar equivalencia con la sección de contacto | Pendiente |
| `/policies/privacy-policy` | `/policies/privacy-policy` | Ruta equivalente existente; comprobar contenido y canonical |
| `/policies/refund-policy` | `/policies/refund-policy` | Ruta equivalente existente; comprobar contenido y canonical |
| `/policies/shipping-policy` | Revisar si corresponde una página de cobertura y atención a domicilio | Pendiente |

No se deben crear políticas nuevas automáticamente ni redirigir políticas distintas entre sí. Revisar el contenido antiguo antes de decidir si se conserva, adapta o retira.

## Evidencia de enlaces internos

El informe compartido de páginas internas más enlazadas registra 161 enlaces hacia 12 destinos:
- Agenda: 33.
- Inicio: 19.
- Versión inglesa `/en`: 17.
- Colección de servicios: 16.
- Cuatro políticas: 16 cada una.
- Cuatro productos: 3 cada uno.

Estos datos sirven para priorizar la revisión, pero no prueban por sí solos que todas las URLs estén indexadas ni que reciban tráfico orgánico.

## Criterios para completar el inventario

1. Usar sitemap histórico, Search Console y enlaces internos como fuentes de URLs; no inventar rutas por analogía.
2. Elegir una página equivalente solo cuando coincidan el contenido y la intención de búsqueda.
3. Priorizar la conservación de páginas con enlaces internos, impresiones, clics o enlaces externos relevantes.
4. Retirar lo que no aporte al nuevo sitio; no crear equivalentes artificiales solo para conservar el legado.
5. Mantener las redirecciones 301 útiles durante al menos un año después de la migración y revisar enlaces externos que sigan apuntando a Shopify.
6. Comprobar las respuestas HTTP de las URLs antiguas después del despliegue.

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

## Redirecciones actualmente definidas

El archivo `public/_redirects` contiene seis reglas para las tres URLs antiguas confirmadas de páginas y colección, con y sin barra final. Las cuatro redirecciones de productos propuestas en este inventario todavía no se han incorporado.

El script `scripts/validate-seo-output.mjs` comprueba que las seis reglas actuales estén presentes en la salida de compilación. Debe actualizarse cuando se aprueben nuevas reglas.

## Antecedentes que requieren revisión antes de publicar

- La antigua agenda utilizaba el enlace de Calendly `https://calendly.com/formaty/formateo`. Confirmar que siga vigente y decidir si la URL antigua de agenda debe llevar directamente a Calendly o a la sección de contacto del nuevo sitio.
- La versión `/en` tenía 17 enlaces internos. No se recreará por defecto; revisar si contenía contenido inglés original o si era una variante automática.
- Revisar el contenido de las políticas antiguas antes de retirar o redirigir sus URLs.
- No se agregan rutas como `/pages/trabajos-anteriores` ni `/pages/agenda-tu-servicio` porque no están confirmadas en el inventario disponible.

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

El inventario se está ampliando con informes de Search Console compartidos por el usuario. Todavía no se dispone del sitemap histórico completo ni de un inventario exhaustivo de URLs de Shopify. Las decisiones de conservación y retirada se tomarán a partir de la evidencia disponible, sin reconstruir la tienda antigua por completo.

## Auditoría directa de Shopify (31 de diciembre de 2026)

Consulta de solo lectura a la tienda conectada Formaty (`formaty.cl`). No se modificó ni eliminó contenido.

- Plan de Shopify reportado: Pause and Build. Moneda CLP; país Chile; zona horaria America/Santiago.
- Catálogo: 5 productos, todos con estado ACTIVE y totalInventory 0. En conjunto contienen 40 variantes. Esto describe el estado administrativo consultado; no confirma disponibilidad de venta ni actividad comercial.
- Los cuatro productos históricos identificados en Search Console siguen presentes en Shopify. También existe un producto adicional: «Diagnóstico y optimización PC y Notebook completa - Online o domicilio», con tres variantes y handle `💻✅-diagnostico-y-optimizacion-pc-y-notebook-completa`. Su URL y equivalencia en Astro requieren evaluación antes de decidir conservarla o retirarla.
- Páginas Shopify publicadas: «¿Quiénes somos?» (`/pages/quienes-somos`) y «Agenda tu servicio» (`/pages/agenda`).
- Colecciones: una, «Todos los servicios en un solo lugar» (`/collections/todos-los-servicios-en-un-solo-lugar`).
- Temas: 14 registrados; uno tiene rol `MAIN`. El tema principal aparece con el nombre «Copia de Copia de Formaty — Rediseño 2026 — UXU…». Hay varios temas de respaldo y rediseño no publicados. No se ha borrado, editado ni publicado ningún tema.
- La tienda conectada conserva el dominio principal `https://formaty.cl` y el dominio Shopify `nbhexf-wy.myshopify.com`.

Este inventario directo confirma que los cuatro productos históricos siguen activos en Shopify y revela un quinto producto que no figuraba en los informes SEO compartidos. Antes de retirar Shopify, se debe decidir si el producto adicional tiene equivalente útil en Astro y revisar el contenido de páginas y políticas. No se harán eliminaciones masivas por defecto.

## Revisión legal futura: protección de datos

La política de privacidad actualmente referencia la Ley N.º 19.628. La Ley N.º 21.855, publicada el 23 de noviembre de 2026, modificó la entrada en vigencia de la Ley N.º 21.719 al **15 de octubre de 2027**. Programar una revisión de la política de privacidad y de los procesos de tratamiento de datos antes de esa fecha; no reemplazar la referencia normativa antes de que corresponda. Fuente oficial: Biblioteca del Congreso Nacional, Ley N.º 21.855: https://www.bcn.cl/leychile/navegar?idNorma=1230520.
