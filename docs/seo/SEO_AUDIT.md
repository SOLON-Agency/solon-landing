# SOLON SEO audit

Audit date: 2026-12-03. Branch: `seo/audit-20261203`, cut from `origin/main` at `9f5f75ea` (local `main` was fast-forwarded six commits before the branch was created). This file was committed before any SEO code changes.

The public audit lives under `docs/`, which `.htaccess` already forbids. It is not a crawlable URL.

## Executive summary

SOLON (SOLON SRL) is a static HTML site for a Romanian LegalTech agency, not a law firm. Crawl basics are already in good shape: one canonical host (`https://solon.agency`), HTTPS and www redirects, trailing-slash 301s, a sitemap, branded 403/404/500 documents, self-hosted fonts, consent-gated analytics, and Article JSON-LD on blog posts.

The indexation gaps that matter are a handful of canonicals that point at URLs with no page, and transactional or empty pages left on `index,follow`. Structured data describes the firm but omits the address and phone that the site already publishes. The web manifest points at icon files that are not at the site root. Blog posts render in the first HTML response and already carry dates and an organization author.

No new practice-area pages, review markup, or AI-crawler blocks are part of the implementation. Those need an owner decision.

## Assumptions

| Item | Value used |
| --- | --- |
| SITE_URL | `https://solon.agency` (every canonical, `robots.txt`, `llms.txt`) |
| Business | SOLON SRL, digital agency for lawyers and LegalTech. CUI 49995463. Not a law practice, so `LegalService` / `Attorney` markup is the wrong type. |
| Services | Branding, websites, SEO, digitalization, subscription plans Bronze / Silver / Gold / Platinum |
| Market and language | Romania, Romanian (`lang="ro"`, article `inLanguage` `ro-RO`). No English URL set. |
| Keyword themes | Site and marketing for lawyers, cabinet digitalization, LegalTech tools, professional advertising rules |
| Office | Published on the terms page: Oradea, str. Dimitrie Cantemir nr. 23, bl. D23, ap. 4, jud. Bihor. No postal code in the repo. |
| Phone | `+40774431127`, visible in the footer as `0774 431 127` (`index.html` footer). The control also has visually hidden text "contact George". |
| Email | `contact@solon.agency` |
| Conversions | Free consultation (`/programare-consultanta-gratuita/`, alias `/programare/`), callback (`/telefon/`), newsletter, plan checkout on `mpy.ro` |
| Competitors | None named in the repo |
| PUSH_MODE | `branch` |
| Out of scope | Consent gating, pricing API, short-link rules, onboarding flows, legal-copy rewrites |

Registry numbers on the terms page disagree (`J05/1194/2024` at `terms/index.html:148` and `J5/1194/2024` at `terms/index.html:167`). Neither value is copied into schema.

## Stack

Static HTML, CSS, and vanilla JavaScript. Blog pages are generated from `templates/layout.html` and Markdown by `scripts/build.js`. Homepage pricing is built from a snapshot at deploy time. Hosting is Apache (`.htaccess` on Hostico). Package manager is npm (`package-lock.json`). There is no TypeScript project and no ESLint script. Tests are `node --test` via `npm test`. CI runs tests, HTML validation, and Lighthouse on the homepage (`.github/workflows/lighthouse.yml`, floors 0.70 performance, 0.85 accessibility, best practices, and SEO).

Rendering is SSG: indexable copy, links, and JSON-LD are in the HTML file. The exception is `/feedback/`, whose questionnaire is a Google Forms iframe.

## Scorecard

Scores are 0–5 before any fix on this branch.

