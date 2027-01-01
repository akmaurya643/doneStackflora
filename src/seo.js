import { articles, projects, services, siteConfig } from './data.js';
import { canonicalRoutePath } from './routeUrl.js';
import { teamPosts } from './teamPosts.js';

const siteUrl = siteConfig.url.replace(/\/$/, '');

const pageMetadata = {
  '/': {
    title: 'STACKFLORA | Digital Growth, Web Design & Development',
    description:
      'STACKFLORA is a digital growth studio helping businesses with web design and development, brand strategy, SEO, and performance marketing.',
    kind: 'home',
  },
  '/services': {
    title: 'Web Design, Branding & Digital Marketing Services | STACKFLORA',
    description:
      'Explore STACKFLORA services for brand strategy, web design and development, SEO, and growth marketing.',
    kind: 'services',
  },
  '/work': {
    title: 'Selected Digital Design & Web Concepts | STACKFLORA',
    description:
      'Explore original concept work across brand identity, ecommerce, web design, and digital campaigns by STACKFLORA.',
    kind: 'work',
  },
  '/about': {
    title: 'About STACKFLORA | Digital Growth Studio',
    description:
      'Learn about STACKFLORA’s approach to strategy, creative design, website development, and digital growth.',
    kind: 'about',
  },
  '/team': {
    title: 'STACKFLORA Team | Strategy, Design & Development',
    description:
      'Learn about the disciplines behind STACKFLORA’s strategy, creative design, web development, and marketing work.',
    kind: 'team',
  },
  '/insights': {
    title: 'Digital Strategy, SEO & Web Design Insights | STACKFLORA',
    description:
      'Read practical perspectives about business websites, SEO, paid advertising, and landing page design.',
    kind: 'insights',
  },
  '/blog': {
    title: 'Team Blog | Stories from the STACKFLORA Team',
    description:
      'Updates, lessons and moments shared by the STACKFLORA team, each with a photo and a few words from the person behind it.',
    kind: 'blog',
  },
  '/contact': {
    title: 'Contact STACKFLORA | Discuss a Digital Project',
    description:
      'Contact STACKFLORA to discuss a website, brand strategy, or digital marketing project.',
    kind: 'contact',
  },
  '/careers': {
    title: 'Careers & Applications | STACKFLORA',
    description:
      'Explore career areas at STACKFLORA and prepare an application for review.',
    kind: 'careers',
  },
  '/privacy': {
    title: 'Privacy Policy | STACKFLORA',
    description:
      'Read how the STACKFLORA website handles information submitted through its forms and website features.',
    kind: 'privacy',
  },
  '/terms': {
    title: 'Website Terms | STACKFLORA',
    description:
      'Review the terms and information that apply to the STACKFLORA website and its concept portfolio.',
    kind: 'terms',
  },
};

const normalizePath = (pathname) =>
  pathname === '/' ? '/' : pathname.replace(/\/+$/, '') || '/';

export function getPageSeo(pathname) {
  const path = normalizePath(pathname);
  const project = projects.find((item) => path === `/work/${item.slug}`);
  const article = articles.find((item) => path === `/insights/${item.slug}`);
  const post = teamPosts.find((item) => path === `/blog/${item.slug}`);
  const service = services.find((item) => path === `/services/${item.slug}`);
  const route = project
    ? {
        title: `${project.name} ${project.category} Concept | STACKFLORA`,
        description: project.description,
        kind: 'project',
        item: project,
      }
    : article
      ? {
          title: `${article.title.replace(/[.]$/, '')} | STACKFLORA Insights`,
          description: article.excerpt,
          kind: 'article',
          item: article,
        }
      : post
        ? {
            title: `${post.title.replace(/[.]$/, '')} | STACKFLORA Team Blog`,
            description: post.excerpt,
            kind: 'post',
            item: post,
          }
      : service
        ? {
            title: `${service.title} | STACKFLORA`,
            description: service.description,
            kind: 'service',
            item: service,
          }
        : pageMetadata[path];

  if (!route) {
    return {
      path,
      title: 'Page not found | STACKFLORA',
      description: 'The requested page could not be found. Explore STACKFLORA services, work, and insights.',
      kind: 'not-found',
      canonical: `${siteUrl}${canonicalRoutePath(path)}`,
      robots: 'noindex,follow',
    };
  }

  return {
    ...route,
    path,
    canonical: `${siteUrl}${canonicalRoutePath(path)}`,
    robots: 'index,follow,max-image-preview:large',
  };
}
