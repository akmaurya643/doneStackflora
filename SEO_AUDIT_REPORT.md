# STACKFLORA Technical SEO Audit

**Audit date:** 14 December 2026  
**Scope:** Supplied StackFlora React/Vite project, generated production output, and the attached Semrush, GA4, and Search Console screenshots.  
**Live verification:** Homepage content was readable through a web index/browser view. Direct route, sitemap, robots, response-header, and redirect-status checks could not be completed in this environment. Treat host-level HTTP details below as unverified.

## Executive diagnosis

The supplied project is a React 19 + React Router 7 + Vite 7 + Tailwind CSS 4 application. Its build uses `scripts/prerender.mjs` to generate static HTML for 22 public routes; this makes page text and metadata available in initial HTML instead of relying on client-side JavaScript. The Semrush campaign screenshot says JavaScript rendering was disabled.

The most concrete screenshot-to-source match is the sitemap redirect warning: the source sitemap had 22 entries, with the 21 non-home route URLs emitted without trailing slashes. Semrush reports 21 sitemap URLs as redirects, and the visible rows use those same slashless routes. The project now consistently emits trailing-slash URLs in sitemap entries, canonicals, JSON-LD page URLs, and internal links. The destination/HTTP status of each live route still needs a deployed recrawl to confirm.

The Search Console overview screenshot shows 62 clicks, one indexed page, and 18 not indexed pages. It does not show the Page indexing reasons or the affected URL list. That screenshot alone cannot identify individual GSC causes, and no indexing claim is made here.

## Project architecture and crawl model

- `package.json`: React 19.2.6, React Router 7.18.4, Vite 7.3.7, Tailwind 4.1.17; scripts are `dev`, `build`, and `preview`. No lint script is defined.
- `src/Website.jsx`: BrowserRouter route declarations and shared page shell; `WebsiteContent` is also used for server rendering.
- `src/entry-server.jsx`: MemoryRouter render entry point for build-time rendering.
- `src/seo.js`: page metadata from route path and dynamic content in `src/data.js`.
- `scripts/prerender.mjs`: builds route HTML, JSON-LD, `dist/sitemap.xml`, and `dist/robots.txt`; it also refreshes `public/sitemap.xml`.
- `src/routeUrl.js` and `src/components/AppLink.jsx`: normalized internal route URL/canonical-slash behavior.
- `public/`: source assets and crawler files. There was no `llms.txt` or `.htaccess`/hosting header configuration in the supplied project before these changes.
- Routes are client navigable, but production pages are now pre-rendered as static HTML. Hosting controls final HTTP status, HTTPS redirects, headers, and unknown-path behavior.

## Complete public route inventory

All 22 sitemap routes have generated route HTML. They are configured as public and indexable; unknown paths render a noindex 404 document. “Local HTML” indicates generated output, not a verified live HTTP 200.

