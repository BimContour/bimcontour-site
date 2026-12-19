import { plugins, type Plugin } from '../data/plugins';
import { pluginsEn } from '../data/plugins.en';

/**
 * Статический контент карточек плагинов.
 *
 * Каталог целиком живёт в `src/data/plugins.ts` и `src/data/plugins.en.ts`.
 * Рантайм-файлов `data/` у публичного статического сайта нет: всё, что видно
 * на странице, известно на этапе сборки.
 */

export type Locale = 'ru' | 'en';

export interface PluginContent extends Plugin {
  /** Пошаговая инструкция «С чего начать». */
  steps: string[];
  /** Требования к системе, кроме версии Revit. */
  requirements: string;
  /** История версий; пустая строка — блок не показывается. */
  changelog: string;
}

export const DEFAULT_REQUIREMENTS = 'Windows 10/11';

export const DEFAULT_STEPS = [
  'Скачайте релиз BimContour из раздела Releases на GitHub.',
  'Откройте Revit и вкладку «BimContour» на ленте.',
  'Запустите плагин: в заголовке окна есть кнопка «Инструкция» — она открывает пошаговую справку по этому инструменту.',
];

export const DEFAULT_STEPS_EN = [
  'Download the latest BimContour release from the GitHub Releases page.',
  'Open Revit and the BimContour tab on the ribbon.',
  'Run the plugin: the “Guide” button in the window opens step-by-step help.',
];

const baseBySlug = new Map(plugins.map((plugin) => [plugin.slug, plugin] as const));
const enBySlug = new Map(pluginsEn.map((plugin) => [plugin.slug, plugin] as const));

function resolvePlugin(plugin: Plugin, locale: Locale): PluginContent {
  return {
    ...plugin,
    steps: locale === 'en' ? DEFAULT_STEPS_EN : DEFAULT_STEPS,
    requirements: DEFAULT_REQUIREMENTS,
    changelog: '',
  };
}

/** Публичный список карточек в исходном порядке каталога. */
export function listPluginContents(locale: Locale = 'ru'): PluginContent[] {
  const source = locale === 'en' ? pluginsEn : plugins;
  return source.map((plugin) => resolvePlugin(plugin, locale));
}

/** Карточка для страницы плагина или null, если такого slug нет. */
export function getPluginContent(slug: string, locale: Locale = 'ru'): PluginContent | null {
  const source = locale === 'en' ? enBySlug.get(slug) : baseBySlug.get(slug);
  return source ? resolvePlugin(source, locale) : null;
}
