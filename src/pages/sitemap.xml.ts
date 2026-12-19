import type { APIRoute } from 'astro';
import { listPluginContents } from '../lib/content';
import { localeAlternates } from '../lib/lang';
import { absoluteUrl } from '../lib/urls';

export const prerender = true;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

interface Alternates {
  ru?: string;
  en?: string;
}

/** Один `<url>` с необязательными парами hreflang (xhtml:link). */
function renderUrl(origin: URL, path: string, alternates?: Alternates | null): string {
  const parts = [`<loc>${escapeXml(absoluteUrl(path, origin))}</loc>`];

  if (alternates) {
    if (alternates.ru) {
      parts.push(
        `<xhtml:link rel="alternate" hreflang="ru" href="${escapeXml(
          absoluteUrl(alternates.ru, origin),
        )}"/>`,
      );
    }
    if (alternates.en) {
      parts.push(
        `<xhtml:link rel="alternate" hreflang="en" href="${escapeXml(
          absoluteUrl(alternates.en, origin),
        )}"/>`,
      );
    }
  }

  return `  <url>${parts.join('')}</url>`;
}

export const GET: APIRoute = ({ site }) => {
  const origin = site ?? new URL('https://bimcontour.github.io');

  const pages = [
    '/',
    '/plugins',
    '/blog',
    '/contacts',
    '/privacy',
    '/cookie',
    '/consent',
    '/consent-distribution',
    '/en',
    '/en/plugins',
    '/en/blog',
    '/en/contacts',
    '/en/privacy',
    '/en/cookie',
    '/en/consent',
    '/en/consent-distribution',
  ];

  const entries: string[] = pages.map((path) =>
    renderUrl(origin, path, localeAlternates(path)),
  );

  // Карточки плагинов: RU/EN есть всегда, поэтому hreflang ставим обеим версиям.
  for (const plugin of listPluginContents()) {
    const ru = `/plugins/${plugin.slug}`;
    const en = `/en/plugins/${plugin.slug}`;
    entries.push(renderUrl(origin, ru, { ru, en }));
    entries.push(renderUrl(origin, en, { ru, en }));
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

  return new Response(xml, {
    status: 200,
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