| Route | Component | Purpose | Indexable | Canonical | Title | Meta description | H1 | Local HTML |
|---|---|---|---|---|---|---|---|---|
| `/` | `Home` | Studio overview and primary service discovery | Yes | `/` | STACKFLORA \| Digital Growth, Web Design & Development | STACKFLORA is a digital growth studio helping businesses with web design and development, brand strategy, SEO, and performance marketing. | Build beyond ordinary | Generated |
| `/services/` | `Services` | Service overview | Yes | `/services/` | Web Design, Branding & Digital Marketing Services \| STACKFLORA | Explore STACKFLORA services for brand strategy, web design and development, SEO, and growth marketing. | A bigger picture. A better experience. | Generated |
| `/work/` | `Work` | Portfolio concept index | Yes | `/work/` | Selected Digital Design & Web Concepts \| STACKFLORA | Explore original concept work across brand identity, ecommerce, web design, and digital campaigns by STACKFLORA. | A different way to see what’s possible. | Generated |
| `/about/` | `About` | Studio background and approach | Yes | `/about/` | About STACKFLORA \| Digital Growth Studio | Learn about STACKFLORA’s approach to strategy, creative design, website development, and digital growth. | Independent minds. Connected thinking. | Generated |
| `/team/` | `Team` | Founder and practice areas | Yes | `/team/` | STACKFLORA Team \| Strategy, Design & Development | Learn about the disciplines behind STACKFLORA’s strategy, creative design, web development, and marketing work. | Clear direction. Connected disciplines. | Generated |
| `/insights/` | `Insights` | Article index | Yes | `/insights/` | Digital Strategy, SEO & Web Design Insights \| STACKFLORA | Read practical perspectives about business websites, SEO, paid advertising, and landing page design. | Curiosity is a good starting point. | Generated |
| `/contact/` | `Contact` | Project contact and inquiry brief | Yes | `/contact/` | Contact STACKFLORA \| Discuss a Digital Project | Contact STACKFLORA to discuss a website, brand strategy, or digital marketing project. | A good idea deserves a good conversation. | Generated |
| `/careers/` | `Careers` | Career-interest information | Yes | `/careers/` | Careers & Applications \| STACKFLORA | Explore career areas at STACKFLORA and prepare an application for review. | Build your future with us. | Generated |
| `/privacy/` | `Legal` | Privacy notice | Yes | `/privacy/` | Privacy Policy \| STACKFLORA | Read how the STACKFLORA website handles information submitted through its forms and website features. | A little clarity on privacy. | Generated |
| `/terms/` | `Legal` | Website terms | Yes | `/terms/` | Website Terms \| STACKFLORA | Review the terms and information that apply to the STACKFLORA website and its concept portfolio. | Using this website. | Generated |
| `/services/brand-strategy-design/` | `ServiceDetail` | Individual service information | Yes | `/services/brand-strategy-design/` | Brand Strategy & Creative Design \| STACKFLORA | Create a recognizable identity through clear positioning, thoughtful design, and a consistent digital presence. | Brand Strategy & Creative Design | Generated |
| `/services/web-design-development/` | `ServiceDetail` | Individual service information | Yes | `/services/web-design-development/` | Web Design & Development \| STACKFLORA | Build responsive, engaging websites that combine visual quality, intuitive user experiences, and reliable performance. | Web Design & Development | Generated |
| `/services/growth-marketing/` | `ServiceDetail` | Individual service information | Yes | `/services/growth-marketing/` | Growth Marketing \| STACKFLORA | Connect businesses with the right audience through thoughtful campaigns, relevant content, and continuous improvement. | Growth Marketing | Generated |
| `/work/forma/` | `ProjectDetail` | Individual self-initiated concept | Yes | `/work/forma/` | Forma E-commerce Concept \| STACKFLORA | A considered shopping experience for an imagined everyday-goods brand. Warm editorial typography, simple navigation, and a product-first approach bring the idea to life. | Forma . | Generated |
| `/work/ever/` | `ProjectDetail` | Individual self-initiated concept | Yes | `/work/ever/` | Ever Branding Concept \| STACKFLORA | An original visual identity concept for a forward-thinking lifestyle brand. Playful geometry meets a confident, surprisingly simple typographic system. | Ever . | Generated |
| `/work/orbit/` | `ProjectDetail` | Individual self-initiated concept | Yes | `/work/orbit/` | Orbit Marketing Concept \| STACKFLORA | A connected campaign concept that shows how a coherent visual story can travel from landing page to paid media without losing its spark. | Orbit . | Generated |
| `/work/arch/` | `ProjectDetail` | Individual self-initiated concept | Yes | `/work/arch/` | Arch Studio Web Design Concept \| STACKFLORA | An architectural studio website concept with editorial proportions and an understated sense of materiality. A deliberately quiet design lets the work take the lead. | Arch Studio . | Generated |
| `/work/pulse/` | `ProjectDetail` | Individual self-initiated concept | Yes | `/work/pulse/` | Pulse Web Design Concept \| STACKFLORA | A landing-page concept for an imagined analytics platform. Bold, focused messaging and a crisp interface help a technical product feel approachable. | Pulse . | Generated |
| `/work/fieldnotes/` | `ProjectDetail` | Individual self-initiated concept | Yes | `/work/fieldnotes/` | Fieldnotes Web Design Concept \| STACKFLORA | An independent creative portfolio concept with bold color, expressive typography, and an easy-to-follow collection of original ideas. | Fieldnotes . | Generated |
| `/insights/effective-business-website/` | `Article` | Editorial article | Yes | `/insights/effective-business-website/` | What Makes a Business Website Effective? \| STACKFLORA Insights | An effective business website makes its offer easy to understand, helps visitors find what they need, and gives them a clear next step. | What Makes a Business Website Effective? | Generated |
| `/insights/seo-and-paid-advertising/` | `Article` | Editorial article | Yes | `/insights/seo-and-paid-advertising/` | How SEO and Paid Advertising Work Together \| STACKFLORA Insights | SEO and paid search serve different purposes. Shared audience research and consistent landing pages can make both channels more useful. | How SEO and Paid Advertising Work Together. | Generated |
| `/insights/landing-pages-user-intent/` | `Article` | Editorial article | Yes | `/insights/landing-pages-user-intent/` | Designing Landing Pages Around User Intent \| STACKFLORA Insights | A landing page should match the expectation that brought someone there and make the next useful action easy to understand. | Designing Landing Pages Around User Intent. | Generated |

## Screenshot baseline (Semrush)

The supplied Site Audit screenshot shows Site Health **96%**, AI Search Health **91%** with one issue and no pages blocked, **21 errors**, **49 warnings**, and **100/100 pages crawled** (0 broken; 51 reported as having issues). Category scores shown are crawlability **98%**, HTTPS **98%**, Site Performance **100%**, Internal Linking **94%**, and Markup **100%**; International SEO is marked not implemented, and Core Web Vitals is unavailable on the shown plan. These are screenshot observations, not current post-fix results.

