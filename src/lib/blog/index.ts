import { getCollection } from 'astro:content';
import {
  buildArticleGraph,
  getExplicitRelated,
  recommendArticles,
  type BlogEntry,
} from './relationships';

export async function getBlogEntries(): Promise<BlogEntry[]> {
  const entries = await getCollection('blog', ({ data }) => !data.draft);
  return entries.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getBlogArticle(slug: string): Promise<BlogEntry | undefined> {
  const entries = await getBlogEntries();
  return entries.find((entry) => entry.id === slug);
}

export async function getBlogArticleContext(article: BlogEntry) {
  const entries = await getBlogEntries();
  const graph = buildArticleGraph(entries);
  const explicit = getExplicitRelated(graph, article.id, 4);
  const explicitIds = new Set(explicit.map((entry) => entry.id));
  const recommendations = recommendArticles(article, entries, 4)
    .filter((entry) => !explicitIds.has(entry.id))
    .slice(0, Math.max(0, 4 - explicit.length));

  return {
    relationships: graph.relationships.get(article.id),
    relatedArticles: [...explicit, ...recommendations],
    relationshipIssues: graph.issues,
  };
}
