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

## Auditoría histórica de Search Console (1 de septiembre de 2025 al 28 de diciembre de 2026)

Consulta directa a la propiedad de dominio `sc-domain:formaty.cl`. Search Console devolvió las 33 URLs de página del período, sin paginación pendiente: 293 clics y 12.644 impresiones en total. La fecha de datos consolidados más reciente fue el 29 de diciembre de 2026.

Páginas con mayor rendimiento histórico:
- Limpieza interna y cambio de pasta térmica: 132 clics, 6.710 impresiones, posición media 9,85.
- Portada HTTPS: 67 clics, 1.836 impresiones, posición media 8,33.
- Actualización de componentes: 40 clics, 1.389 impresiones, posición media 8,26.
- Página antigua del parlante Soundcore Motion+: 18 clics, 570 impresiones, posición media 11,13. Se decidió retirarla definitivamente porque el producto ya no se ofrece.
- Diagnóstico y formateo premium: 15 clics, 1.125 impresiones, posición media 12,97.
- Colección general `/collections/all`: 9 clics, 474 impresiones.

La URL HTTP de la portada también registra 5 clics y 621 impresiones; se debe consolidar en HTTPS. Hay variantes inglesas con impresiones y sin clics relevantes, que se redirigen al equivalente español cuando el contenido coincide.

### Intención de búsqueda de la página de limpieza

Consulta de Search Console filtrada por la antigua URL de limpieza, del 1 de septiembre de 2025 al 28 de diciembre de 2026:
- Totales de la URL: 132 clics y 6.710 impresiones.
- Google mostró 91 consultas visibles. Esas filas solo cubren el 10,61 % de los clics y el 34,75 % de las impresiones de la URL; la mayoría de las consultas y clics no se pueden atribuir a una frase concreta porque Search Console los oculta por privacidad/volumen.
- Entre las consultas visibles con más impresiones aparecen «pasta termica para notebook» (354), «pasta termica notebook» (344), «cambio de pasta termica notebook» (315), «cambio pasta termica notebook» (259) y «limpieza y cambio de pasta termica pc» (97).

Como respuesta a esa intención, se optimizó `src/pages/servicios/limpieza-mantenimiento.astro`: el título/H1 ahora menciona limpieza de PC y Notebook y cambio de pasta térmica; la descripción aclara que el cambio se realiza cuando corresponde; se añadieron preguntas sobre cuándo cambiarla y cómo se cotiza. No se inventó un precio: se explica que depende del modelo, desmontaje, materiales y alcance, y que se informa antes de intervenir.

### Decisiones de depuración
- Se confirma la redirección de los cinco productos de servicios activos hacia sus páginas Astro equivalentes.
- La ficha `/products/💻✅-diagnostico-y-optimizacion-pc-y-notebook-completa` ofrece diagnóstico y optimización remota, además de mantenimiento físico complementario. Se asigna a `/servicios/diagnostico-optimizacion/`.
- La página Soundcore era una ficha comercial de un parlante Anker Soundcore Motion+, no un servicio técnico. Ya no aparece entre las páginas Shopify publicadas, no existe un producto coincidente en el catálogo Shopify actual ni un equivalente en Astro. El titular confirmó que el producto está obsoleto y no volverá a ofrecerse. **Retirar definitivamente la URL sin redirección**, sin redirigirla a la portada ni a un servicio. Cloudflare Pages no admite el código 410 en `_redirects`; al no existir la ruta, se servirá la página 404 personalizada. Se cubren conceptualmente las variantes con barra final y la ruta inglesa mediante el 404 general.
- `/cart` y `/en/cart` no tienen equivalencia funcional en el sitio de servicios; no redirigirlas.
- `/blogs/servicios` se consolida en `/blog/`; `/collections/all` en `/#servicios`.
- Las variantes inglesas de los cinco productos se consolidan en sus páginas de servicio en español. `/en` y `/en/` se consolidan en la portada.

