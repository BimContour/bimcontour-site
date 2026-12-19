import type { ImageMetadata } from 'astro';

// Все скриншоты из src/assets/shots подхватываются автоматически.
// Имя файла = slug плагина: codes.png, tep.png, model-compare.png и т.д.
const shots = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/shots/*.{png,jpg,jpeg,webp,avif}',
  { eager: true },
);

function baseName(filePath: string): string {
  const name = filePath.split('/').pop() ?? '';
  return name.replace(/\.[^.]+$/, '');
}

export function getPluginShot(slug: string): ImageMetadata | undefined {
  for (const [filePath, module] of Object.entries(shots)) {
    if (baseName(filePath) === slug) return module.default;
  }
  return undefined;
}

export function listShots(): string[] {
  return Object.keys(shots).map(baseName);
}
