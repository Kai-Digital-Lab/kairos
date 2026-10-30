# ADR-0009: Fully Static Output

## Status

Accepted

## Context

[ADR-0007](0007-hybrid-ssr-ssg-rendering-strategy.md) kept SSR as the default for locale redirects and error handling. Those were the only things that needed a server. The site has no form backend, accounts or per-request data, and none are planned for the short term. Running a server anyway meant carrying the Cloudflare adapter and its dependencies.

## Decision

- Use Astro's default static output with no adapter. Every route is generated at build time through `getStaticPaths()`.
- Handle redirects in `public/_redirects`: the root path and each category's redirect to its first theme. Those pages also build as HTML redirects, so they work in dev and as a fallback.
- Set security and cache headers in `public/_headers`.
- Serve the generated `404.html` with a 404 status for unknown routes.
- Keep demo layouts and the Blog out of search with `noindex` and a sitemap filter until they are launch-ready.

## Consequences

### Positive

- No server code runs in production, which removes a class of runtime vulnerabilities.
- Pages are served directly as static assets.
- Hosting no longer depends on a framework adapter, so the site can move between Cloudflare Pages and Workers.

### Negative

- Server features such as a form backend would need a new decision and an adapter, which only supports Cloudflare Workers.
- `public/_redirects` hardcodes each category's first theme and must be updated if that theme is renamed, removed or reordered.
- Build-time values are frozen until the next deploy, including the footer copyright year.
