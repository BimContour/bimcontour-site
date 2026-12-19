/**
 * Адреса сайта для публикации в подкаталоге GitHub Pages.
 *
 * `base` из astro.config.mjs попадает в `import.meta.env.BASE_URL`.
 * Внутри кода маршруты записываются от корня сайта ('/plugins'), а наружу
 * отдаются через `withBase`, чтобы ссылки, ассеты и canonical работали
 * и локально, и по адресу https://bimcontour.github.io/bimcontour-site/.
 */

const rawBase = import.meta.env.BASE_URL || '/';

/** Базовый путь с завершающим слэшем: '/bimcontour-site/'. */
export const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
const baseWithoutSlash = base.replace(/\/+$/, '');

const isExternal = (path: string): boolean =>
  /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(path) || path.startsWith('#');

function isAssetPath(pathname: string): boolean {
  const lastSegment = pathname.split('/').pop() ?? '';
  return /\.[a-z0-9]+$/i.test(lastSegment);
}

/** Приводит путь от корня сайта к адресу с учётом base. */
export function withBase(path = '/'): string {
  if (!path) return base;
  if (isExternal(path)) return path;

  const match = path.match(/^([^?#]*)([?#].*)?$/);
  const pathname = match?.[1] ?? '';
  const suffix = match?.[2] ?? '';

  let normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (normalized === base || normalized.startsWith(base)) {
    return `${baseWithoutSlash}${normalized.slice(baseWithoutSlash.length)}${suffix}`;
  }

  if (normalized !== '/') {
    if (!isAssetPath(normalized) && !normalized.endsWith('/')) normalized += '/';
  }

  return normalized === '/'
    ? `${base}${suffix}`
    : `${base}${normalized.replace(/^\/+/, '')}${suffix}`;
}

/** Убирает базовый путь из pathname запроса, оставляя маршрут от корня сайта. */
export function stripBase(pathname: string): string {
  if (!baseWithoutSlash) return pathname || '/';
  if (pathname === baseWithoutSlash) return '/';
  if (pathname.startsWith(`${baseWithoutSlash}/`)) {
    return pathname.slice(baseWithoutSlash.length);
  }
  return pathname || '/';
}

/** Абсолютный адрес страницы или ассета для canonical, Open Graph и sitemap. */
export function absoluteUrl(path: string, origin: URL | string): string {
  return new URL(withBase(path), origin).toString();
}
