# STACKFLORA SEO Remaining Tasks

**Prepared:** 14 December 2026  
This file distinguishes work completed in the source project from checks requiring hosting or Google/Semrush account access.

## GSC indexing diagnosis

| URL | Current status | Actual cause | Fix implemented | Remaining action |
|---|---|---|---|---|
| 18 not-indexed pages (the overview screenshot does not show their URLs) | Search Console overview reports 18 not indexed and 1 indexed; no per-URL status is visible. | Unknown from supplied evidence. Could not responsibly assign causes such as canonical, redirect, noindex, soft 404, or crawl discovery without the Page indexing details. | Pre-rendered route HTML, unique page metadata, crawlable robots policy, self-canonicals, and a corrected sitemap are present in the build. | In GSC, open **Indexing → Pages**, export the affected URL/reason table, inspect representative URLs and their live response, then use **Validate fix** only for the relevant reason. Request indexing for important corrected URLs. Google may still choose not to index a URL. |
| One indexed page and 62 clicks (screenshot totals) | Screenshot totals only. | Not a source-code diagnostic; no dates/URL performance table supplied beyond the overview. | No ranking or indexing promise made. | Recheck after deployment and allow recrawl; compare page-level data, not aggregate impressions alone. |

## Semrush sitemap redirect URLs

The report shows 21 sitemap URLs typed as redirects. The project source had 21 non-root URLs without a trailing slash, while route pages are directory `index.html` output. This source mismatch is corrected. Eleven URLs are visible by name in the supplied screenshot; the remaining rows below are included because the screenshot says the total is 21 and the same source pattern applies. The live destination/status remains unverified.

| Old sitemap form → corrected sitemap/canonical form | Screenshot evidence | Live status | Fix | Remaining action |
|---|---|---|---|---|
| `/services` → `/services/` | Within the reported 21-URL redirect total; exact row not visible in supplied screenshot | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/work` → `/work/` | Within the reported 21-URL redirect total; exact row not visible in supplied screenshot | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/about` → `/about/` | Screenshot-listed redirect finding | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/team` → `/team/` | Within the reported 21-URL redirect total; exact row not visible in supplied screenshot | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/insights` → `/insights/` | Within the reported 21-URL redirect total; exact row not visible in supplied screenshot | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/contact` → `/contact/` | Screenshot-listed redirect finding | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/careers` → `/careers/` | Screenshot-listed redirect finding | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/privacy` → `/privacy/` | Screenshot-listed redirect finding | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/terms` → `/terms/` | Screenshot-listed redirect finding | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/services/brand-strategy-design` → `/services/brand-strategy-design/` | Within the reported 21-URL redirect total; exact row not visible in supplied screenshot | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/services/web-design-development` → `/services/web-design-development/` | Within the reported 21-URL redirect total; exact row not visible in supplied screenshot | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/services/growth-marketing` → `/services/growth-marketing/` | Screenshot-listed redirect finding | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/work/forma` → `/work/forma/` | Within the reported 21-URL redirect total; exact row not visible in supplied screenshot | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/work/ever` → `/work/ever/` | Within the reported 21-URL redirect total; exact row not visible in supplied screenshot | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/work/orbit` → `/work/orbit/` | Screenshot-listed redirect finding | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/work/arch` → `/work/arch/` | Screenshot-listed redirect finding | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/work/pulse` → `/work/pulse/` | Within the reported 21-URL redirect total; exact row not visible in supplied screenshot | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/work/fieldnotes` → `/work/fieldnotes/` | Screenshot-listed redirect finding | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/insights/effective-business-website` → `/insights/effective-business-website/` | Screenshot-listed redirect finding | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/insights/seo-and-paid-advertising` → `/insights/seo-and-paid-advertising/` | Screenshot-listed redirect finding | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |
| `/insights/landing-pages-user-intent` → `/insights/landing-pages-user-intent/` | Within the reported 21-URL redirect total; exact row not visible in supplied screenshot | Live `Location`/status not captured | Submit canonical slash URL and retest after deployment |

After uploading `dist/`, verify each destination returns 200 and that each old slashless form redirects once to that destination (or returns the canonical response if your host does not redirect). Submit the new `https://stackflora.com/sitemap.xml` in GSC and rerun Semrush against the apex HTTPS property.