Search Console no muestra ningún sitemap enviado para esta propiedad. No se ha enviado uno todavía: el sitemap de Astro se debe registrar después de publicar y comprobar el nuevo sitio en el dominio canónico.

## URLs antiguas confirmadas

### Páginas y colección

| URL antigua de Shopify | Destino / decisión | Estado |
|---|---|---|
| `/pages/quienes-somos` | `/#nosotros` | Redirección 301 preparada |
| `/pages/agenda` | `/#contacto` | Redirección 301 preparada; revisar si se debe recuperar el flujo de agenda |
| `/collections/todos-los-servicios-en-un-solo-lugar` | `/#servicios` | Redirección 301 preparada |
| `/en` y `/en/` | `/` | 301 incorporada y validada en CI |

Las rutas de páginas y colección tienen reglas para las variantes con barra final cuando fueron confirmadas. También se añadieron `/collections/all` y `/blogs/servicios`.

### Productos Shopify identificados en Search Console

| URL antigua | Destino Astro propuesto | Estado |
|---|---|---|
| `/products/diagnostico-formateo-premium-instalacion-programas-a-domicilio` | `/servicios/formateo-instalacion/` | 301 incorporada y validada en CI |
| `/products/actualizacion-de-componentes-para-computadoras-y-notebooks` | `/servicios/actualizacion-componentes/` | 301 incorporada y validada en CI |
| `/products/limpieza-interna-cambio-de-pasta-termica-notebook-y-pc` | `/servicios/limpieza-mantenimiento/` | 301 incorporada y validada en CI |
| `/products/clase-de-computacion-basica-aprende-desde-cero-con-formaty-cl` | `/servicios/clases-computacion-basica/` | 301 incorporada y validada en CI |
| `/products/%F0%9F%92%BB%E2%9C%85-diagnostico-y-optimizacion-pc-y-notebook-completa` | `/servicios/diagnostico-optimizacion/` | 301 incorporada y validada en CI |

El inventario histórico de Search Console confirma cinco URLs únicas de producto/servicio; las variantes de producto no se deben tratar como páginas independientes. El quinto producto se verificó directamente en Shopify: ofrece diagnóstico y optimización remota y también menciona mantenimiento físico.

### Políticas Shopify detectadas en enlaces internos

| URL antigua | Destino / decisión | Estado |
|---|---|---|
| `/policies/contact-information` | `/#contacto` | 301 preparada: la antigua ficha contenía datos de contacto desactualizados; se consolida en el contacto vigente del sitio nuevo |
| `/policies/privacy-policy` | `/policies/privacy-policy` | Ruta equivalente existente; comprobar contenido y canonical |
| `/policies/refund-policy` | `/policies/refund-policy` | Ruta equivalente existente; comprobar contenido y canonical |
| `/policies/shipping-policy` | `/policies/terms-of-service` | 301 preparada: el contenido antiguo trataba traslados y entregas; se incorporó una sección actualizada sobre traslado de equipos y entrega de componentes en los términos del servicio |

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

El archivo `public/_redirects` contiene 28 reglas para páginas, colecciones, blog, cinco productos de servicio, equivalentes ingleses y las dos políticas históricas de contacto y envío. La página obsoleta de Soundcore Motion+ se deja sin regla de redirección para que responda con el 404 real de Cloudflare Pages. Se excluyen deliberadamente el carrito y las políticas que requieren revisión.

El script `scripts/validate-seo-output.mjs` exige la presencia de las 28 reglas de migración en la salida de compilación.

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

## Auditoría legal y datos del proveedor (31 de diciembre de 2026)

