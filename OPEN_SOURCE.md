# Open-source readiness

The GitHub repository is public. Before granting reuse rights:

1. Confirm ownership and the intended licence for source code, articles, diagrams, and images. Check third-party assets for licence terms and attribution. Record the scope in the README and add the approved licence and notices.
2. Repeat the secret scan across all branches and tags immediately before release. Review historical personal details, screenshots, and unpublished drafts separately.
3. Add a code of conduct and issue templates suited to a small editorial project. Private vulnerability reporting is already enabled and documented in `SECURITY.md`.
4. Confirm required build checks for `main` and enable dependency alerts and secret scanning where available.

## Previous domains

The public sites are `https://blog.0xniko.space/` and `https://0xniko.space/`. The previous `blog.0xniko.dev`, `0xniko.dev`, and `portfolio.nikoder.dev` hostnames currently fail DNS resolution.

If the old domains can be recovered, serve HTTPS on the old hostnames and return a permanent server-side redirect for each matching page, preserving its path and query. Redirect the old portfolio homepages to the current portfolio, and return a proper 404 for old paths without a suitable destination. Keep the redirects for at least one year. Submit each new sitemap in Google Search Console and use Change of Address where the old and new properties can be verified. Check individual article URLs and monitor indexing after the move.

[Google Search site-move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
