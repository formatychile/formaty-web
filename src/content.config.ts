import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { categories, subcategories, tags, topics, contentTypes } from './data/blog/taxonomy';

const categoryIds = categories.map((item) => item.id) as [string, ...string[]];
const subcategoryIds = subcategories.map((item) => item.id) as [string, ...string[]];
const tagIds = [...tags] as [string, ...string[]];
const topicIds = topics.map((item) => item.id) as [string, ...string[]];
const contentTypeIds = contentTypes.map((item) => item.id) as [string, ...string[]];

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string().min(5).max(100),
    description: z.string().min(20).max(220),
    coverImage: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Formaty'),
    category: z.enum(categoryIds),
    subcategory: z.enum(subcategoryIds).optional(),
    tags: z.array(z.enum(tagIds)).default([]),
    topics: z.array(z.enum(topicIds)).default([]),
    contentType: z.enum(contentTypeIds),
    readingTime: z.number().int().positive().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(true),
    relationships: z.object({
      parent: z.string().nullable().default(null),
      related: z.array(z.string()).default([]),
      prerequisite: z.array(z.string()).default([]),
      next: z.string().nullable().default(null),
      alternative: z.array(z.string()).default([]),
      reference: z.array(z.string()).default([]),
    }).default({}),
  }).superRefine((article, ctx) => {
    if (article.subcategory) {
      const subcategory = subcategories.find((item) => item.id === article.subcategory);
      if (!subcategory || subcategory.categoryId !== article.category) {
        ctx.addIssue({
          code: 'custom',
          path: ['subcategory'],
          message: 'La subcategoría debe pertenecer a la categoría seleccionada.',
        });
      }
    }
    const relationships = [
      ...article.relationships.related,
      ...article.relationships.prerequisite,
      ...article.relationships.alternative,
      ...article.relationships.reference,
      ...(article.relationships.parent ? [article.relationships.parent] : []),
      ...(article.relationships.next ? [article.relationships.next] : []),
    ];
    if (new Set(relationships).size !== relationships.length) {
      ctx.addIssue({
        code: 'custom',
        path: ['relationships'],
        message: 'No repitas el mismo artículo en varias relaciones.',
      });
    }
  }),
});

export const collections = { blog };
