# Niko Blog

Engineering notes on applied AI, JavaScript, and distributed systems. Read them at [blog.0xniko.space](https://blog.0xniko.space/).

## Development

Use Node.js 22 and pnpm 10.22.0.

```sh
pnpm install --frozen-lockfile
pnpm start
pnpm typecheck
pnpm build
```

Docusaurus writes the static site to `build/`. GitHub Actions builds pull requests and deploys `main` to GitHub Pages. The site serves [RSS](https://blog.0xniko.space/rss.xml), [Atom](https://blog.0xniko.space/atom.xml), and an [XML sitemap](https://blog.0xniko.space/sitemap.xml).

See [CONTRIBUTING.md](CONTRIBUTING.md) for contributions and [OPEN_SOURCE.md](OPEN_SOURCE.md) for the outstanding licensing and migration work.
