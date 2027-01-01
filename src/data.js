// Edit this file to update the site. Empty contact details and social links
// intentionally stay unlisted until real, verified information is supplied.
export const siteConfig = {
  name: 'STACKFLORA',
  url: 'https://stackflora.com',
  tagline: 'Digital experiences. Creative thinking. Measurable growth.',
  email: 'stackflora3@gmail.com',
  phone: '+919236301998',
  social: { LinkedIn: 'https://www.linkedin.com/in/stack-flora-3ab533447/', Instagram: 'https://www.instagram.com/stackflora', YouTube: 'https://www.youtube.com/@StackFlora', Facebook: 'https://www.facebook.com/profile.php?id=61595782927705', X: 'https://x.com/stackflora' },
  tracking: {
    googleTagManager: 'GTM-TQXDCGSP',
    googleAnalytics: 'G-2RXFNQHHVM',
    metaPixel: '1780276253233725',
  },
};

export const navigation = [
  ['Home', '/'],
  ['Services', '/services/'],
  ['Work', '/work/'],
  ['About', '/about/'],
  ['Team', '/team/'],
  ['Insights', '/insights/'],
  ['Blog', '/blog/'],
  ['Contact', '/contact/'],
  ['Apply', '/careers/'],
];

export const services = [
  {
    slug: 'brand-strategy-design',
    number: '01',
    title: 'Brand Strategy & Creative Design',
    shortTitle: 'Brand Strategy & Design',
    visual: 'brand',
    tags: ['Brand Strategy', 'Visual Identity', 'Creative Direction'],
    description:
      'Create a recognizable identity through clear positioning, thoughtful design, and a consistent digital presence.',
    detail:
      'A brand is more than how it looks. It is how it thinks, sounds, and makes people feel. We connect the big-picture thinking to the smallest creative detail, so every touchpoint tells the same considered story.',
    includes: [
      'Brand discovery & positioning',
      'Visual identity systems',
      'Messaging & tone of voice',
      'Creative direction & brand guidelines',
    ],
  },
  {
    slug: 'web-design-development',
    number: '02',
    title: 'Web Design & Development',
    shortTitle: 'Web Design & Development',
    visual: 'web',
    tags: ['UI/UX Design', 'React Development', 'Website Development'],
    description:
      'Build responsive, engaging websites that combine visual quality, intuitive user experiences, and reliable performance.',
    detail:
      'From the first wireframe to the final interaction, we design websites around real people and real goals. A clear experience, thoughtful engineering, and a flexible foundation make all the difference.',
    includes: [
      'User experience & interface design',
      'Responsive React & website development',
      'Content management & integrations',
      'Performance, accessibility & launch support',
    ],
  },
  {
    slug: 'growth-marketing',
    number: '03',
    title: 'Growth Marketing',
    shortTitle: 'Growth Marketing',
    visual: 'growth',
    tags: ['SEO', 'Google Ads', 'Performance Marketing'],
    description:
      'Connect businesses with the right audience through thoughtful campaigns, relevant content, and continuous improvement.',
    detail:
      'Good marketing starts with understanding what matters to your audience. We connect search, content, and paid campaigns to a measurable plan, and keep improving with the evidence, not assumptions.',
    includes: [
      'Technical & on-page SEO',
      'Search & paid media strategy',
      'Campaign creative & landing pages',
      'Reporting & continuous optimization',
    ],
  },
];

