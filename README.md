# BimContour — static plugin catalogue (retired)

> **Retired.** This standalone catalogue is no longer deployed. The maintained
> [BimContour Revit Plugins catalogue](https://bimcontour.github.io/en/projects/bimcontour-revit-plugins/#catalogue)
> is part of the BimContour organization portal, also available
> [in Russian](https://bimcontour.github.io/projects/bimcontour-revit-plugins/#catalogue). Each
> plugin has a dedicated page in the shared portal template with its description and complete
> **Инструкция** guide. The portal serves the old `/bimcontour-site/` addresses, including the
> former `/plugins/` listings and individual plugin URLs, as compatibility aliases of the current
> catalogue.

This repository is kept for source history only. Its historical Astro build presents the RU and EN
plugin catalogue, plugin pages, the developer-founder contacts, an empty blog shell, and generic
legal pages. The historical data and download actions refer to the former
`BimContour/bimcontour-plugins` repository. The maintained source and releases are in
[BimContour/bimcontour-revit-plugins](https://github.com/BimContour/bimcontour-revit-plugins) and
are described on the portal project page. The old site has no backend, no user data and no runtime
data directory.

## Structure

| Path | Purpose |
|------|---------|
| `src/data/plugins.ts` | RU plugin catalogue: names, descriptions, features, categories |
| `src/data/plugins.en.ts` | EN translations of the catalogue |
| `src/lib/content.ts` | Static loader and default steps for plugin pages |
| `src/lib/urls.ts` | Helpers for links, assets and canonical URLs under the Pages base path |
| `src/assets/shots/` | Optional neutral screenshots, one `<slug>.png` per plugin; the public demo ships without project screenshots |
| `src/pages/` | RU pages and the static sitemap endpoint |
| `src/pages/en/` | EN pages |
| `src/components/`, `src/layouts/` | Shared design, header, footer and cards |
| `public/` | Favicon, brand images, `robots.txt`, `.nojekyll` |

To add or change a plugin, edit the two catalogue files. A neutral screenshot named after the plugin
slug is optional and can be added under `src/assets/shots/`; plugin pages without one show a neutral
demo frame. Every page is prerendered at build time.

Contact details of Bendylot, developer and founder of BimContour, are configured in `src/lib/site.ts`
(`founder`, `email`, Telegram, phone and city).

## Stack

- [Astro 7](https://astro.build) with `output: 'static'`
- TypeScript
- `@mdi/js` for icons (MIT)
- A custom CSS design; no UI framework
- pnpm 11.28.5 as declared in `package.json`; the lockfile is committed

There is no server adapter and no Node runtime in production.

## Local development

Requires Node.js 22 or newer with corepack (bundled with Node).

```bash
corepack pnpm install
corepack pnpm dev      # http://localhost:4321/bimcontour-site/
corepack pnpm check    # astro check
corepack pnpm build    # static output in dist/
corepack pnpm preview  # preview the production build
```

The same tasks are available through the `Makefile`:

```bash
make install
make dev
make check
make build
make preview
```

The historical site is still configured for a GitHub project page:

```js
site: 'https://bimcontour.github.io',
base: '/bimcontour-site/',
```

The historical build's internal links use paths relative to the site root (`/plugins`) passed
through `withBase()` from `src/lib/urls.ts`. This produced its navigation, assets, canonical URLs,
hreflang links and sitemap under the `/bimcontour-site/` prefix. That prefix now belongs to the
organization portal's compatibility pages, not to this application.

## Deployment status

GitHub Pages is disabled for this repository and the standalone Pages deployment workflow has been
removed. Do not publish this Astro build again: its generated HTML and assets would replace the
shared portal template at the compatibility addresses. The canonical project page is built and
deployed from [BimContour/bimcontour.github.io](https://github.com/BimContour/bimcontour.github.io).

`.github/workflows/ci.yml` remains to type-check and build the historical source on pushes and pull
requests. A successful CI build does not publish it.

If dependencies change, update `pnpm-lock.yaml` with `corepack pnpm install` and commit the result;
CI uses a frozen lockfile.

## Related repositories

- [BimContour/bimcontour-revit-plugins](https://github.com/BimContour/bimcontour-revit-plugins) —
  maintained plugin source code and releases.
- [BimContour/bimcontour.github.io](https://github.com/BimContour/bimcontour.github.io) — the
  organization portal that now owns the public project page and its shared design.

## Community

- [Contributing](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security Policy](SECURITY.md)

The repository maintains its documentation in English.
The site interface supports Russian and English.

## License

[MIT](LICENSE) © 2026 BimContour
