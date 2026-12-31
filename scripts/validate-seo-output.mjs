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
    '/collections/all /#servicios 301',
    '/blogs/servicios /blog/ 301',
    '/products/diagnostico-formateo-premium-instalacion-programas-a-domicilio /servicios/formateo-instalacion/ 301',
    '/products/actualizacion-de-componentes-para-computadoras-y-notebooks /servicios/actualizacion-componentes/ 301',
    '/products/limpieza-interna-cambio-de-pasta-termica-notebook-y-pc /servicios/limpieza-mantenimiento/ 301',
    '/products/clase-de-computacion-basica-aprende-desde-cero-con-formaty-cl /servicios/clases-computacion-basica/ 301',
    '/products/%F0%9F%92%BB%E2%9C%85-diagnostico-y-optimizacion-pc-y-notebook-completa /servicios/diagnostico-optimizacion/ 301',
    '/en / 301',
    '/en/ / 301',
    '/en/collections/all /#servicios 301',
    '/en/collections/todos-los-servicios-en-un-solo-lugar /#servicios 301',
    '/en/pages/quienes-somos /#nosotros 301',
    '/en/blogs/servicios /blog/ 301',
    '/en/products/diagnostico-formateo-premium-instalacion-programas-a-domicilio /servicios/formateo-instalacion/ 301',
    '/en/products/actualizacion-de-componentes-para-computadoras-y-notebooks /servicios/actualizacion-componentes/ 301',
    '/en/products/limpieza-interna-cambio-de-pasta-termica-notebook-y-pc /servicios/limpieza-mantenimiento/ 301',
    '/en/products/clase-de-computacion-basica-aprende-desde-cero-con-formaty-cl /servicios/clases-computacion-basica/ 301',
    '/en/products/%F0%9F%92%BB%E2%9C%85-diagnostico-y-optimizacion-pc-y-notebook-completa /servicios/diagnostico-optimizacion/ 301',
    '/pages/lleva-tu-parlante-bluetooth-5-0-soundcore-motion /404.html 410',
    '/pages/lleva-tu-parlante-bluetooth-5-0-soundcore-motion/ /404.html 410',
    '/en/pages/lleva-tu-parlante-bluetooth-5-0-soundcore-motion /404.html 410',
    '/en/pages/lleva-tu-parlante-bluetooth-5-0-soundcore-motion/ /404.html 410',
  ];
  for (const rule of requiredRedirects) {
    if (!redirectRules.has(rule)) {
      throw new Error(`Falta una regla de migración requerida: ${rule}`);
    }
  }

  // Revisa enlaces y recursos locales de todas las páginas HTML generadas.
  const { readdir } = await import('node:fs/promises');
  async function listHtml(directory) {
    const items = await readdir(directory, { withFileTypes: true });
    const files = [];
    for (const item of items) {
      const fullPath = path.join(directory, item.name);
      if (item.isDirectory()) files.push(...await listHtml(fullPath));
      else if (item.isFile() && item.name.endsWith('.html')) files.push(fullPath);
    }
    return files;
  }

  const htmlFiles = await listHtml(DIST);
  async function listWebAssets(directory) {
    const items = await readdir(directory, { withFileTypes: true });
    const files = [];
    for (const item of items) {
      const fullPath = path.join(directory, item.name);
      if (item.isDirectory()) files.push(...await listWebAssets(fullPath));
      else if (item.isFile() && /\.(?:html|css)$/i.test(item.name)) files.push(fullPath);
    }
    return files;
  }
  const webAssets = await listWebAssets(DIST);
  const shopifyCdnReferences = [];
  for (const file of webAssets) {
    const content = await readFile(file, 'utf8');
    if (/cdn\.shopify\.com/i.test(content)) {
      shopifyCdnReferences.push(path.relative(DIST, file).split(path.sep).join('/'));
    }
  }
  if (shopifyCdnReferences.length) {
    throw new Error(`Se encontraron dependencias del CDN de Shopify en la salida: ${shopifyCdnReferences.join(', ')}`);
  }
  const pageIds = new Map();
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    pageIds.set(file, new Set(
      [...html.matchAll(/\bid=["']([^"']+)["']/gi)].map((match) => match[1]),
    ));
  }

  function htmlCandidates(urlPath) {
    const decoded = decodeURIComponent(urlPath);
    const clean = decoded.replace(/^\/+/, '');
    const candidates = [];
    if (!clean) candidates.push(path.join(DIST, 'index.html'));
    else {
      candidates.push(path.resolve(DIST, clean));
      if (decoded.endsWith('/')) candidates.push(path.resolve(DIST, clean, 'index.html'));
      else if (!path.extname(clean)) {
        candidates.push(path.resolve(DIST, clean, 'index.html'));
        candidates.push(path.resolve(DIST, clean + '.html'));
      }
    }
    return candidates.filter((candidate) => candidate === DIST || candidate.startsWith(DIST + path.sep));
  }

  // Verifica que cada destino de redirección exista y que sus fragmentos apunten a IDs reales.
  for (const rule of requiredRedirects) {
    const [, destination] = rule.split(/\s+/);
    const targetUrl = new URL(destination, SITE);
    let targetFile = null;
    for (const candidate of htmlCandidates(targetUrl.pathname)) {
      try {
        await access(candidate);
        targetFile = candidate;
        break;
      } catch {}
    }
    if (!targetFile) {
      throw new Error(`El destino de redirección no existe: ${destination}`);
    }
    if (targetUrl.hash) {
      const fragment = decodeURIComponent(targetUrl.hash.slice(1));
      if (fragment && !pageIds.get(targetFile)?.has(fragment)) {
        throw new Error(`El destino de redirección apunta a un ancla inexistente: ${destination}`);
      }
    }
  }

  const canonicalErrors = [];
  for (const file of htmlFiles) {
    const relativeFile = path.relative(DIST, file).split(path.sep).join('/');
    const sourceUrlPath = relativeFile === 'index.html'
      ? '/'
      : relativeFile.endsWith('/index.html')
        ? '/' + relativeFile.slice(0, -'index.html'.length)
        : '/' + relativeFile;
    const html = await readFile(file, 'utf8');
    const canonicalTags = [...html.matchAll(/<link\b[^>]*>/gi)]
      .map((match) => match[0])
      .filter((tag) => (tag.match(/\brel=["']([^"']+)["']/i)?.[1] ?? '').toLowerCase().split(/\s+/).includes('canonical'));
    if (canonicalTags.length !== 1) {
      canonicalErrors.push(`${relativeFile}: se esperaba un único canonical y se encontraron ${canonicalTags.length}`);
      continue;
    }
    const canonicalHref = canonicalTags[0].match(/\bhref=["']([^"']+)["']/i)?.[1];
    try {
      const canonicalUrl = new URL(canonicalHref ?? '', SITE);
      const normalizePath = (value) => value.length > 1 ? value.replace(/\/+$/, '') : '/';
      if (!canonicalHref || canonicalUrl.origin !== SITE || canonicalUrl.search || canonicalUrl.hash || normalizePath(canonicalUrl.pathname) !== normalizePath(sourceUrlPath)) {
        canonicalErrors.push(`${relativeFile}: canonical inválido o no coincide con su ruta (${canonicalHref ?? 'ausente'})`);
      }
    } catch {
      canonicalErrors.push(`${relativeFile}: canonical inválido (${canonicalHref ?? 'ausente'})`);
    }
    const requiresNoindex = sourceUrlPath === '/404.html' || /^\/blog\/(categoria|etiqueta|subcategoria|tema)\//.test(sourceUrlPath);
    if (requiresNoindex && !/<meta\b[^>]*name=["']robots["'][^>]*content=["']noindex,follow["']/i.test(html)) {
      canonicalErrors.push(`${relativeFile}: falta meta robots noindex,follow`);
    }
  }
  if (canonicalErrors.length) {
    throw new Error(`Problemas de canonical/noindex (${canonicalErrors.length}):\n${canonicalErrors.slice(0, 30).join('\n')}`);
  }

  let checkedLocalReferences = 0;
  const missingReferences = [];
  for (const file of htmlFiles) {
    const relativeFile = path.relative(DIST, file).split(path.sep).join('/');
    const sourceUrlPath = relativeFile === 'index.html'
      ? '/'
      : relativeFile.endsWith('/index.html')
        ? '/' + relativeFile.slice(0, -'index.html'.length)
        : '/' + relativeFile;
    const sourceUrl = new URL(sourceUrlPath, SITE);

    const html = await readFile(file, 'utf8');
    const references = [...html.matchAll(/\b(?:href|src)\s*=\s*(["'])(.*?)\1/gi)];
    for (const reference of references) {
      const rawValue = reference[2].trim();
      if (!rawValue || rawValue.startsWith('//') || /^(?:[a-z][a-z0-9+.-]*:)/i.test(rawValue)) continue;

      let target;
      try {
        target = new URL(rawValue, sourceUrl);
      } catch {
        missingReferences.push(`${relativeFile}: referencia inválida "${rawValue}"`);
        continue;
      }
      if (target.origin !== SITE) continue;

      checkedLocalReferences++;
      const candidates = htmlCandidates(target.pathname);
      let targetFile = null;
      for (const candidate of candidates) {
        try {
          await access(candidate);
          targetFile = candidate;
          break;
        } catch {}
      }

      if (!targetFile) {
        missingReferences.push(`${relativeFile}: destino inexistente "${rawValue}"`);
        continue;
      }

      if (target.hash && targetFile.endsWith('.html')) {
        const fragment = decodeURIComponent(target.hash.slice(1));
        if (fragment && !pageIds.get(targetFile)?.has(fragment)) {
          missingReferences.push(`${relativeFile}: ancla #${fragment} no encontrada en ${path.relative(DIST, targetFile)}`);
        }
      }
    }
  }

  if (missingReferences.length) {
    throw new Error(`Se encontraron ${missingReferences.length} referencias locales rotas:\n${missingReferences.slice(0, 30).join('\n')}`);
  }

  console.log(`SEO validation passed: ${sitemapUrls.length} sitemap(s), ${allPageUrls.length} unique page URL(s), taxonomy exclusions, robots.txt and ${requiredRedirects.length} redirects, ${checkedLocalReferences} local references across ${htmlFiles.length} HTML pages verified.`);
} catch (error) {
  fail(error instanceof Error ? error.message : String(error));
}
