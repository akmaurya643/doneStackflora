import { Code2, Palette, TrendingUp } from 'lucide-react';
import { services } from './data.js';

const visuals = [
  {
    image: '/projects/ever.svg',
    imageAlt: 'Original Ever visual identity concept with a modular wordmark',
    icon: Palette,
    paragraphs: [
      'Brand strategy connects audience needs, business goals, positioning, and the way a company communicates. A clear direction helps teams make consistent decisions across their website, campaigns, and customer touchpoints.',
      'Creative design can include visual identity, art direction, messaging, and brand guidelines. The exact deliverables depend on the project brief and the material a business already has.',
      'The portfolio concepts on this site are self-initiated explorations. They illustrate design approaches and are not presented as commissioned client work.',
    ],
  },
  {
    image: '/projects/arch.svg',
    imageAlt: 'Original Arch Studio responsive business website concept',
    icon: Code2,
    paragraphs: [
      'Website projects begin with the visitors a business needs to serve and the tasks they need to complete. Information architecture, content, and interface design work together to make the next step clear.',
      'Development may include responsive React interfaces, content management, integrations, and custom functionality. Technical decisions are scoped to the project rather than added for their own sake.',
      'Accessibility, page performance, mobile layouts, and direct-route behavior should be considered throughout design and development, then checked before launch.',
    ],
  },
  {
    image: '/projects/orbit.svg',
    imageAlt: 'Original Orbit digital campaign and landing page concept',
    icon: TrendingUp,
    paragraphs: [
      'Growth marketing connects audience research, useful content, and paid campaigns to a clear business objective. Work can include technical and on-page SEO, search advertising, and landing-page improvements.',
      'Answer-focused content should address real customer questions in plain language. Clear business entities, useful FAQs, and accurate structured data can help search and answer systems interpret a page; they do not guarantee a ranking or citation.',
      'Measurement should reflect meaningful actions and the tracking actually configured on the site. Search and advertising outcomes vary by market, competition, budget, and the quality of the visitor experience.',
    ],
  },
];

export const seoServiceContent = services.map((service, index) => ({
  id: service.slug,
  number: `0${index + 1}`,
  category: service.shortTitle,
  title: service.title,
  subtitle: service.description,
  ...visuals[index],
  relatedServices: service.includes,
}));