export const framework = [
  {
    title: 'Strategy First',
    heading: 'Good design starts\nwith better questions.',
    text: 'Understand the business, audience, goals, and opportunities before deciding what to build.',
    label: '01 / UNDERSTAND',
    visual: 'strategy',
    color: '#dbe8d5',
  },
  {
    title: 'Find the Big Idea',
    heading: 'Find the idea\nworth believing in.',
    text: 'Turn strategic insights into a distinctive creative direction and a clear brand story.',
    label: '02 / IMAGINE',
    visual: 'idea',
    color: '#e5dcf5',
  },
  {
    title: 'Nail the Process',
    heading: 'A clear process.\nA shared direction.',
    text: 'Bring planning, design, development, and feedback together in a clear and collaborative workflow.',
    label: '03 / CONNECT',
    visual: 'process',
    color: '#d8e9ed',
  },
  {
    title: 'Create to Convert',
    heading: 'Make every\ninteraction matter.',
    text: 'Build intuitive experiences that help visitors understand the offer and take meaningful action.',
    label: '04 / CREATE',
    visual: 'convert',
    color: '#f0dce4',
  },
  {
    title: 'Build for Scale',
    heading: 'Built for today.\nReady for what’s next.',
    text: 'Create a flexible digital foundation that can evolve alongside future business needs.',
    label: '05 / EVOLVE',
    visual: 'scale',
    color: '#e8e7d7',
  },
];

export const projects = [
  {
    slug: 'forma',
    name: 'Forma',
    title: 'The everyday, reimagined.',
    category: 'E-commerce',
    service: 'E-commerce Experience',
    image: '/projects/forma.svg',
    color: '#e8e9dc',
    type: 'web',
    description:
      'A considered shopping experience for an imagined everyday-goods brand. Warm editorial typography, simple navigation, and a product-first approach bring the idea to life.',
    challenge:
      'How might a digital shop feel as welcoming and thoughtfully curated as a favorite neighborhood store?',
    approach:
      'We explored a calm visual system, generous product storytelling, intuitive category navigation, and a streamlined purchase journey.',
    deliverables: [
      'Creative direction',
      'UI/UX design',
      'E-commerce concept',
      'Responsive website design',
    ],
  },
  {
    slug: 'ever',
    name: 'Ever',
    title: 'A little more character.',
    category: 'Branding',
    service: 'Creative Brand Identity',
    image: '/projects/ever.svg',
    color: '#d5dfbb',
    type: 'brand',
    description:
      'An original visual identity concept for a forward-thinking lifestyle brand. Playful geometry meets a confident, surprisingly simple typographic system.',
    challenge:
      'How can a new brand feel distinctive without relying on more noise, more colors, or more complexity?',
    approach:
      'A versatile wordmark, a punchy lime-and-ink palette, and a simple modular graphic language create a recognizable identity across every format.',
    deliverables: [
      'Brand positioning',
      'Wordmark concept',
      'Visual identity system',
      'Brand application mockups',
    ],
  },
  {
    slug: 'orbit',
    name: 'Orbit',
    title: 'Ideas with a bigger reach.',
    category: 'Marketing',
    service: 'Digital Growth Campaign',
    image: '/projects/orbit.svg',
    color: '#dfd6f1',
    type: 'growth',
    description:
      'A connected campaign concept that shows how a coherent visual story can travel from landing page to paid media without losing its spark.',
    challenge:
      'How might one campaign idea connect brand awareness, relevant content, and clear calls to action?',
    approach:
      'We developed a modular creative concept, campaign landing-page structure, and a family of adaptable digital advertising layouts.',
    deliverables: [
      'Campaign concept',
      'Landing-page design',
      'Paid media creative',
      'Measurement planning',
    ],
  },
  {
    slug: 'arch',
    name: 'Arch Studio',
    title: 'Space for a new perspective.',
    category: 'Web Design',
    service: 'Business Website',
    image: '/projects/arch.svg',
    color: '#e7ded0',
    type: 'web',
    description:
      'An architectural studio website concept with editorial proportions and an understated sense of materiality. A deliberately quiet design lets the work take the lead.',
    challenge:
      'How could a studio express a thoughtful approach to space within a fast, intuitive digital experience?',
    approach:
      'A spacious editorial grid, strong project imagery, and concise storytelling make the concept easy to explore on any screen.',
    deliverables: ['Website strategy', 'UI/UX design', 'Responsive design', 'Project storytelling'],
  },
  {
    slug: 'pulse',
    name: 'Pulse',
    title: 'Making complex feel simple.',
    category: 'Web Design',
    service: 'SaaS Landing Page',
    image: '/projects/pulse.svg',
    color: '#d5e2f3',
    type: 'web',
    description:
      'A landing-page concept for an imagined analytics platform. Bold, focused messaging and a crisp interface help a technical product feel approachable.',
    challenge: 'How can a complex product communicate its value in a clear, human way?',
    approach:
      'We paired a focused value proposition with simplified product views, intuitive feature sections, and a clear trial journey.',
    deliverables: [
      'Messaging concept',
      'Landing-page design',
      'Product UI visualization',
      'Responsive layouts',
    ],
  },
  {
    slug: 'fieldnotes',
    name: 'Fieldnotes',
    title: 'A space to be yourself.',
    category: 'Web Design',
    service: 'Portfolio Website',
    image: '/projects/fieldnotes.svg',
    color: '#e9d9c9',
    type: 'web',
    description:
      'An independent creative portfolio concept with bold color, expressive typography, and an easy-to-follow collection of original ideas.',
    challenge:
      'What does a personal website look like when the personality of the work is allowed to lead?',
    approach:
      'An art-directed project grid, an expressive introduction, and simple navigation keep the experience distinctive and useful.',
    deliverables: ['Art direction', 'Portfolio strategy', 'Website design', 'Interaction concepts'],
  },
];

