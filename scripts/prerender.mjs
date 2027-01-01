import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { articles, faqs, projects, services, siteConfig } from '../src/data.js';
import { getPageSeo } from '../src/seo.js';
import { canonicalRoutePath } from '../src/routeUrl.js';
import { teamPosts } from '../src/teamPosts.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const origin = siteConfig.url.replace(/\/$/, '');
const staticPaths = [
  '/',
  '/services',
  '/work',
  '/about',
  '/team',
  '/insights',
  '/blog',
  '/contact',
  '/careers',
  '/privacy',
  '/terms',
];
const paths = [
  ...staticPaths,
  ...services.map(({ slug }) => `/services/${slug}`),
  ...projects.map(({ slug }) => `/work/${slug}`),
  ...articles.map(({ slug }) => `/insights/${slug}`),
  ...teamPosts.map(({ slug }) => `/blog/${slug}`),
];

const escapeHtml = (value) =>
  String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

function setMeta(html, attribute, key, value) {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`<meta\\s+[^>]*${attribute}=["']${escapedKey}["'][^>]*>`, 'i');
  const element = `<meta ${attribute}="${escapeHtml(key)}" content="${escapeHtml(value)}" />`;
  return pattern.test(html) ? html.replace(pattern, element) : html.replace('</head>', `  ${element}\n</head>`);
}

function getBreadcrumbs(metadata) {
  if (!['article', 'project', 'post'].includes(metadata.kind)) return [];
  const parents = { article: ['Insights', '/insights/'], project: ['Work', '/work/'], post: ['Blog', '/blog/'] };
  const [parent, parentPath] = parents[metadata.kind];
  const currentName = metadata.item?.title || metadata.item?.name || metadata.title.split(' | ')[0];
  return [
    { name: parent, item: `${origin}${parentPath}` },
    { name: currentName, item: metadata.canonical },
  ];
}