## Hostinger / production hosting

1. Upload the contents of the generated `dist/` directory, not the source directory, to the active document root.
2. Confirm directory URLs with trailing slashes serve their generated `index.html`; do not configure an all-path rewrite that returns the homepage for missing routes.
3. Check `https://stackflora.com/robots.txt`, `/sitemap.xml`, `/llms.txt`, all 22 canonical routes, and an unknown URL. The route URLs should serve pages; the unknown route should use `404.html` with an HTTP 404 status.
4. Confirm HTTP redirects to HTTPS and `www.stackflora.com` redirects to the canonical apex hostname without loops or chains. Those redirects are not configured by this Vite source build.
5. Semrush reported no HSTS. No server header config exists in the project. Hostinger documentation says `.htaccess` is supported on its Web, Cloud, and Agency hosting plans; confirm the actual plan and SSL/redirect setup before enabling it. If supported, configure `Strict-Transport-Security: max-age=31536000` on HTTPS only. Do not add `includeSubDomains` or `preload` without checking every subdomain. Then verify with a response-header request. See [Hostinger .htaccess guidance](https://www.hostinger.com/support/1583307-how-to-create-an-htaccess-file-at-hostinger/).

## Semrush follow-up

- Export the full details for the 21 sitemap warnings and confirm all slashless routes resolve to the slash URL with one redirect or no redirect.
- Export the 47 “only one internal link” page rows. The supplied screenshot does not list those pages; the current static route inventory has only 22 public paths and common navigation/footer links. Add contextual links only for genuinely isolated important pages.
- Rerun with the same JavaScript-rendering setting for a comparable crawl. Confirm the text-to-HTML warnings after the pre-rendered build is live.
- Recheck `llms.txt` and confirm the deployed file is served as text. The source now follows a Markdown heading, summary, and grouped-link structure. `llms.txt` is a proposal/convention, not a search ranking control; see [the llms.txt proposal](https://llmstxt.org/).

## GA4 and GTM follow-up

- The source preserves both `GTM-TQXDCGSP` and direct `G-2RXFNQHHVM`; whether the GTM container also sends the same GA4 page view cannot be determined from code alone.
- In GA4/Google tag settings, verify **Page views on browser history change** for this React SPA; check the official [GA enhanced-measurement page-view settings](https://support.google.com/analytics/answer/12131703?hl=en).
- Use Tag Assistant and GA4 DebugView to confirm one page-view per route, correct page location/referrer, and no duplicate page-view events. Do not infer tracking quality from the supplied dashboard screenshot alone.
- The screenshot lists active users separately from page views. Preserve those metric definitions. Investigate the `robots.txt` and second route-like title shown in the page report; they may be request/report naming or crawler noise, not necessarily user sessions.

## Quality and business-owner review

- Use Search Console URL Inspection to check rendered HTML and selected canonical after deployment.
- Collect field Core Web Vitals in Search Console or CrUX; no lab or real-user vitals test was available here.
- The build keeps the Careers-only Three.js chunk large. Consider deeper splitting only if a measured performance issue warrants it.
- Confirm the public business contact/profile information and review Privacy/Terms for the operating jurisdiction and current tracking/consent practice.
- Validate social profile destinations and actual form delivery expectations; external profiles and analytics settings could not be authenticated in this session.

## What is and is not verified

- **Verified locally:** source build; 22 generated HTML routes; XML sitemap syntax and route uniqueness; matching trailing-slash canonicals; unique titles and descriptions; one H1 per route; JSON-LD parsing; robots/llms output; TypeScript check.
- **Not verified live:** status codes, redirect destinations/chains, sitemap/robots/llms response headers, HSTS, canonical response headers, deployment content, real-user vitals, Search Console indexing state, or GA4/GTM event delivery.
- **No external index request was made:** this workspace has no Search Console authorization and the screenshot is not the Page indexing reason report.
