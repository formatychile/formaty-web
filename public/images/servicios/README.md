# Imágenes de los servicios de Formaty

Sube aquí una imagen por servicio. Para que aparezca automáticamente, conserva exactamente estos nombres:

- `clases-computacion-basica.webp`
- `diagnostico-optimizacion.webp`
- `limpieza-mantenimiento.webp`
- `actualizacion-componentes.webp`
- `formateo-instalacion.webp`

## Cómo reemplazar una imagen

1. En GitHub, abre la carpeta `public/images/servicios/`.
2. Selecciona **Add file → Upload files**.
3. Arrastra la imagen nueva y utiliza el nombre exacto de la lista.
4. Si el archivo ya existe, GitHub te permitirá reemplazarlo mediante la edición del archivo o subirlo desde la interfaz web.
5. Confirma con **Commit changes** en la rama `main`. Cloudflare Pages publicará el cambio automáticamente.

Recomendaciones: formato WebP, proporción horizontal 4:3 o 16:9, ancho de 1200 a 1600 px y peso ideal inferior a 300 KB. Evita espacios y tildes en los nombres.

Cada página declara su imagen en una sola línea `const image = '/images/servicios/nombre.webp';`. Si en el futuro quieres cambiar la ruta o el nombre, modifica esa línea en la página correspondiente.

Mientras no exista el archivo, la página muestra un marcador visual indicando dónde subirlo.
