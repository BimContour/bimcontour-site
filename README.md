# BimContour — static plugin catalogue

Public static website for the BimContour open-source plugins for Autodesk Revit:
<https://bimcontour.github.io/bimcontour-site/>.

The site is a purely static Astro build. It presents the RU and EN plugin catalogue, plugin pages,
the developer-founder contacts, an empty blog shell, and generic legal pages. The plugin catalogue,
releases and download link all lead to the
[BimContour/bimcontour-revit-plugins](https://github.com/BimContour/bimcontour-revit-plugins) repository on
GitHub. The site has no backend, no user data and no runtime data directory.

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

The site is configured for a project page:

```js
site: 'https://bimcontour.github.io',
base: '/bimcontour-site/',
```

Write internal links as site-relative paths (`/plugins`) and pass them through `withBase()` from
`src/lib/urls.ts`. This keeps navigation, assets, canonical URLs, hreflang links and the sitemap
working under the `/bimcontour-site/` prefix.

## GitHub Pages deployment

Deployment is defined in `.github/workflows/pages.yml`:

- installs pnpm and Node.js 24;
- installs dependencies with `--frozen-lockfile`;
- runs `pnpm check` and `pnpm build`;
- deploys `dist/` with `actions/configure-pages`, `actions/upload-pages-artifact` and
  `actions/deploy-pages`.

In the GitHub repository settings, set **Pages → Source** to **GitHub Actions**. Pushes to `main`
and manual workflow runs publish the site. No custom domain is configured. The sitemap is generated
at `/bimcontour-site/sitemap.xml`, and `public/.nojekyll` keeps underscore assets available.

`.github/workflows/ci.yml` runs the same type check and build on pushes and pull requests.

If dependencies change, update `pnpm-lock.yaml` with `corepack pnpm install` and commit the result;
CI uses a frozen lockfile.

## Related repositories

- [BimContour/bimcontour-revit-plugins](https://github.com/BimContour/bimcontour-revit-plugins) — plugin source
  code and releases. The site's download actions point to the plugin repository's releases.

## Community

- [Contributing](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security Policy](SECURITY.md)

The repository maintains its documentation in English.
The site interface supports Russian and English.

## License

[MIT](LICENSE) © 2026 BimContour
