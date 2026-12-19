# Contributing to the BimContour site

The repository contains the static BimContour plugin catalogue published on GitHub Pages.

## Before contributing

- The [Code of Conduct](CODE_OF_CONDUCT.md) applies to every community space.
- The reporting process in [SECURITY.md](SECURITY.md) handles security reports. Public issues do not contain security reports.
- A contributor searches existing issues before opening a new issue.
- Contributors write issues, pull requests, commit messages, and repository documentation in English. The site UI can use Russian and English.

## Development environment

The site requires Node.js 22 or newer with Corepack and pnpm 11.28.5.
The [README](README.md) lists the local development commands.
A contributor runs `pnpm check` and `pnpm build` before opening the pull request.
A change to plugin information updates the Russian and English catalogue data together.
The preview review covers both languages of an interface change.

## Change workflow

- A change starts from a feature branch based on `main`.
- A change stays focused and references any related issue.
- The pull request describes checks that were not possible to run.

The branch ruleset `Protect main` enforces these conditions:

- Direct pushes to `main` are rejected.
- The required check is `Type check and build`.
- A pull request stays up to date with `main`.
- Merges preserve a linear history. Merge commits are disabled, and squash and rebase merges are available.
- The ruleset blocks force pushes and branch deletion.
- The project has one maintainer. The ruleset does not require a formal approval from a second reviewer.

The site remains static.
Contributions do not add a backend, authentication, accounts, forms, APIs, user-identifying analytics, or runtime user data.

## Prohibited content

The repository is public.
Commits, issues, and pull requests do not include:

- production project data, customer names, model identifiers, element IDs, internal paths, or private screenshots;
- secrets, tokens, API keys, `.env` files, or local settings;
- personal contact data beyond the published maintainer details in `src/lib/site.ts`.

The current public demo uses neutral screenshot placeholders.
Screenshots use synthetic or clearly non-sensitive demo data and descriptive filenames.

## License

The repository licenses contributions under the [MIT License](LICENSE).