## Findings and diagnosis

| Severity | Finding | Evidence and source diagnosis | Status |
|---|---|---|---|
| High | Sitemap URLs reported as redirects | Prior `scripts/prerender.mjs` appended route strings without the slash that directory-style static hosting commonly canonicalizes. All 21 non-root URLs had this form, matching the Semrush total; 11 route names are visible in the supplied report. | Source URLs, canonicals, and internal links are now slash-aligned. Live redirect destinations still require recrawl. |
| High | 18 URLs not indexed in GSC | Screenshot provides only overview totals, not the Page indexing report, affected URLs, or exclusion reasons. | Cannot determine individual cause from supplied evidence. Pre-rendering, self canonicals, and crawlable routes are prepared; account review remains required. |
| Medium | 49 low text-to-HTML ratio warnings | Screenshot reports the count but not the affected URL details. The crawl says JS rendering is disabled. Static pre-rendering places the rendered page content in initial HTML. | Locally improved; rerun Semrush to establish whether all warnings are resolved. |
| Medium | 47 pages with one internal link | The screenshot does not show the affected URL list. The generated 22-route link graph has at least four incoming in-site links for every listed route (minimum: article and several concept detail pages); its shared header/footer also links across the site. Semrush’s 47-page count therefore likely includes URLs beyond this project inventory or a different crawl snapshot; the affected URL export is needed to reconcile it. | Needs Semrush affected-page export and post-deploy recrawl before making targeted changes. |
| Medium | `llms.txt` formatting issue | The project did not include a root `llms.txt`; the screenshot may reflect a live file not present in this source snapshot. | A concise Markdown `public/llms.txt` was added; production file must be checked after deployment. This convention does not guarantee AI visibility. |
| Medium | No HSTS support | No `.htaccess`, `_headers`, or other hosting header config exists in the supplied project. HTTPS homepage content is reachable, but HSTS and HTTP/alternate-host behavior were not observable. | Requires Hostinger/server configuration and response-header verification. No HSTS claim is made. |
| Medium | Low/unknown GA route tracking | `index.html` contains both GTM (`GTM-TQXDCGSP`) and direct GA4 (`G-2RXFNQHHVM`). The React app contains no explicit page-view event on route changes. GA4 can observe history changes if that setting is enabled; access to GA/GTM settings is unavailable. | Preserve IDs; validate enhanced measurement and duplicate events in GA DebugView. No event changes were made without configuration access. |
| Low | International SEO not implemented | The document language is English (`en-IN`); no separate localized route set exists in the project. | No hreflang added because there are no distinct language/region versions to map. |
| Informational | Authority/traffic figures | Supplied Semrush dashboard shows Authority Score 2, 132 referring domains, 148 backlinks, organic traffic/keywords N/A. These are vendor-reported screenshot values. | Not changed or independently verified; technical SEO cannot guarantee authority or traffic gains. |
| Informational | GA4 views and active users | Screenshot shows active users by country (India 10, US 4, France 0) and separate page views (home 84, contact 6, services 3, careers 3, about 0, robots.txt 2, and a second route-like title whose exact spelling is unclear at screenshot resolution (2)). Views are not active users. | Screenshot observations only; no GA property access to validate data quality or explain robots/Route.txt. |

## Other technical checks

- `robots.txt` allows public crawling and points to `https://stackflora.com/sitemap.xml`; it does not block CSS, JavaScript, or images.
- Route-specific titles, descriptions, canonicals, robots directives, Open Graph/Twitter metadata, and JSON-LD are generated in the static HTML.
- There are 22 unique titles, one H1 per route, and parseable JSON-LD in every generated route document.
- Schema graph types include the site Organization/WebSite, route WebPage, and relevant Service, Article, CreativeWork, FAQPage, and BreadcrumbList data. No review/rating schema was added.
- The visible site is English-only, so hreflang was not added.
- The generated 404 document is `noindex,follow`; whether a host serves it with HTTP 404 must be checked after deployment.
- The production build still reports a minified Three.js chunk around 753 kB (about 193 kB gzip); it is used only on Careers. The main JS chunk is about 645 kB (about 209 kB gzip). No real-user LCP/INP/CLS data or Lighthouse run was available.
- The preview server started, but local HTTP requests did not return within this environment; therefore HTTP response checks are not counted as passed.

## Evidence limitations

The screenshots are point-in-time vendor dashboards, not current response traces. Search Console reasons, Semrush’s complete 21-URL list and one-link URL list, GA4/GTM settings, Hostinger configuration, and complete live HTTP headers/redirect chains were not provided or accessible. The project report therefore separates code-level fixes from production checks that require redeployment or account access.
