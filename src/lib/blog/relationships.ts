import type { CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blog'>;
export type RelationshipKey = 'parent' | 'related' | 'prerequisite' | 'next' | 'alternative' | 'reference';

export interface RelationshipIssue {
  articleId: string;
  relation: RelationshipKey;
  targetId: string;
  reason: 'missing' | 'self-reference';
}

export interface ResolvedRelationships {
  parent: BlogEntry | null;
  related: BlogEntry[];
  prerequisite: BlogEntry[];
  next: BlogEntry | null;
  alternative: BlogEntry[];
  reference: BlogEntry[];
}

export interface ArticleGraph {
  byId: Map<string, BlogEntry>;
  relationships: Map<string, ResolvedRelationships>;
  issues: RelationshipIssue[];
}

const relationKeys: RelationshipKey[] = ['parent', 'related', 'prerequisite', 'next', 'alternative', 'reference'];

function targetsFor(entry: BlogEntry, key: RelationshipKey): string[] {
  const value = entry.data.relationships[key];
  if (key === 'parent' || key === 'next') return value ? [value] : [];
  return value;
}

/** Resuelve relaciones declaradas en frontmatter contra artículos existentes. */
export function buildArticleGraph(entries: BlogEntry[]): ArticleGraph {
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  const relationships = new Map<string, ResolvedRelationships>();
  const issues: RelationshipIssue[] = [];

  for (const entry of entries) {
    const resolved = {} as ResolvedRelationships;
    for (const key of relationKeys) {
      const found: BlogEntry[] = [];
      for (const targetId of targetsFor(entry, key)) {
        if (targetId === entry.id) {
          issues.push({ articleId: entry.id, relation: key, targetId, reason: 'self-reference' });
          continue;
        }
        const target = byId.get(targetId);
        if (!target) {
          issues.push({ articleId: entry.id, relation: key, targetId, reason: 'missing' });
          continue;
        }
        found.push(target);
      }
      if (key === 'parent' || key === 'next') resolved[key] = found[0] ?? null;
      else resolved[key] = found;
    }
    relationships.set(entry.id, resolved);
  }
  return { byId, relationships, issues };
}

/** Recomienda contenido publicado según coincidencia de temas, etiquetas y categoría. */
export function recommendArticles(current: BlogEntry, candidates: BlogEntry[], limit = 4): BlogEntry[] {
  const topics = new Set(current.data.topics);
  const tags = new Set(current.data.tags);
  return candidates
    .filter((entry) => entry.id !== current.id && !entry.data.draft)
    .map((candidate) => {
      const sharedTopics = candidate.data.topics.filter((topic) => topics.has(topic)).length;
      const sharedTags = candidate.data.tags.filter((tag) => tags.has(tag)).length;
      const sameCategory = candidate.data.category === current.data.category ? 1 : 0;
      return { candidate, score: sharedTopics * 5 + sharedTags * 2 + sameCategory };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.candidate.data.pubDate.valueOf() - a.candidate.data.pubDate.valueOf())
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}

/** Obtiene relaciones editoriales explícitas sin duplicados ni borradores. */
export function getExplicitRelated(graph: ArticleGraph, articleId: string, limit = 4): BlogEntry[] {
  const relations = graph.relationships.get(articleId);
  if (!relations) return [];
  const ordered = [
    ...relations.related, ...relations.alternative, ...relations.reference,
    ...relations.prerequisite, ...(relations.parent ? [relations.parent] : []),
    ...(relations.next ? [relations.next] : []),
  ];
  return [...new Map(ordered.filter((entry) => !entry.data.draft).map((entry) => [entry.id, entry])).values()].slice(0, limit);
}