function addStructuredData(html, metadata) {
  const schemaTag = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  if (!schemaTag) throw new Error('The site-wide JSON-LD graph was not found in index.html.');
  const schema = JSON.parse(schemaTag[1]);
  const graph = (schema['@graph'] || []).filter((node) => node['@type'] !== 'WebPage');
  for (const node of graph) {
    if (node['@type'] === 'Organization') {
      node.sameAs = Object.values(siteConfig.social);
      node.logo = { '@type': 'ImageObject', url: `${origin}/favicon.svg` };
      node.image = `${origin}/images/hero-sculpture.png`;
      node['@type'] = ['Organization', 'ProfessionalService'];
      node.address = {
        '@type': 'PostalAddress',
        addressLocality: 'Lucknow',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
      };
      node.knowsLanguage = ['en', 'hi'];
    }
  }
  const websiteId = `${origin}/#website`;
  const organizationId = `${origin}/#organization`;
  const pageId = `${metadata.canonical}#webpage`;
  const webpage = {
    '@type': 'WebPage',
    '@id': pageId,
    url: metadata.canonical,
    name: metadata.title,
    description: metadata.description,
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    inLanguage: 'en-IN',
  };

  const crumbs = getBreadcrumbs(metadata);
  if (crumbs.length) {
    webpage.breadcrumb = { '@id': `${metadata.canonical}#breadcrumb` };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${metadata.canonical}#breadcrumb`,
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.item,
      })),
    });
  }

  if (metadata.kind === 'service') {
    const service = {
      '@type': 'Service',
      '@id': `${metadata.canonical}#service`,
      name: metadata.item.title,
      description: metadata.item.description,
      provider: { '@id': organizationId },
      areaServed: { '@type': 'AdministrativeArea', name: 'Uttar Pradesh, India' },
      mainEntityOfPage: { '@id': pageId },
    };
    graph.push(service);
    webpage.mainEntity = { '@id': service['@id'] };
  } else if (metadata.kind === 'article') {
    const article = {
      '@type': 'Article',
      '@id': `${metadata.canonical}#article`,
      headline: metadata.item.title,
      description: metadata.item.excerpt,
      articleSection: metadata.item.category,
      image: `${origin}${metadata.item.image}`,
      publisher: { '@id': organizationId },
      mainEntityOfPage: { '@id': pageId },
      inLanguage: 'en-IN',
    };
    graph.push(article);
    webpage.mainEntity = { '@id': article['@id'] };
  } else if (metadata.kind === 'post') {
    const post = {
      '@type': 'BlogPosting',
      '@id': `${metadata.canonical}#post`,
      headline: metadata.item.title,
      description: metadata.item.excerpt,
      articleSection: metadata.item.category,
      datePublished: metadata.item.date,
      dateModified: metadata.item.date,
      image: `${origin}${metadata.item.image}`,
      author: { '@type': 'Person', name: metadata.item.author, jobTitle: metadata.item.role, worksFor: { '@id': organizationId } },
      publisher: { '@id': organizationId },
      mainEntityOfPage: { '@id': pageId },
      inLanguage: 'en-IN',
    };
    graph.push(post);
    webpage.mainEntity = { '@id': post['@id'] };
  } else if (metadata.kind === 'blog') {
    graph.push({
      '@type': 'Blog',
      '@id': `${metadata.canonical}#blog`,
      name: 'STACKFLORA Team Blog',
      url: metadata.canonical,
      publisher: { '@id': organizationId },
      blogPost: teamPosts.map((post) => ({ '@id': `${origin}/blog/${post.slug}/#post` })),
    });
  } else if (metadata.kind === 'project') {
    const project = {
      '@type': 'CreativeWork',
      '@id': `${metadata.canonical}#concept`,
      name: `${metadata.item.name} — original ${metadata.item.category} concept`,
      description: metadata.item.description,
      image: `${origin}${metadata.item.image}`,
      creator: { '@id': organizationId },
      mainEntityOfPage: { '@id': pageId },
    };
    graph.push(project);
    webpage.mainEntity = { '@id': project['@id'] };
  }

  if (metadata.kind !== 'not-found') graph.push(webpage);
  if (metadata.kind === 'home') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${origin}/#faq`,
      mainEntity: faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    });
  }

  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
  return html.replace(schemaTag[0], `<script type="application/ld+json">${jsonLd}</script>`);
}

