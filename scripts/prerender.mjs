import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const prerenderDir = path.join(rootDir, '.prerender');
const templatePath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(prerenderDir, 'entry-prerender.js');

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function prioritizeStylesheets(template) {
  const stylesheetMatches = [...template.matchAll(/<link\s+rel="stylesheet"[^>]*href="([^"]+)"[^>]*\/?>/gi)];
  if (stylesheetMatches.length === 0) {
    return template;
  }

  let html = template;
  const headEnhancements = [];

  for (const match of stylesheetMatches) {
    const fullTag = match[0];
    const href = match[1];
    const isCrossOrigin = /\bcrossorigin\b/i.test(fullTag);
    const preloadTag = isCrossOrigin
      ? `<link rel="preload" as="style" crossorigin href="${href}" />`
      : `<link rel="preload" as="style" href="${href}" />`;

    html = html.replace(fullTag, '');
    headEnhancements.push(`    ${preloadTag}`);
    headEnhancements.push(`    ${fullTag}`);
  }

  // Insert preloaded stylesheets before the module script so CSS fetches and applies immediately
  const moduleScriptPattern = /\s*<script\s+type="module"[^>]*><\/script>/i;
  if (moduleScriptPattern.test(html)) {
    html = html.replace(moduleScriptPattern, (scriptMatch) => {
      return `\n${headEnhancements.join('\n')}\n${scriptMatch.trimStart()}`;
    });
  } else {
    html = html.replace('</head>', `${headEnhancements.join('\n')}\n  </head>`);
  }

  return html;
}

function applyRouteMeta(template, meta, jsonLd) {
  const title = escapeHtmlAttr(meta.title);
  const desc = escapeHtmlAttr(meta.description);
  const url = escapeHtmlAttr(meta.canonicalUrl);
  const ogType = escapeHtmlAttr(meta.ogType);

  let html = template;

  // Mark document as prerendered with exact route so client hydration matches SSR safely
  html = html.replace(/<html(\s+[^>]*)?>/i, (match, attrs = '') => {
    if (/data-prerendered=/i.test(attrs)) return match;
    return `<html${attrs} data-prerendered="true" data-prerendered-route="${meta.route}">`;
  });

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${desc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${url}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${url}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${title}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${desc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${title}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${desc}" />`
  );

  const safeJson = JSON.stringify(jsonLd, null, 2).replaceAll('</script', '<\\/script');
  html = html.replace(
    /<script\s+id="structured-data"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="structured-data" type="application/ld+json">\n${safeJson}\n    </script>`
  );

  return html;
}

async function run() {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing built template at ${templatePath}`);
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`Missing SSR prerender bundle at ${ssrEntryPath}`);
  }

  const rawTemplate = fs.readFileSync(templatePath, 'utf-8');
  const template = prioritizeStylesheets(rawTemplate);
  const { renderRoute } = await import(pathToFileURL(ssrEntryPath).href);

  const routes = [
    { key: 'home', outputPath: path.join(distDir, 'index.html') },
    { key: 'about', outputPath: path.join(distDir, 'about', 'index.html') },
  ];

  for (const route of routes) {
    const { html: bodyHtml, meta, jsonLd } = renderRoute(route.key);
    let pageHtml = applyRouteMeta(template, meta, jsonLd);

    if (!pageHtml.includes('<div id="root"></div>')) {
      throw new Error(`Could not find empty <div id="root"></div> placeholder in template`);
    }

    pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);

    fs.mkdirSync(path.dirname(route.outputPath), { recursive: true });
    fs.writeFileSync(route.outputPath, pageHtml, 'utf-8');
    console.log(`[prerender] wrote ${path.relative(rootDir, route.outputPath)} (${meta.canonicalUrl})`);
  }

  fs.rmSync(prerenderDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error('[prerender] failed:', err);
  process.exit(1);
});
