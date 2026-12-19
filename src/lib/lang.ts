/**
 * Соответствие страниц между русской и английской версиями сайта.
 *
 * Переключатель языка ведёт на ту же страницу в другой локали. Если перевода у
 * страницы нет (404), переключатель отправляет на главную другой локали.
 *
 * ВАЖНО: новая страница с переводом добавляется СЮДА, иначе переключатель языка
 * уведёт с неё на главную вместо парной страницы.
 */

const RU_TO_EN: Record<string, string> = {
  '/': '/en',
  '/plugins': '/en/plugins',
  '/contacts': '/en/contacts',
  '/about': '/en/about',
  '/blog': '/en/blog',
  '/privacy': '/en/privacy',
  '/consent': '/en/consent',
  '/consent-distribution': '/en/consent-distribution',
  '/cookie': '/en/cookie',
};

const EN_TO_RU: Record<string, string> = {
  '/en': '/',
  '/en/plugins': '/plugins',
  '/en/contacts': '/contacts',
  '/en/about': '/about',
  '/en/blog': '/blog',
  '/en/privacy': '/privacy',
  '/en/consent': '/consent',
  '/en/consent-distribution': '/consent-distribution',
  '/en/cookie': '/cookie',
};

const EN_PLUGIN_PAGE = /^\/en\/plugins\/([^/]+)$/;
const RU_PLUGIN_PAGE = /^\/plugins\/([^/]+)$/;

/** Путь с завершающим слэшем приводим к виду без него ('/plugins/' → '/plugins'). */
function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export function isEnglishPath(pathname: string): boolean {
  const path = normalizePath(pathname);
  return path === '/en' || path.startsWith('/en/');
}

/** Ссылка на ту же страницу в другой локали (или на главную, если перевода нет). */
export function alternateLocalePath(pathname: string): string {
  const path = normalizePath(pathname);

  const enPlugin = path.match(EN_PLUGIN_PAGE);
  if (enPlugin) return `/plugins/${enPlugin[1]}`;

  const ruPlugin = path.match(RU_PLUGIN_PAGE);
  if (ruPlugin) return `/en/plugins/${ruPlugin[1]}`;

  if (isEnglishPath(path)) return EN_TO_RU[path] ?? '/';

  return RU_TO_EN[path] ?? '/en';
}

export interface LocaleAlternates {
  ru: string;
  en: string;
}

/**
 * Парные адреса страницы для hreflang: `null`, если перевода нет (404).
 * Учитывает плагины и статические страницы.
 */
export function localeAlternates(pathname: string): LocaleAlternates | null {
  const path = normalizePath(pathname);

  if (path === '/') return { ru: '/', en: '/en' };
  if (path === '/en') return { ru: '/', en: '/en' };

  if (path.startsWith('/en/')) {
    const ru = EN_TO_RU[path];
    if (ru) return { ru, en: path };

    const plugin = path.match(EN_PLUGIN_PAGE);
    if (plugin) return { ru: `/plugins/${plugin[1]}`, en: path };

    return null;
  }

  const en = RU_TO_EN[path];
  if (en) return { ru: path, en };

  const plugin = path.match(RU_PLUGIN_PAGE);
  if (plugin) return { ru: path, en: `/en/plugins/${plugin[1]}` };

  return null;
}