const decodeEntities = (v) =>
  v
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
const plainText = (v) => decodeEntities(v.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

// Turns the pre-rendered <main> content into clean Markdown for AI agents.
function htmlToMarkdown(markup) {
  const main = markup.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? markup;
  const text = main
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|svg|noscript|button|form|select|textarea|video|canvas)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<a\b[^>]*?href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_m, href, inner) => {
      const url = href.startsWith('/') ? `${origin}${href}` : href;
      const heading = inner.match(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/i);
      if (heading) {
        const rest = inner
          .replace(heading[0], '')
          .replace(/<\/(p|div|span|time)>/gi, '\n')
          .replace(/<[^>]+>/g, '');
        return `\n\n${'#'.repeat(Number(heading[1]))} [${plainText(heading[2])}](${url})\n\n${decodeEntities(rest)
          .split('\n')
          .map((line) => line.replace(/\s+/g, ' ').trim())
          .filter(Boolean)
          .join('\n\n')}\n\n`;
      }
      const label = plainText(inner);
      return label ? `[${label}](${url})` : '';
    })
    .replace(/<img\b[^>]*?alt="([^"]+)"[^>]*>/gi, (_m, alt) => `\n\n[Image: ${decodeEntities(alt)}]\n\n`)
    .replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_m, level, inner) => `\n\n${'#'.repeat(Number(level))} ${plainText(inner)}\n\n`)
    .replace(/<li\b[^>]*>/gi, '\n- ')
    .replace(/<\/(p|div|section|article|ul|ol|header|footer|nav|figure|tr|time)>/gi, '\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '');
  return decodeEntities(text)
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function prepareHtml(template, markup, pathname) {
  const metadata = getPageSeo(pathname);
  let html = template.replace(
    /<div id="root">[\s\S]*?<\/div>/,
    `<div id="root">${markup}</div>`,
  );
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(metadata.title)}</title>`);
  html = setMeta(html, 'name', 'description', metadata.description);
  html = setMeta(html, 'name', 'robots', metadata.robots);
  html = setMeta(html, 'property', 'og:title', metadata.title);
  html = setMeta(html, 'property', 'og:description', metadata.description);
  html = setMeta(html, 'property', 'og:url', metadata.canonical);
  html = setMeta(html, 'property', 'og:type', ['article', 'post'].includes(metadata.kind) ? 'article' : 'website');
  const shareImage = metadata.kind === 'post' ? `${origin}${metadata.item.image}` : `${origin}/images/hero-sculpture.png`;
  html = setMeta(html, 'property', 'og:image', shareImage);
  html = setMeta(html, 'property', 'og:image:width', '1200');
  html = setMeta(html, 'property', 'og:image:height', '630');
  html = setMeta(html, 'property', 'og:image:alt', 'STACKFLORA digital growth studio');
  html = setMeta(html, 'property', 'og:site_name', 'STACKFLORA');
  html = setMeta(html, 'name', 'twitter:image', shareImage);
  html = setMeta(html, 'property', 'og:locale', 'en_IN');
  html = setMeta(html, 'name', 'twitter:card', 'summary_large_image');
  html = setMeta(html, 'name', 'twitter:title', metadata.title);
  html = setMeta(html, 'name', 'twitter:description', metadata.description);
  const canonicalPattern = /<link\s+rel="canonical"[^>]*>/i;
  const canonicalTag = `<link rel="canonical" href="${escapeHtml(metadata.canonical)}" />`;
  html = canonicalPattern.test(html)
    ? html.replace(canonicalPattern, canonicalTag)
    : html.replace('</head>', `  ${canonicalTag}\n</head>`);
  html = addStructuredData(html, metadata);
  if (metadata.kind !== 'not-found') {
    const mdHref = `${origin}${canonicalRoutePath(pathname)}index.md`;
    html = html.replace('</head>', `  <link rel="alternate" type="text/markdown" href="${mdHref}" />\n</head>`);
  }
  return html;
}

const vite = await createServer({
  configFile: path.join(root, 'vite.config.ts'),
  root,
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const templatePath = path.join(dist, 'index.html');
  const template = await fs.readFile(templatePath, 'utf8');

  const markdownPages = [];
  for (const route of paths) {
    const markup = render(route);
    if (!/<h1\b/i.test(markup)) throw new Error(`No H1 was rendered for ${route}`);
    const html = prepareHtml(template, markup, route);
    const metadata = getPageSeo(route);
    const markdown = `# ${metadata.title}\n\n> ${metadata.description}\n\nSource: ${metadata.canonical}\n\n${htmlToMarkdown(markup)}\n`;
    markdownPages.push({ route, markdown });
    if (route === '/') {
      await fs.writeFile(templatePath, html);
      await fs.writeFile(path.join(dist, 'index.md'), markdown);
    } else {
      const routeDirectory = path.join(dist, route.slice(1));
      await fs.mkdir(routeDirectory, { recursive: true });
      await fs.writeFile(path.join(routeDirectory, 'index.html'), html);
      await fs.writeFile(path.join(routeDirectory, 'index.md'), markdown);
    }
  }

  const notFoundMarkup = render('/__not-found__');
  const notFoundHtml = prepareHtml(template, notFoundMarkup, '/__not-found__');
  await fs.writeFile(path.join(dist, '404.html'), notFoundHtml);

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map(
      (route) =>
        `  <url><loc>${origin}${canonicalRoutePath(route)}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`,
    ),
    '</urlset>',
    '',
  ].join('\n');
  await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap);
  await fs.writeFile(path.join(root, 'public', 'sitemap.xml'), sitemap);
  const aiBots = [
    'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai',
    'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Meta-ExternalAgent',
    'Amazonbot', 'CCBot', 'DuckAssistBot', 'MistralAI-User',
  ];
  const contentSignal = 'Content-Signal: search=yes, ai-input=yes, ai-train=yes';
  const robots = [
    '# STACKFLORA: everyone, including search engines and AI assistants, may read the public site.',
    '# Content-Signal: see https://contentsignals.org. Change ai-train to "no" if you do not want',
    '# your pages used to train AI models (search and answer citations stay allowed).',
    'User-agent: *',
    contentSignal,
    'Allow: /',
    '',
    '# AI crawlers and AI assistants, named explicitly',
    ...aiBots.map((bot) => `User-agent: ${bot}`),
    contentSignal,
    'Allow: /',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
  await fs.writeFile(path.join(dist, 'robots.txt'), robots);
  await fs.writeFile(path.join(root, 'public', 'robots.txt'), robots);

  const list = (items) => items.map(([title, url, note]) => `- [${title}](${url})${note ? `: ${note}` : ''}`).join('\n');
  const page = (p) => `${origin}${canonicalRoutePath(p)}`;
  const llms = [
    `# ${siteConfig.name}`,
    '',
    '> STACKFLORA is an independent digital growth studio based in Lucknow, Uttar Pradesh, India. It provides web design and development, brand strategy, SEO, and performance marketing. Its portfolio includes original concept work clearly identified as concepts.',
    '',
    '## Contact',
    '',
    `- Email: ${siteConfig.email}`,
    `- Phone: ${siteConfig.phone}`,
    '- Location: Lucknow, Uttar Pradesh, India',
    '',
    '## Public pages',
    '',
    list([
      ['Home', page('/'), 'Overview of STACKFLORA and its approach.'],
      ['Services', page('/services'), 'Brand strategy, web design and development, and growth marketing services.'],
      ['Work', page('/work'), 'Original, self-initiated design and website concepts.'],
      ['About', page('/about'), 'Studio background, purpose, and working approach.'],
      ['Team', page('/team'), 'Founder profile and the team.'],
      ['Insights', page('/insights'), 'Articles on websites, SEO, paid advertising, and design.'],
      ['Team Blog', page('/blog'), 'Updates and stories from the STACKFLORA team.'],
      ['Contact', page('/contact'), 'Project enquiry information.'],
      ['Careers', page('/careers'), 'Career areas and applications.'],
      ['Privacy', page('/privacy'), 'Website privacy information.'],
      ['Terms', page('/terms'), 'Website terms.'],
    ]),
    '',
    '## Service pages',
    '',
    list(services.map((x) => [x.title, page(`/services/${x.slug}`)])),
    '',
    '## Articles',
    '',
    list(articles.map((x) => [x.title, page(`/insights/${x.slug}`)])),
    '',
    '## Team blog',
    '',
    list(teamPosts.map((x) => [x.title, page(`/blog/${x.slug}`), `${x.author}, ${x.date}`])),
    '',
    '## Portfolio concepts',
    '',
    list(projects.map((x) => [x.name, page(`/work/${x.slug}`)])),
    '',
    '## Machine-readable versions',
    '',
    `- Every page is also available as Markdown at <page URL>index.md, or by requesting the page with the header Accept: text/markdown.`,
    `- [Full site text in one file](${origin}/llms-full.txt)`,
    `- [Sitemap](${origin}/sitemap.xml)`,
    '',
  ].join('\n');
  const llmsFull = [
    `# ${siteConfig.name}: full site text`,
    '',
    `Generated from the pre-rendered pages of ${origin}. Each section below is one page.`,
    '',
    ...markdownPages.flatMap(({ markdown }) => ['---', '', markdown]),
  ].join('\n');
  for (const [name, body] of [['llms.txt', llms], ['llms-full.txt', llmsFull]]) {
    await fs.writeFile(path.join(dist, name), body);
    await fs.writeFile(path.join(root, 'public', name), body);
  }
  console.log(`Pre-rendered ${paths.length} routes and generated sitemap.xml.`);
} finally {
  await vite.close();
}
