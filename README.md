# STACKFLORA

A complete, responsive creative-agency website built with React (plain JavaScript and JSX), Vite, Tailwind CSS 4, React Router, Lucide, GSAP, and Lenis.

## Run locally

```bash
npm install
npm run dev
```

## Production

```bash
npm ci
npm run build
npm run preview
```

The build creates `dist/` with pre-rendered HTML for every listed public route, shared cacheable JavaScript and CSS, a generated `sitemap.xml`, `robots.txt`, `llms.txt`, and `404.html`. Non-root page URLs use a trailing slash consistently in internal links, canonical tags, and the sitemap. Upload the contents of `dist/` to a static host that serves directory `index.html` files. Do not add a rewrite that sends every unknown URL to the homepage; each route has a generated HTML file and unknown routes should return the host's 404 page.

The canonical host and business profile URLs are configured in `index.html`, `src/seo.js`, and `src/data.js`. Update them consistently if the production domain or public profiles change. No environment variables are required for the current static build.

## Project structure

```text
stackflora/
├── public/
│   ├── images/
│   │   └── hero-sculpture.png
│   ├── projects/
│   │   ├── arch.svg
│   │   ├── ever.svg
│   │   ├── fieldnotes.svg
│   │   ├── forma.svg
│   │   ├── orbit.svg
│   │   └── pulse.svg
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── llms.txt
├── src/
│   ├── components/
│   │   ├── BlogSection.jsx
│   │   ├── AppLink.jsx
│   │   ├── ContactCTA.jsx
│   │   ├── ContactForm.jsx
│   │   ├── FAQ.jsx
│   │   ├── FeaturedProject.jsx
│   │   ├── Footer.jsx
│   │   ├── Framework.jsx
│   │   ├── FrameworkArt.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ResultsSection.jsx
│   │   ├── SectionHeading.jsx
│   │   ├── ServiceCard.jsx
│   │   ├── Testimonials.jsx
│   │   └── ui.jsx
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Article.jsx
│   │   ├── Contact.jsx
│   │   ├── Home.jsx
│   │   ├── Insights.jsx
│   │   ├── Legal.jsx
│   │   ├── NotFound.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── Services.jsx
│   │   ├── Team.jsx
│   │   └── Work.jsx
│   ├── App.jsx
│   ├── Website.jsx       # router, page assembly, and motion setup
│   ├── routeUrl.js       # internal and canonical route URL normalization
│   ├── entry-server.jsx  # route rendering used by the production build
│   ├── seo.js            # route metadata used by rendering and the browser
│   ├── App.tsx          # compatibility export for the supplied starter
│   ├── data.js          # editable content and configuration
│   ├── index.css
│   ├── main.jsx
│   └── main.tsx         # compatibility import for the supplied starter
├── index.html
├── scripts/
│   └── prerender.mjs     # creates route HTML, JSON-LD, and the sitemap
├── package.json
├── package-lock.json
├── vite.config.ts       # original starter's Vite/Tailwind configuration
├── tsconfig.json        # compatibility settings for the supplied starter
├── .prettierrc.json     # readable, consistent source formatting
└── README.md
```

All implementation files are plain JavaScript/JSX. The two TypeScript compatibility files contain no application logic and preserve the supplied starter's entry-point contract.

## Routes

- `/` — complete 14-section homepage
- `/services` — service overview
- `/services/:slug` — individual service detail
- `/work` — filterable concept portfolio
- `/work/:slug` — individual project concept
- `/about` — purpose, philosophy, and values
- `/team` — founder profile and practice areas
- `/insights` — filterable original articles
- `/insights/:slug` — full article
- `/contact` — project inquiry and configurable contact details
- `/privacy` and `/terms` — privacy notice and website terms
- Unknown URLs display a useful 404 screen.

## Customize

1. Edit `src/data.js` for services, project concepts, articles, FAQs, and `siteConfig`.
2. Add a real business email, phone number, and verified social URLs to `siteConfig`. Empty values are intentionally not turned into fake profile links or contact details.
3. Replace original project concept assets in `public/projects/`, and update the corresponding objects in `src/data.js`.
4. Publish client quotes only after confirming the wording, attribution, and permission to share them.
5. Keep portfolio projects identified as concepts unless they are verified client work. Add outcome figures only when you can substantiate them.
6. Review the website terms and privacy notice with the business owner. The code discloses the currently configured tracking scripts but does not implement consent management.

## Frontend-only forms

The project inquiry form validates the entered details and can download a text brief. It does not send the brief to a server; visitors can attach the downloaded brief to an email. The career and email-updates forms prepare an email draft; the visitor must review and send it, and attach a resume manually for career enquiries.

There is no form backend or mailing-list integration. To accept submissions automatically, connect a secure backend or form provider, add abuse protection, and update the privacy notice and form confirmation copy.

## Tracking and consent

The HTML currently loads Google Tag Manager, Google Analytics 4, and Meta Pixel using the IDs already present in the source. No consent banner or tracking preference control is implemented. Confirm the active Tag Manager configuration and the business’s consent and privacy requirements before production use. The matching IDs are recorded in `siteConfig.tracking`.

## Google Search Console

After deployment, confirm that `https://stackflora.com/robots.txt` and `https://stackflora.com/sitemap.xml` return successfully, then submit the sitemap in Search Console. Inspect representative URLs from each page type and request indexing where appropriate. Use the Page indexing report’s reason details to diagnose remaining exclusions and select **Validate fix** after correcting them. A successful build or sitemap submission does not guarantee Google will index a URL.

## Visual design and accessibility

Warm off-white, near-black sections, pastel sculptural artwork, editorial typography, original mockups, and restrained motion. All major graphics are original local SVG/PNG assets. The site uses the Manrope font from Google Fonts, with system fallbacks. Self-host the font if desired.

The site includes responsive navigation with a focus trap and Escape-to-close support, keyboard-accessible framework tabs, native-form semantics and error feedback, accessible FAQ controls, visible focus states, and reduced-motion support. GSAP and Lenis respect the initial reduced-motion preference. Lazy-loaded portfolio images specify dimensions to limit layout shifts.

Three.js powers the careers-page canvas; Swiper powers the service and district carousels. The district map is loaded on demand. The production build keeps shared assets separate so browsers can cache them across routes.
