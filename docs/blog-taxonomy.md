# Diccionario editorial del blog de Formaty

Este documento define la clasificación interna del contenido. No establece decisiones de indexación, posicionamiento ni configuración SEO.

La fuente central de identificadores está en `src/data/blog/taxonomy.ts`. Los identificadores se escriben en minúsculas, sin tildes y con guiones. Una vez publicados artículos que los utilizan, no deben renombrarse sin migrar sus referencias.

## Categorías

| ID | Nombre | Alcance |
|---|---|---|
| `computacion` | Computación | Hardware, componentes, arquitectura, periféricos y compatibilidad. |
| `mantenimiento` | Mantenimiento | Diagnóstico, limpieza, reparación, temperaturas y prevención. |
| `software` | Software | Sistemas operativos, aplicaciones, drivers y configuración. |
| `seguridad-digital` | Seguridad digital | Malware, privacidad, protección y recuperación. |
| `guias-tutoriales` | Guías y tutoriales | Procedimientos prácticos y soluciones paso a paso. |
| `tecnologia` | Tecnología | Innovación, IA, tendencias, análisis y divulgación. |

Cada artículo utiliza una categoría principal. La categoría indica el área temática, no el formato del artículo.

## Subcategorías

Las subcategorías pertenecen a una sola categoría. No se deben duplicar bajo varias categorías para resolver una clasificación ambigua. Si un contenido cruza áreas, se elige la categoría que mejor representa su propósito y se complementa con etiquetas y temas.

El catálogo vigente está definido en `taxonomy.ts`.

## Etiquetas

Las etiquetas son conceptos transversales y reutilizables: sistemas, fabricantes, componentes, problemas, tecnologías y procesos.

Reglas:
- Reutilizar una etiqueta existente antes de crear otra.
- Usar identificadores singulares y consistentes.
- No crear etiquetas genéricas como `consejos`, `informática` o `interesante`.
- No convertir automáticamente cada modelo o versión en una etiqueta.
- Evitar sinónimos duplicados; elegir una forma canónica.

## Temas

Los temas agrupan artículos que construyen conocimiento alrededor de un asunto, aunque pertenezcan a categorías distintas. Un artículo puede tener un tema principal y, excepcionalmente, uno secundario.

Catálogo inicial:
- `optimizacion-de-computadores`
- `instalacion-de-windows`
- `almacenamiento-y-datos`
- `seguridad-informatica-domestica`
- `mantenimiento-de-notebooks`

## Formatos editoriales

- `quick-solution`: solución rápida.
- `guide`: guía práctica.
- `technical-article`: artículo técnico.
- `comparison`: comparativa y análisis.
- `explainer`: divulgación tecnológica.

El formato define el tratamiento editorial y la profundidad, no la categoría.

## Relaciones entre artículos

- `parent`: artículo principal que organiza contenidos subordinados.
- `related`: contenido complementario.
- `prerequisite`: lectura previa recomendada.
- `next`: continuación secuencial.
- `alternative`: solución o enfoque alternativo.
- `reference`: contenido técnico de consulta.

Las relaciones deben ser explícitas y apuntar a identificadores o slugs existentes. No crear enlaces automáticos solo porque dos artículos compartan etiquetas.

## Reglas de calidad y mantenimiento

1. Un artículo debe tener una categoría principal y un formato editorial.
2. La subcategoría debe pertenecer a la categoría seleccionada.
3. Las etiquetas deben aportar conceptos específicos y no repetir la categoría.
4. Los temas deben representar conjuntos de artículos con continuidad conceptual.
5. Las relaciones editoriales deben ser útiles para el lector y mantenerse actualizadas.
6. No crear nuevas categorías por una publicación aislada.
7. Revisar el catálogo periódicamente y consolidar duplicados antes de ampliar vocabulario.

## Ejemplo de metadatos

```yaml
---
title: "Cómo mejorar el rendimiento de Windows 11"
description: "Métodos para diagnosticar y optimizar Windows."
pubDate: 2026-12-28
category: "software"
subcategory: "windows"
tags:
  - windows-11
  - rendimiento
  - optimizacion
topics:
  - optimizacion-de-computadores
contentType: "guide"
draft: true
relationships:
  parent: null
  related: []
  prerequisite: []
  next: null
  alternative: []
  reference: []
---
```

Este ejemplo ilustra el vocabulario; no representa un artículo publicado.
