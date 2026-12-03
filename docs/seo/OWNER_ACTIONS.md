# Owner actions after the 2026-12-03 SEO audit

These items were not changed in `seo/audit-20261203`. Each one needs a fact, a decision, or work outside the repository.

## Decisions

1. **Trade-register number.** `terms/index.html` says `J05/1194/2024` in one paragraph and `J5/1194/2024` in the next. Confirm the Register entry and use one string. Schema does not include either number.
2. **AI crawlers.** `robots.txt` allows every bot that is not already disallowed (`/onboarding/bronze`, `/onboarding/silver`, `/onboarding/gold`, `/r/`). That includes GPTBot, Google-Extended, CCBot, ClaudeBot, and PerplexityBot. Say whether any of them should be blocked. Do not add Disallow rules until you decide.
3. **DemoANAF script.** Blog pages load `https://demoanaf.ro/verified.js` without a consent category. Other analytics and marketing tags stay `type="text/plain"` until consent. Say whether this badge must run before consent.
4. **CSP reports.** `.htaccess` sends Content-Security-Policy reports to `https://REPLACE_WITH_CSP_REPORT_COLLECTOR.invalid/`. Replace that URL before you enforce the policy. Clickjacking is already enforced.
5. **FAQ and HowTo markup.** Sixteen posts use `FAQPage` and two use `HowTo`. Google no longer shows FAQ rich results for most sites. The markup matches the visible text. Leave it, or remove it in a later edit. This branch did not remove it.
6. **Article authors.** JSON-LD `author` is the organization (`https://solon.agency/#organization`). A named author needs a public name, role, and page you are willing to publish. The footer phone control has visually hidden text "contact George". That is not enough for a `Person` profile.
7. **Comparative wording in articles.** Some posts contain phrases that can read as "best" or similar. They were not rewritten. Review them against the advertising rules you follow for this agency.

## Facts still missing

- Postal code for Oradea, str. Dimitrie Cantemir nr. 23, bl. D23, ap. 4. The street line now appears in the footer and in Organization schema. No postal code was invented.
- Opening hours, if you want them in schema. None are published today.
- A 1200×630 share image. Pages now declare the real file: `assets/img/solon-metaimage.png` is 1114×762. Social networks may still crop it.
- Blog `seo_title` values that should be shortened. Twenty-four titles are 61–70 characters because of the ` | SOLON Blog` suffix. The HTML gate allows 70. Google may truncate them.

## Outside the repository

- Google Search Console: confirm the property for `https://solon.agency/` and submit `https://solon.agency/sitemap.xml`. Bing already has `msvalidate.01` on the homepage. There is no `google-site-verification` meta in the repo.
- Google Business Profile: if a profile exists, add its URL to the homepage `sameAs` list. The list already has Instagram, Facebook, LinkedIn, and X.
- Reviews belong on the Business Profile. Do not add `Review` or `AggregateRating` markup for reviews that are not visible on the page.
- Large unused images under `assets/img/team/` and `assets/img/` (some PNGs are about 3 MB) are not referenced from HTML. Delete them only after you confirm nothing outside the site hotlinks them.
- New URLs for individual services (website, SEO, branding, digitalization) are a content project. The homepage still uses anchors.

## Not a defect

- The site is Romanian only. `hreflang` was not added.
- `/programare/` stays a byte copy of `/programare-consultanta-gratuita/` and stays out of the sitemap. Its canonical is the booking URL.
- Lastmod values stay in the format `scripts/update-sitemap.js` already preserves.