| Area | Score | Rationale |
| --- | --- | --- |
| A. Crawlability and indexation | 3 | Host, sitemap, and error documents are solid. Two canonicals point at missing URLs, and thin utility pages are indexable. |
| B. Rendering | 5 | Marketing and article HTML is server-rendered. Internal links are real `<a href>`. |
| C. URL and architecture | 4 | Lowercase hyphenated slugs, trailing slash, click depth is low. Services live as homepage anchors, not URLs. |
| D. On-page | 4 | Unique titles and descriptions, one real `<h1>` on articles and the homepage. Newsletter and feedback use `<h2>` only. Many blog titles exceed 60 characters because of the `\| SOLON Blog` suffix. |
| E. Structured data | 3 | Organization, OfferCatalog, and Article JSON-LD parse. No `WebSite`, no `BreadcrumbList`, and the organization node has no address or phone. |
| F. Performance | 4 | Hero is preloaded WebP with `fetchpriority="high"`. Fonts are self-hosted. Multi-megabyte unused PNGs sit in `assets/img/`. |
| G. Mobile, UX, accessibility | 4 | Viewport, form labels, and error-page skip links exist. Marketing pages have no skip link. `mask-icon` color is the invalid token `var(--primary)`. |
| H. E-E-A-T / YMYL | 3 | Terms, privacy, and cookies exist. Articles are dated and attributed to the organization, not a named author. Registry number is inconsistent. |
| I. Local SEO | 3 | Phone and email repeat in the footer. Street address is only on the terms page. No Google Business Profile URL in the repo. |
| J. International | 4 | Single language, `lang="ro"`, UTF-8. Three sources still use cedilla ş/ţ. `hreflang` is not required for one language. |
| K. Content architecture | 3 | Large LegalTech blog and case studies. No standalone service URLs. Recommendations only. |
| L. Security and privacy | 4 | HSTS, nosniff, Referrer-Policy, frame protection, consent-gated tags. `demoanaf.ro/verified.js` loads without a consent category. CSP is Report-Only with a placeholder collector. |
| M. Measurement | 3 | GA4 and Bing `msvalidate.01` are present. No Google Search Console verification meta in the repo. |
| N. AI search | 4 | `llms.txt` names the entity and key URLs. `robots.txt` does not mention AI crawlers, so they follow `User-agent: *`. |
| O. Branding assets | 3 | Favicon links resolve. `site.webmanifest` and `browserconfig.xml` point at root paths that do not exist. Default OG image is 1114×762, not 1200×630. |
| P. Conversion | 4 | Consultation and callback CTAs are in the header. Thank-you and download URLs are indexable. Newsletter button label is English ("Subscribe"). |

## Baseline

Measured on this branch before code changes.

- `node scripts/build.js` completed and left the worktree clean (blog generation is idempotent).
- `npm test` on 2026-12-03, before code changes. There is no `lint` or `typecheck` script. First run failed `tests/html-validate.test.js` because `html-validate` was not installed (`package.json` lists it; `npm install` added it and did not change `package-lock.json`). After that install, `node --test tests/html-validate.test.js` passed "every served page matches the HTML baseline". One subtest still fails locally: it expects the git error text `Could not read origin/does-not-exist`, and Git 2.17.1 prints `fatal: Invalid object name 'origin/does-not-exist'`.
- The same Git 2.17.1 lacks `git init -b`, so `tests/sitemap.test.js` subtest `--from-git dates changed pages…` fails while creating a throwaway repo. That failure is environmental. It is not fixed on this branch. CI on a current Git should not hit it.
- The rest of `npm test` passed (feature flags, forms, consent, JSON-LD, sitemap resolution, short links).
- Inventory: 104 HTML documents outside `r/`, `onboarding/`, `tests/`, and `templates/`. Sitemap has 85 URLs. Every sitemap loc has a local `index.html`. JSON-LD scripts that were parsed did not throw.
- Schema types found: Article 78, FAQPage 16, HowTo 2, DefinedTermSet 1, Organization 1, OfferCatalog 1.
- Homepage hero: preload of `hero-img-400w.webp` / `520w` / `780w`, `fetchpriority="high"` on the `<img>` (`index.html` around the LCP image).
- `assets/img/solon-metaimage.png` is 1114×762, 61 KB.
- Largest files under `assets/` include unused team PNGs (about 1.4–3.0 MB) and social carousel PNGs near 1 MB. Those PNGs are not referenced from HTML.
- Lighthouse was not run in this environment. Homepage floors live in `.github/workflows/lighthouse.yml`. This audit uses static analysis of the HTML that production serves.

## Findings

Status values: **AUTO-FIX** (this branch), **NEEDS-INPUT**, **OFF-REPO**.