Se revisaron las páginas legales Astro y el marco chileno aplicable al comercio electrónico:
- La identificación del proveedor ya fue confirmada por el titular e incorporada en las páginas de términos, privacidad y cancelaciones/reembolsos. Los campos identificatorios no se duplican en este inventario.
- El correo de contacto es `formatychile@gmail.com`; el teléfono publicado es `+56 9 3713 3370`.
- El artículo 7 del Decreto 6/2021 exige información de identificación y contacto del proveedor en plataformas propias, incluidos nombre/razón social o nombre de fantasía, RUT/RUN, domicilio legal y medios de contacto; si se trata de una persona jurídica, también su representante legal. La información fue incorporada en las tres páginas legales, pero su adecuación jurídica y la conveniencia de publicar un domicilio residencial deben revisarse antes del cambio de dominio.
- El sitio mantiene páginas de privacidad, términos y cancelaciones/reembolsos. Se resolvieron las dos rutas históricas: `/policies/contact-information` redirige al contacto vigente y `/policies/shipping-policy` a los términos del servicio, donde se añadió una sección sobre traslado de equipos y entrega de componentes. No se añadió una política de despacho de productos que no refleje la operación actual.
- La política de privacidad cita la Ley 19.628 como marco vigente al 31-12-2026. La Ley 21.719, modificada por Ley 21.855, entra en vigor el 15-10-2027; planificar revisión de la política y procesos de datos antes de esa fecha.
- Las tres páginas legales fueron compiladas por CI y publicadas en el despliegue Pages `https://f78ffd11.formaty-web.pages.dev`. El estado del despliegue figura como `success`. La verificación HTTP externa del preview no pudo completarse desde la herramienta de navegación, por lo que no se declara comprobación manual de contenido servido.

**Bloqueo previo a asociar el dominio principal:** resolver las dos rutas legales faltantes, revisar el texto legal y la exposición del domicilio, y completar pruebas funcionales/HTTP. No asociar `formaty.cl` ni cambiar DNS hasta cerrar estos puntos.

## Estado de Cloudflare Pages (31 de diciembre de 2026)

Comprobación de solo lectura del proyecto `formaty-web`:
- Repositorio conectado: `formatychile/formaty-web`, rama de producción `main`.
- Comando de compilación: `npm run build`; directorio de salida: `dist`.
- Último despliegue de producción de Pages al 31-12-2026: exitoso, desde el commit `91e5a61b` (identificación del proveedor en la política de reembolsos).
- URL del despliegue: `https://f78ffd11.formaty-web.pages.dev`; alias del proyecto: `https://formaty-web.pages.dev`.
- El despliegue completó las etapas `queued`, `initialize`, `clone_repo`, `build` y `deploy`, todas con estado `success`.
- Dominios personalizados asociados al proyecto: ninguno. `formaty.cl` todavía no está asociado a Pages.
- No se modificaron dominios, registros DNS ni la configuración de Shopify. La URL `pages.dev` permite revisar el nuevo sitio sin cambiar el dominio principal.

La asociación del dominio personalizado y cualquier cambio DNS quedan pendientes de autorización explícita y de completar las pruebas del sitio.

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


## Auditoría DNS previa a la migración (31 de diciembre de 2026)

Consulta de solo lectura a Cloudflare:
- La zona `formaty.cl` ya está activa en Cloudflare (zona completa); no se requiere cambiar nameservers.
- Nameservers activos: `elinore.ns.cloudflare.com` y `louis.ns.cloudflare.com`.
- El registro A del dominio raíz apunta actualmente a Shopify (`23.227.38.65`), sin proxy de Cloudflare.
- El CNAME de `www` apunta actualmente a `78fe3d-18.myshopify.com`, sin proxy.
- El correo está configurado con Zoho: tres registros MX (`mx.zoho.com`, `mx2.zoho.com`, `mx3.zoho.com`), SPF `include:zohomail.com` y DKIM `zmail._domainkey`.
- Se conserva un TXT de verificación de Google Search Console y un CNAME de verificación Zoho.
- El proyecto Pages `formaty-web` todavía no tiene dominios personalizados asociados. No se han modificado registros DNS ni se ha asociado `formaty.cl` al proyecto.

**Condición de corte:** al asociar el dominio y cambiar los registros web, conservar íntegros los MX, SPF, DKIM, verificación de Google y verificación Zoho. Solo deben cambiar los registros web del apex y `www`; no modificar nameservers ni registros de correo.
