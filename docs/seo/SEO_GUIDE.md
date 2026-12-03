# Maintaining SEO on solon.agency

The site is static HTML. Production origin is `https://solon.agency`. Blog HTML is generated. Do not hand-edit files under `blog/<slug>/` or `blog/index.html`.

## Where things live

| Concern | Location |
| --- | --- |
| Canonical host, HTTPS, www, trailing slash, error documents | `.htaccess` |
| Crawler rules | `robots.txt` |
| URL list | `sitemap.xml`, updated by `scripts/update-sitemap.js` |
| Blog titles, descriptions, canonicals, Open Graph | `templates/layout.html`, filled by `scripts/build.js` |
| Article body and optional custom JSON-LD | `blog/posts/*.md` front matter |
| Article and breadcrumb JSON-LD | `scripts/json-ld.js`, injected by `scripts/build.js` |
| Homepage organization and website JSON-LD | `index.html` (`@graph` with `@id` `https://solon.agency/#organization` and `https://solon.agency/#website`) |
| Default share image | `assets/img/solon-metaimage.png` (1114×762). Width, height, alt, and `og:locale` are `ro_RO` |
| Firm name, CUI, and key URLs for answer engines | `llms.txt` |
| Booking alias | `programare/index.html` is copied from `programare-consultanta-gratuita/index.html` by `scripts/sync-programare-alias.js` |
| Icons | `assets/img/favicon/`. `site.webmanifest` and `browserconfig.xml` must point at that directory |

`docs/` is forbidden by `.htaccess`. These notes are not a public URL.

## Commands

```bash
node scripts/build.js
node scripts/update-sitemap.js
node scripts/sync-programare-alias.js
npm test
node --test tests/seo-indexation.test.js tests/html-validate.test.js
```

The pre-commit hook rebuilds the blog, minifies CSS and JS, restamps `?v=` hashes, syncs `/programare/`, and refreshes sitemap lastmod. Inspect `git status` before you commit. Do not stage unrelated files.

## New page checklist

1. Put the page at `path/index.html` so the public URL is `https://solon.agency/path/`.
2. Set `<html lang="ro">`, one `<title>`, one meta description, and `<meta name="robots" content="index,follow">` only if the page should be indexed.
3. Canonical, `og:url`, and `twitter:url` must be the same absolute URL, with the trailing slash used by `.htaccess`.
4. Add `og:image`, `og:image:alt`, `og:image:width`, `og:image:height`, and `og:locale` (`ro_RO`).
5. Use exactly one `<h1>`. Do not put another heading above it.
6. Add a skip link to `#main` when the page has `<main id="main">`.
7. Add the page to `sitemap.xml` only when it is indexable. `tests/seo-indexation.test.js` and `tests/sitemap.test.js` check that sitemap URLs exist, match the canonical, and are not `noindex`.
8. Internal links in the header or footer should use a real `<a href>`. External `target="_blank"` links need `rel="noopener noreferrer"`.
9. Do not invent an address, phone, price, award, or review. Reuse the footer line and the homepage organization node.
10. Run `node scripts/build.js` if the page is a blog post. Add the Markdown file, then build. Set `seo_title` when the document title would pass 70 characters with ` | SOLON Blog`.
11. Run the HTML baseline (`node --test tests/html-validate.test.js`) and `npm test`.

## Pages that must stay out of the index

`noindex, follow` is set on confirmation, download, unsubscribe, feedback, post-purchase, and the Google Forms redirect:

- `client-nou/`
- `oferta/` and `oferta-mobile/`
- `abonament/bronze/`, `abonament/silver/`, `abonament/gold/`
- `mesaj-trimis/`
- `confirmare-abonare/` (canonical is this URL, not `/abonare/`)
- `unsubscribe/` and `unsubscribe/success/`
- `feedback/`

`/newsletter.html` is the real newsletter URL. Do not point its canonical at `/newsletter/` unless that directory exists.

`/programare/` must not be added to the sitemap, IndexNow, or `llms.txt`.

## Structured data rules

- SOLON is an agency. Do not mark the firm up as `LegalService` or `Attorney`.
- Do not add `AggregateRating` or `Review`.
- Organization `telephone` is `+40774431127` because that number is the footer `tel:` link. Organization `address` is the terms-page address, also printed in the footer. Do not add a trade-register number until the two strings in `terms/index.html` match.
- Blog breadcrumbs are `Acasă` → `Blog LegalTech` → the article title. The visible crumb and the `BreadcrumbList` names must stay the same.
- Custom `json_ld` in a post replaces the default Article script. The breadcrumb script is separate and still emitted.

## Romanian copy

Use comma-below ș and ț, not cedilla ş and ţ. The newsletter button is "Abonează-te". The footer social heading is "Urmărește-ne".
