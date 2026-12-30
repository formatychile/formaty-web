import { readFile, access } from 'node:fs/promises';
import path from 'node:path';

const DIST = path.resolve('dist');
const SITE = 'https://formaty.cl';
const TAXONOMY_PATH = /\/blog\/(categoria|etiqueta|subcategoria|tema)\//i;

function fail(message) {
  console.error(`SEO validation failed: ${message}`);
  process.exitCode = 1;
}

function locations(xml, label) {
  if (!/<(?:urlset|sitemapindex)\b/i.test(xml)) {
    throw new Error(`${label} no parece ser un sitemap XML válido.`);
  }
  const matches = [...xml.matchAll(/<loc>\s*([\s\S]*?)\s*<\/loc>/gi)];
  return matches.map((match) => match[1]
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .trim());
}

async function readRequired(file) {
  try {
    await access(file);
    return await readFile(file, 'utf8');
  } catch {
    throw new Error(`Falta el archivo requerido: ${path.relative(process.cwd(), file)}`);
  }
}

try {
  const robots = await readRequired(path.join(DIST, 'robots.txt'));
  if (!/^\s*Sitemap:\s*https:\/\/formaty\.cl\/sitemap-index\.xml\s*$/im.test(robots)) {
    throw new Error('robots.txt no declara el sitemap-index esperado de formaty.cl.');
  }

  const indexXml = await readRequired(path.join(DIST, 'sitemap-index.xml'));
  if (!/<sitemapindex\b/i.test(indexXml)) {
    throw new Error('sitemap-index.xml no contiene un elemento sitemapindex.');
  }

  const sitemapUrls = locations(indexXml, 'sitemap-index.xml');
  if (sitemapUrls.length === 0) {
    throw new Error('El índice no referencia ningún sitemap.');
  }

  const allPageUrls = [];
  for (const sitemapUrl of sitemapUrls) {
    const parsed = new URL(sitemapUrl);
    if (parsed.origin !== SITE || parsed.search || parsed.hash) {
      throw new Error(`Referencia de sitemap fuera del dominio o inválida: ${sitemapUrl}`);
    }

    const relativePath = decodeURIComponent(parsed.pathname).replace(/^\/+/, '');
    const sitemapPath = path.resolve(DIST, relativePath);
    if (!sitemapPath.startsWith(DIST + path.sep)) {
      throw new Error(`Ruta de sitemap fuera de dist: ${sitemapUrl}`);
    }

    const xml = await readRequired(sitemapPath);
    if (!/<urlset\b/i.test(xml)) {
      throw new Error(`${relativePath} no contiene un urlset.`);
    }
    allPageUrls.push(...locations(xml, relativePath));
  }

  if (allPageUrls.length === 0) {
    throw new Error('Los sitemaps no contienen páginas.');
  }

  const seen = new Set();
  for (const pageUrl of allPageUrls) {
    const parsed = new URL(pageUrl);
    if (parsed.origin !== SITE || parsed.search || parsed.hash) {
      throw new Error(`URL canónica inválida o fuera de formaty.cl: ${pageUrl}`);
    }
    if (TAXONOMY_PATH.test(parsed.pathname)) {
      throw new Error(`Se encontró una URL de taxonomía que debe excluirse: ${pageUrl}`);
    }
    if (seen.has(pageUrl)) {
      throw new Error(`URL duplicada en el sitemap: ${pageUrl}`);
    }
    seen.add(pageUrl);
  }

  const redirects = await readRequired(path.join(DIST, '_redirects'));
  const redirectRules = new Set(
    redirects.split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#'))
      .map((line) => line.split(/\s+/).join(' ')),
  );
  const requiredRedirects = [
    '/pages/agenda /#contacto 301',
    '/pages/agenda/ /#contacto 301',
    '/pages/quienes-somos /#nosotros 301',
    '/pages/quienes-somos/ /#nosotros 301',
    '/collections/todos-los-servicios-en-un-solo-lugar /#servicios 301',
    '/collections/todos-los-servicios-en-un-solo-lugar/ /#servicios 301',
  ];
  for (const rule of requiredRedirects) {
    if (!redirectRules.has(rule)) {
      throw new Error(`Falta una redirección 301 requerida: ${rule}`);
    }
  }

  console.log(`SEO validation passed: ${sitemapUrls.length} sitemap(s), ${allPageUrls.length} unique page URL(s), taxonomy exclusions, robots.txt and ${requiredRedirects.length} redirects verified.`);
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
}