export const articles = [
  {
    slug: 'effective-business-website',
    category: 'Strategy',
    title: 'What Makes a Business Website Effective?',
    excerpt:
      'An effective business website makes its offer easy to understand, helps visitors find what they need, and gives them a clear next step.',
    opening:
      'A business website is doing its job when the right visitor can understand the offer, find a useful answer, and decide what to do next. Visual design supports that work; it cannot replace clarity, useful information, or a reliable experience.',
    image: '/projects/arch.svg',
    time: '3 min read',
    sections: [
      {
        title: 'Start with one clear purpose',
        text: 'Start by naming the audience and the task the site should help them complete. A prospective customer may need to compare services, understand how a project works, check whether the business serves their needs, or get in touch. Give the most important information a clear place in the page structure. Write a direct headline that describes the offer in language customers use, then support it with details that answer the next likely questions. A page built around a real visitor task is easier to navigate and easier to improve than one organized around internal departments or a list of features.',
      },
      {
        title: 'Make the experience work for people',
        text: 'Make the important information readable on small screens and keep navigation labels specific. Use descriptive headings, text alternatives for informative images, visible keyboard focus, and form labels that explain what each field needs. Show accurate contact details and distinguish verified client work from concepts or illustrations. Compress large images, avoid loading scripts that the page does not need, and check that the first screen remains useful before motion or external media loads. These choices help visitors complete ordinary tasks and make the site more robust across devices and assistive technologies.',
      },
      {
        title: 'Treat launch as a beginning',
        text: 'Before launch, test the whole journey: follow each navigation link, submit each form, check confirmation and error states, and open important routes directly. Decide what a meaningful enquiry or purchase looks like before adding analytics. After launch, review genuine user questions and observed friction, then update the pages that need attention. A website is not effective because it contains many sections; it is effective when its content and tools help the intended audience make an informed next move.',
      },
    ],
  },
  {
    slug: 'seo-and-paid-advertising',
    category: 'Digital Marketing',
    title: 'How SEO and Paid Advertising Work Together.',
    excerpt:
      'SEO and paid search serve different purposes. Shared audience research and consistent landing pages can make both channels more useful.',
    opening:
      'Search engine optimization and paid advertising can support the same business goals, but they work in different ways. SEO improves the usefulness and discoverability of a site over time. Paid campaigns buy placement for selected searches or audiences and can be adjusted as the campaign runs.',
    image: '/projects/orbit.svg',
    time: '3 min read',
    sections: [
      {
        title: 'Different timelines, shared goals',
        text: 'SEO starts with understanding the questions a business can answer well, then making the relevant pages accessible, clear, and useful. Search visibility depends on many factors and does not come with a guaranteed timetable. Paid search can put a relevant offer in front of people sooner, but each visit has a cost and results depend on targeting, budget, competition, and the landing experience. Set a distinct role for each channel rather than expecting one to replace the other. For example, organic content may explain a service in depth while an advertising page focuses on one offer and one next step.',
      },
      {
        title: 'Connect the learning',
        text: 'Search terms from a paid campaign can reveal how people describe a problem, but check that the queries fit the business before treating them as a content plan. Questions that recur in sales conversations can also inform service pages and articles. In the other direction, useful organic pages can provide language and explanations for ads. Keep the promise consistent: a headline in an ad should match the page it opens, and the page should give enough context for a visitor to judge whether the offer is relevant. Avoid sending every audience to the same generic homepage when a more focused destination would answer their question.',
      },
      {
        title: 'Keep the measurement meaningful',
        text: 'Choose a meaningful outcome before comparing campaign activity. A click or page view shows that someone arrived; it does not by itself show that the visit helped the business or the visitor. Track enquiries or other agreed actions accurately, check that forms work, and account for the limits of attribution across devices and channels. Review spend and lead quality alongside traffic. Use analytics only with a clear understanding of the scripts and data practices in place. A simple report that supports a practical decision is more useful than a long dashboard of disconnected numbers.',
      },
    ],
  },
  {
    slug: 'landing-pages-user-intent',
    category: 'Design',
    title: 'Designing Landing Pages Around User Intent.',
    excerpt:
      'A landing page should match the expectation that brought someone there and make the next useful action easy to understand.',
    opening:
      'A landing page is the continuation of a search result, recommendation, or campaign. Visitors arrive with a question or expectation. When the page acknowledges it quickly and provides enough relevant detail to make a decision, the experience feels connected rather than abrupt.',
    image: '/projects/pulse.svg',
    time: '3 min read',
    sections: [
      {
        title: 'Understand the moment of arrival',
        text: 'Identify the audience, source, and intent for the page before writing its headline. Someone comparing providers needs different information from someone who already understands the service and wants to request a consultation. Keep the page title, campaign language, and main heading aligned without repeating a keyword unnaturally. State what is being offered, who it is for, and what the visitor can do next. If the page serves multiple audiences or offers, separate those journeys with clear links instead of forcing them into one crowded message.',
      },
      {
        title: 'Remove, then refine',
        text: 'Put the primary action where it is easy to find, then give visitors the information needed to choose it: scope, process, relevant examples, and clear contact details. Use evidence the business can substantiate. Label concept work honestly and do not imply results, endorsements, or partnerships that are not verified. Keep forms proportionate to the enquiry. Explain required fields, identify errors in text, preserve a visitor’s entries when something needs correction, and state what happens after submission. Remove sections that distract from the page’s purpose, but retain details people need to make an informed choice.',
      },
      {
        title: 'Test the whole journey',
        text: 'Test the page on a phone as well as a desktop. Check that headings, buttons, and forms remain easy to use, that images do not push key information out of view, and that the page still works with a keyboard. Follow the link from the source campaign, complete the form, and verify the confirmation that appears. When comparing alternatives, change one meaningful element at a time and judge it against the page’s stated goal. Keep a record of what changed and what was observed so later decisions do not rely on memory or an isolated click count.',
      },
    ],
  },
];

export const faqs = [
  {
    question: 'What services does STACKFLORA offer?',
    answer:
      'STACKFLORA focuses on web design and development, creative strategy, SEO, paid advertising, and digital growth services.',
  },
  {
    question: 'Can I hire STACKFLORA for website development only?',
    answer:
      'Yes. Projects can focus on website design and development, or combine those services with digital marketing.',
  },
  {
    question: 'Can you help improve an existing website?',
    answer:
      'Yes. The project can begin with a review of the existing website, its user experience, performance, and business goals.',
  },
  {
    question: 'Do you offer ongoing marketing support?',
    answer:
      "Ongoing support can be discussed according to the project's requirements, objectives, and scope.",
  },
  {
    question: 'How do I start a project?',
    answer:
      'Use the contact form to share your business details, goals, and the services you need.',
  },
  {
    question: 'How much does a project cost?',
    answer:
      "Pricing depends on the project's scope, complexity, deliverables, and timeline. Contact STACKFLORA to discuss a suitable proposal.",
  },
];
