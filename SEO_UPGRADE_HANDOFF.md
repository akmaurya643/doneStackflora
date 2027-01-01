# STACKFLORA SEO Upgrade, Handoff (branch `seo-upgrade`, NOT pushed)

Design is unchanged: no component, CSS or layout was edited. The only change under `src/` is that five team photos are imported as `.webp` instead of `.png`.

## What changed

| Area | Change | Why |
|---|---|---|
| Social previews | Created the missing `public/images/hero-sculpture.png` (1200x630, site colours) and added og:image width, height, alt and twitter:image | Every page pointed to a file that did not exist |
| Images | 5 team PNGs (2.0-2.7 MB each) converted to WebP at the **same pixel size**, quality 95 (PSNR 39-45 dB, visually identical). Originals kept in `assets-original/` and are not deployed | About 12 MB less per Team page load. No image removed or resized |
| Schema | Organization `sameAs` now comes from `siteConfig.social` (single source, matches the visible footer). Personal phone and email removed from Person schema. Logo and image added | `index.html` and `data.js` had different LinkedIn and Facebook links |
| Sitemap | `lastmod` added to all 22 URLs | Helps Google prioritise recrawls |
| Hosting (`public/.htaccess`) | One-hop HTTP to HTTPS and www to apex, trailing-slash redirect, real HTTP 404 page, HSTS, security headers, gzip, cache rules (1 year for hashed `/assets`, 30 days for other media) | Targets the Semrush redirect and HSTS findings and the 404 behaviour |
| Speed | Meta Pixel now loads after page load (idle). GTM and GA4 are untouched | Less blocking work during first paint |

## Before you push, test these on a staging copy
1. `.htaccess` redirect loop check: open `http://stackflora.com`, `https://www.stackflora.com`, `/about` and `/about/` and confirm each ends at `https://stackflora.com/...` in one hop. If a loop appears (it can on hosts where SSL is terminated by a proxy), delete rule 1 and keep the rest.
2. `https://stackflora.com/xyz` returns **404** and shows the site's 404 page, not the homepage.
3. Run PageSpeed Insights and compare to your current numbers (I could not run Lighthouse here, so I am not claiming a score).

## Search Console: what you still have to do (I cannot access your account)
- **Indexing, then Pages:** export the "not indexed" list with its reasons and send it to me. The cause of the 18 pages cannot be read from code.
- Submit `https://stackflora.com/sitemap.xml` again after deploy, then use URL Inspection and Request Indexing on the key pages.
- After deploy, click Validate Fix on the redirect or canonical reasons that apply.
- Honest expectation: new errors stop appearing quickly, old ones clear over days to weeks. Nobody can make Search Console show zero overnight.

## Google Analytics: check once (2 minutes)
- The site loads GTM (`GTM-TQXDCGSP`) **and** a direct GA4 tag (`G-2RXFNQHHVM`). If the GTM container also contains a GA4 tag for the same property, page views double-count. In GTM Preview, confirm only one `page_view` fires per page.
- In GA4, under Admin, Data streams, Enhanced measurement, keep "Page changes based on browser history events" **on** (the site is a React SPA).
- Fix any robots.txt hits in the page report by filtering out bot traffic; this is a report setting, not a site bug.

## The "guarantee" wording
A ranking guarantee, or wording designed to feel like a guarantee while the fine print says otherwise, can mislead customers and breaks advertising rules (India's CCPA misleading-ad guidelines, among others). Google also states that no one can guarantee a #1 ranking. Use a promise you can actually keep:

- "We commit to the work, not to Google's algorithm: a full technical audit in week 1, monthly reports, and a clear plan for what we change and why."
- "If we miss an agreed deliverable (audit, pages, reports) we fix it at no extra cost."
- "You will see your keyword positions every month, whether they went up or not."
- Optional, if you want stronger risk reversal: a refund of the *fee for a deliverable* that was not delivered on time, written clearly in the contract.

## Round 2 (added)
| Item | What was done |
|---|---|
| Careers page | Recoloured from purple/blue to the site's cream and ink palette, pill buttons, same heading style. Layout and content unchanged. Application form recoloured too |
| Services page | The "Our Services" slider was loaded lazily so Google never saw its text. It is now in the pre-rendered HTML (614 to 1,100+ words). Colours and buttons aligned with the site. The 75-district section recoloured to the site palette |
| Contact details | Phone and email are shown in the footer and Contact page as tap-to-call and tap-to-mail links, and are back in the structured data |
| Per-page folders | Every route builds to its own `dist/<route>/index.html` (22 folders plus 404). `python3 scripts/verify_build.py` checks this after each build |
| Keywords | `keyword-research/stackflora_keywords.xlsx` and `.csv`: 49,800 unique candidate keywords for India (English, Hinglish, Hindi) and USA, UK, Canada, Japan, China, Thailand, Russia. Volume and difficulty columns are blank on purpose |

## Not done yet (needs your data or approval)
- City/country landing pages: I did not generate thousands of near-identical pages (Google treats those as doorway spam). Plan: a handful of strong hub pages first, then more only where keyword volume exists. Needs the volume data.
- Local-language pages (Russian, Japanese, Chinese, Thai): need a native-speaker review before publishing.
- Company name: when you become a Private Limited, update `siteConfig.name`, the footer, Terms/Privacy and the schema `legalName` (not added yet).
- Zapier weekly SEO report: needs your go-ahead.

## Round 3
- Team Blog: /blog/ + /blog/<slug>/ (menu + footer), BlogPosting schema, see BLOG_GUIDE.md
- robots.txt: explicit AI bots + Content-Signal (ai-train=yes; set to no if you prefer)
- llms.txt, llms-full.txt, per-page index.md, Accept: text/markdown rewrite, Link + Vary headers (.htaccess)
- WebMCP read-only tools, ProfessionalService schema (Lucknow, no street address)
- GA4 `ai_referral` event (tested: ChatGPT, Claude, Perplexity fire; Google does not)