| ID | Area | Severity | Evidence | SEO impact | Recommended fix | Effort | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A1 | A | High | `confirmare-abonare/index.html:14` canonical `https://solon.agency/abonare/`. No `abonare/` directory. | Canonical points at a URL that 404s. | Point canonical, `og:url`, and Twitter URL at `https://solon.agency/confirmare-abonare/` and `noindex` the confirmation page. | S | Done `def4fb9b` |
| A2 | A | High | `newsletter.html:13` canonical `https://solon.agency/newsletter/`. No `newsletter/` directory. IndexNow maps the file to `https://solon.agency/newsletter.html` (`scripts/indexnow.js`). | The declared canonical does not match a 200 URL. | Set canonical and social URLs to `https://solon.agency/newsletter.html`. Add that URL to the sitemap. | S | Done `def4fb9b` |
| A3 | A | High | `client-nou/index.html:12` and `:31` (`index,follow` plus meta refresh to Google Forms). `oferta/index.html:12` and `oferta-mobile/index.html:12` (auto PDF download, almost no body). `abonament/bronze/index.html:13` ("Felicitări"). `mesaj-trimis/index.html:13`. `unsubscribe/index.html:13`. `feedback/index.html:14` (form is an iframe). | Thin or post-conversion URLs can be indexed and can compete with money pages. | `noindex, follow` on these templates. Keep them out of the sitemap. | S | Done `def4fb9b` |
| A4 | A | Medium | `telefon/index.html:14` vs `:18`. Same slash mismatch on `studii-de-caz/avocat-sebastian-nagy/index.html` and `studii-de-caz/tslaw/index.html`. | `og:url` is the pre-redirect URL. Apache already 301s directories to the slash form (`.htaccess` trailing-slash rule). | Make `og:url` and `twitter:url` identical to the canonical. | S | Done `def4fb9b` |
| A5 | A | Medium | `sitemap.xml` has no `https://solon.agency/telefon/`. The page is `index,follow` with its own title and H1 (`telefon/index.html:9`, `:116`). | A conversion URL is omitted from the sitemap. | Add the loc. The sitemap writer keeps existing locs (`scripts/update-sitemap.js`). | S | Done `def4fb9b` |
| A6 | A | Low | `robots.txt:1-5` allows all other bots via `User-agent: *` and does not name GPTBot, Google-Extended, CCBot, ClaudeBot, or PerplexityBot. | AI training and answer-engine crawl follow the default allow. | Leave the allow in place. Owner chooses a policy. Do not add Disallow silently. | S | NEEDS-INPUT |
| A7 | A | Low | `sitemap.xml` lastmod mixes `YYYY-MM-DD` and full timestamps. `scripts/update-sitemap.js` keeps a stored value when the calendar day does not move (`expectedLastmod` in `tests/sitemap.test.js`). | No indexation bug. Google accepts both. | Leave the writer as it is. | S | NEEDS-INPUT |
| A8 | A | Info | `.htaccess` HTTPS and www 301s, `ErrorDocument` 403/404/500, `robots.txt` disallows `/onboarding/*` and `/r/`, `/programare/` is a byte copy with the booking canonical and is absent from the sitemap (`AGENTS.md`). | Controls that should stay. | No change. | S | n/a |
| B1 | B | Medium | `feedback/index.html:236` iframe `data-src` to Google Forms. | The questionnaire is not in the initial HTML. | `noindex` (see A3). Do not copy form questions into the page. | S | Done `def4fb9b` |
| B2 | B | Info | Blog and homepage body, headings, and JSON-LD are in the file. Nav links are `<a href>`. | Eligible for indexing without JS. | No prerender project. | — | n/a |
| C1 | C | Low | Services are `index.html` anchors (`/#servicii`, `/#pricing`), not URLs. | Those intents cannot rank as their own URLs. | New service URLs are content work, not this branch. | L | NEEDS-INPUT |
| D1 | D | Medium | `newsletter.html:64` and `feedback/index.html:232` are `<h2>` with no `<h1>`. `.section-title h1` and `h2` share rules (`assets/css/style.css:652`). | Newsletter is indexable and has no H1. Feedback is covered by A3. | Promote the newsletter heading to `<h1>`. | S | Done `def4fb9b` |
| D2 | D | Low | 24 blog `<title>` values are 61–70 characters, for example `blog/glosar-marketing-digital-avocati/index.html` ("Glosar de marketing digital pentru avocați: 30 de termeni \| SOLON Blog"). Descriptions sampled are within 160 characters. | Google may truncate the suffix. Titles are still unique. | Do not mass-rewrite titles. Owner can shorten `seo_title` per post. | M | NEEDS-INPUT |
| D3 | D | Low | `templates/post.html:3` breadcrumb says "Home". Case studies use "Acasă". An `<h2>` ("Blog LegalTech") is emitted before the article `<h1>` (`templates/post.html:4` and `:19`). | English crumb on a Romanian site. Heading order is H2 then H1. | Use "Acasă". Render the section label as a `<p>` with the existing breadcrumb heading style. | S | Done `5a587141` |
| D4 | D | Medium | `assets/img/solon-metaimage.png` is 1114×762. Pages set `og:image` and do not set width, height, alt, or `og:locale`. | Social cards can crop. Locale is implicit. | Declare the real pixel size and `og:locale` `ro_RO`. Do not invent a 1200×630 crop. | S | Done `5a587141` |
| E1 | E | Medium | Organization JSON-LD on `index.html:123` has name, url, logo, taxID, areaServed, sameAs. It has no address, telephone, or email. The footer publishes the phone (`index.html` `tel:+40774431127`). The terms page publishes the street address (`terms/index.html:147`). | Entity matching for local and brand queries is weaker than the visible data. | Add postal address, telephone, and email from those sources. Add a `WebSite` node with `@id` `https://solon.agency/#website`. Show the street address in the footer next to the phone. Do not add a trade-register number. | S | Done `5a587141` |
| E2 | E | Medium | Visible breadcrumbs on blog posts (`templates/post.html:1-8`) have no `BreadcrumbList`. | Breadcrumb rich results are unavailable. | Emit `BreadcrumbList` from `scripts/build.js` (Home → Blog → article). | M | Done `5a587141` |
| E3 | E | Low | Default article author is `https://solon.agency/#organization` (`scripts/json-ld.js` `defaultArticleDocument`). | Weaker E-E-A-T than a named author with a bio. | Do not invent a person. | M | NEEDS-INPUT |
| E4 | E | Low | 16 `FAQPage` and 2 `HowTo` nodes in blog JSON-LD. | Google has limited FAQ rich results to a narrow set of sites. The markup is still valid structured data and matches on-page FAQs. | Do not remove it in this branch. Owner can decide later. | M | NEEDS-INPUT |
| E5 | E | Info | No `AggregateRating` or `Review` markup. | Correct for this site. | Do not add it. | — | n/a |
| F1 | F | Low | `assets/img/team/eduard.png` (~2.8 MB), `oana.png` (~2.7 MB), `asn-servicii-foto-profesionale-avocati-solon.png` (~3.0 MB). Not referenced from HTML. | They are not LCP candidates. They inflate the repo and would be heavy if linked later. | Leave the files. Confirm before deleting. | S | NEEDS-INPUT |
| F2 | F | Info | `.htaccess` long-cache for `/assets/`, HTML `no-cache`, gzip fallback, self-hosted woff2 preload. | Good static-asset policy. | No hosting change. | — | n/a |
| G1 | G | Medium | Skip link exists on `404.html:32` (and 403/500) only. `.skip-link` is in `assets/css/error-pages.css:14`. | Keyboard users on articles and the homepage have no skip link. | Add the same control to the blog layout and the homepage, with styles in `style.css`. | S | Done `5a587141` |
| G2 | G | Low | `templates/layout.html:34` `mask-icon` `color="var(--primary)"`. Brand token is `#03170C` (`assets/css/style.css:11`). `msapplication-TileColor` is `#da532c` (generator default). | Safari pinned-tab color does not resolve a CSS variable in that attribute. | Set mask and tile color to `#03170C`. | S | Done `5a587141` |
| G3 | G | Low | Footer links use `target="_blank"` without `rel` (`templates/layout.html:159`, `index.html` footer). | Reverse tabnabbing on older clients. Terms open in a new tab. | Add `rel="noopener noreferrer"` where `target="_blank"` has no `rel`. Do not remove `target`. | S | Done `5a587141` |
| H1 | H | Medium | `terms/index.html:148` `J05/1194/2024` vs `:167` `J5/1194/2024`. | Trust and citation mismatch on a YMYL identification block. | Owner confirms the Register number. Do not pick one here. | S | NEEDS-INPUT |
| H2 | H | Low | `cookies/index.html:161` and `terms/index.html:167` use cedilla ş/ţ. `blog/posts/e-factura-pentru-avocati-ghid-integrare.md:297` has "Ataşarea". | Romanian orthography expects comma-below (ș ț). Meaning does not change. | Replace cedilla with comma-below in those three sources and regenerate the article. | S | Done `5a587141` |
| H3 | H | Info | Advertising-style phrases appear inside educational articles (sample includes `blog/servicii-seo-profesionale-juridice/index.html`). | Some may be fine in a how-to. Some may read as comparative claims. | Do not rewrite article bodies. Owner reviews. | L | NEEDS-INPUT |
| I1 | I | Medium | Address is on the terms page only. Footer has phone and email, not the street. | NAP is incomplete on the pages Google sees most. | Footer line plus Organization address (E1). No map embed (privacy and performance). | S | Done `5a587141` |
| I2 | I | Low | No Google Business Profile URL in `sameAs` (`index.html` JSON-LD). sameAs already lists Instagram, Facebook, LinkedIn, and X. | Local pack is unmanaged from the repo. | Owner adds the profile URL if one exists. | S | OFF-REPO |
| J1 | J | Low | Cedilla characters, see H2. No `hreflang`. | One language does not need `hreflang`. | Fix diacritics only. | S | Done `5a587141` |
| K1 | K | Low | Blog covers tools, websites, cookies, schema, and advertising rules. There is no `/servicii/` URL tree. | Informational queries are covered. Commercial service queries land on the homepage. | Topic and service-page ideas in the roadmap. Do not create pages. | L | NEEDS-INPUT |
| L1 | L | Medium | `templates/layout.html` loads `https://demoanaf.ro/verified.js` with `defer` and no `data-consent-category`. Other tags use `type="text/plain"`. | A third party runs before consent. Consent logic is out of scope for a silent change. | Owner decides whether the ANPC/DemoANAF badge must load unconditionally. | M | NEEDS-INPUT |
| L2 | L | Low | `.htaccess` CSP Report-Only collector is `REPLACE_WITH_CSP_REPORT_COLLECTOR.invalid`. | Reports are discarded. Clickjacking is still enforced with `X-Frame-Options` and `frame-ancestors`. | Owner supplies a collector before enforcing CSP. | S | NEEDS-INPUT |
| M1 | M | Low | Bing: `index.html` `msvalidate.01`. No `google-site-verification`. GA4 `G-H41D7KCWHX` is consent-gated. | Search Console ownership is not visible in the repo. | Verify the property and submit the sitemap. | S | OFF-REPO |
| N1 | N | Info | `llms.txt` states SOLON SRL, CUI, and primary URLs, and distinguishes the firm from Multisoft SOLON. | Useful for answer engines. | Keep it updated when key URLs change. | S | n/a |
| O1 | O | High | `assets/img/favicon/site.webmanifest:6` `src` `/android-chrome-192x192.png`. `browserconfig.xml:5` `src` `/mstile-150x150.png`. Files exist only under `assets/img/favicon/`. | Manifest icons 404. Installed-icon and tile requests fail. | Point both files at `/assets/img/favicon/…`. | S | Done `5a587141` |
| P1 | P | Low | `templates/layout.html:140` button text "Subscribe". Footer heading "Follow us". | Romanian page, English control. | Use "Abonează-te" and "Urmărește-ne" in the template, homepage, and `newsletter.html`. | S | Done `5a587141` |
| P2 | P | Medium | Thank-you and unsubscribe URLs are indexable. See A3. | Soft landing pages in the index. | `noindex`. | S | Done `def4fb9b` |

