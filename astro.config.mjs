import { defineConfig } from 'astro/config';

// Полностью статический сайт для GitHub Pages (project page).
// Маршруты и ассеты строятся с учётом base — см. src/lib/urls.ts.
export default defineConfig({
  site: 'https://bimcontour.github.io',
  base: '/bimcontour-site/',
  output: 'static',
  trailingSlash: 'always',
  server: { port: 4321, host: '127.0.0.1' },
});
