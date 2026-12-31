// Only date article URLs from rendered editorial data. A rebuild isn't a revision.
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve('dist');
const sitemap = resolve(root, 'sitemap-0.xml');
let articles = 0;
const xml = readFileSync(sitemap, 'utf8').replace(
  /<url><loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g,
  (entry, href, extra) => {
    const path = new URL(href).pathname;
    if (!/^\/posts\/[^/]+\/$/.test(path)) return entry;
    const html = readFileSync(resolve(root, '.' + path, 'index.html'), 'utf8');
    const article = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .map(([, json]) => JSON.parse(json))
      .find(item => item['@type'] === 'BlogPosting');
    if (!article || article.mainEntityOfPage !== href || !article.datePublished)
      throw new Error('Missing or mismatched article date: ' + href);
    const day = article.dateModified ?? article.datePublished;
    articles++;
    return '<url><loc>' + href + '</loc>' + extra.replace(/<lastmod>[^<]*<\/lastmod>/g, '') +
      '<lastmod>' + day + '</lastmod></url>';
  }
);
if (!articles) throw new Error('No article URLs found in sitemap');
writeFileSync(sitemap, xml);
console.log('[sitemap] Editorial dates:', articles);