## What this branch will change

AUTO-FIX rows only. No URL is removed. `/newsletter.html` stays the newsletter URL because that file is the 200 response. `/confirmare-abonare/` stops claiming to be `/abonare/`.

Out of the AUTO-FIX set on purpose:

- AI crawler Disallow rules (A6).
- Title rewrites (D2).
- A new 1200×630 OG asset (D4 declares the real size only).
- Named authors, FAQ/HowTo removal, review stars (E3, E4, E5).
- Deleting large binaries (F1).
- Consent changes for DemoANAF (L1).
- New service or location pages (C1, K1).
- Choosing between the two trade-register numbers (H1).

## 30 / 60 / 90 days

**30 days.** Confirm the trade-register number and put one string on the terms page. Decide the AI crawler policy and whether `demoanaf.ro/verified.js` may load before consent. Add a Google Search Console property and submit `https://solon.agency/sitemap.xml`. If a Google Business Profile exists, add its URL to `sameAs`. Supply a 1200×630 OG image if social previews look cropped.

**60 days.** Name article authors (job title only where it is already public) and link `author` to a `Person` `@id`. Decide whether FAQ and HowTo blocks stay. Shorten blog `seo_title` values that truncate in search. Give the footer the same address line on hand-maintained pages that do not use `templates/layout.html` if any were missed.

