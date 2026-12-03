## Summary

- SEO audit for solon.agency, then the safe fixes from that audit. The report is `docs/seo/SEO_AUDIT.md`. Owner follow-ups are `docs/seo/OWNER_ACTIONS.md`. Maintenance notes are `docs/seo/SEO_GUIDE.md`.
- Thin and off-site URLs (`client-nou`, offer PDFs, post-purchase, unsubscribe, feedback, message-sent, newsletter confirmation) are `noindex`. Their canonicals match the real URLs. `/confirmare-abonare/` no longer claims to be `/abonare/`. `/newsletter.html` no longer claims to be `/newsletter/`.
- `/telefon/` and `/newsletter.html` are in the sitemap. Homepage JSON-LD now includes the published phone, email, and Oradea address, plus a `WebSite` node. Blog posts get a `BreadcrumbList`. Share tags declare the real 1114×762 image and `ro_RO`. Manifest icons point at files that exist. Footer shows the street address. Skip link, pinned-tab color, and `rel="noopener noreferrer"` are updated. Romanian UI strings replace "Subscribe" and "Follow us". Three cedilla spellings are now comma-below.

## Risk areas

- Footer layout: one extra address line under the email on pages that already show the phone.
- Blog heading in the crumb is a paragraph styled like the old heading, so the article `<h1>` is the first heading.
- `/newsletter.html` stays the public newsletter URL. A prettier `/newsletter/` path was not created.
- No consent, pricing, short-link, or hosting changes. `demoanaf.ro/verified.js` is unchanged.
- `docs/` remains blocked by `.htaccess`.

## How to test

- `npm test` (two local failures are Git 2.17.1: `git init -b` in `tests/sitemap.test.js`, and the html-validate error text for a missing ref). On a current Git those should pass.
- `node --test tests/seo-indexation.test.js tests/jsonld.test.js tests/html-validate.test.js`
- Open `/`, a blog post, `/telefon/`, `/newsletter.html`, and `/confirmare-abonare/`. Check the footer address, one H1, and view-source canonicals.
- Confirm `/programare/` still matches the booking page and is absent from `sitemap.xml`.

## Rollback

Revert the branch. No redirects were added or removed. No URL that previously returned 200 was deleted. Sitemap entries added: `https://solon.agency/telefon/` and `https://solon.agency/newsletter.html`.