**90 days.** Plan standalone URLs only where search intent is commercial and the homepage anchor is not enough (website build, SEO, branding, digitalization). Each new URL needs a unique title, one H1, internal links, sitemap entry, and no outcome claims. Collect reviews on the Business Profile, not as self-serving `Review` markup.

## Limitations

- No Lighthouse run in this session. CI already asserts homepage category floors.
- No crawl of the live host. Redirect and header behaviour is taken from `.htaccess`, which production must actually honour.
- HTML comments were ignored when counting H1s. An earlier pass that counted comments reported extra H1s on case studies. Those extra H1s are inside comments. Live case-study pages have one H1.
- Image `alt` gaps found in a first pass were also inside comments. Live `<img>` tags in the scanned set have `alt`.
- The audit does not judge UNBR advertising rules. Article claims that sound comparative are listed for the owner (H3), not rewritten.


## After implementation

Commits on `seo/audit-20261203`:

- `0f8ab2fb` docs(seo): add SEO audit report
- `def4fb9b` fix(seo): keep thin pages out of the index
- `5a587141` feat(seo): add entity data, breadcrumbs, and share metadata

Scorecard movement: A 3→4, E 3→4, I 3→4, J 4→5, O 3→4, P 4→5. B stays 5. C, D, F, G, H, K, L, M, and N stay where they were. D still has blog titles over 60 characters. G now has a skip link on pages that already expose `#main`, and the pinned-tab color is `#03170C`. H still has the conflicting trade-register number.

Static check of the files this branch will serve:

- 88 indexable HTML pages (outside `onboarding/`, `r/`, `tests/`, and `templates/`) each have a title, a meta description, a canonical, and exactly one `<h1>`.
- The only repeated title is the intentional pair `/programare/` and `/programare-consultanta-gratuita/`. The alias canonical stays on the booking URL and is not in the sitemap.
- 154 JSON-LD scripts parse. 0 fail.
- Sitemap has 87 locs. Each loc matches a local file, that file's canonical, and an indexable robots directive. `robots.txt` still points at `https://solon.agency/sitemap.xml`.
- `/programare/index.html` is byte-identical to the booking page.
- `npm test` still has the two Git 2.17.1 failures recorded in Baseline (`git init -b`, and the html-validate error-string assertion). `tests/html-validate.test.js` subtest "every served page matches the HTML baseline" passed after these edits. `tests/seo-indexation.test.js`, `tests/jsonld.test.js`, `tests/forms.test.js`, and `tests/blog-og-article.test.js` passed.
- No Lighthouse run in this session. Homepage CI floors are unchanged.

No new dependencies. No `.env` files, secrets, or hosting config changes.
