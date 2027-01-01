// ─────────────────────────────────────────────────────────────────────────────
// STACKFLORA TEAM BLOG  —  add a new post by adding ONE object at the TOP of the
// list below, put its photo in  public/blog/  and run  npm run build.
// Full steps are in BLOG_GUIDE.md.
//
//   slug      lowercase-with-dashes, unique. It becomes the page address:
//             /blog/<slug>/   (do not change it after publishing)
//   title     the heading of the post
//   date      'YYYY-MM-DD'
//   author    team member name, as written on the Team page
//   role      that person's role line
//   category  one short label, for example 'Team', 'SEO', 'Events', 'Client work'
//   excerpt   1-2 sentences, shown on the list page and used as the meta description
//   image     '/blog/<file>.webp'   (landscape 3:2, about 1200x800, WebP or JPG)
//   imageAlt  describe the photo in one sentence (needed for accessibility and SEO)
//   body      a list of paragraphs. Each quoted line is one paragraph.
// ─────────────────────────────────────────────────────────────────────────────

export const teamPosts = [
  {
    slug: 'welcome-to-stackflora-team',
    title: 'Welcome to the STACKFLORA Team',
    date: '2026-12-20',
    author: 'Avnish Maurya',
    role: 'Founder & CEO',
    category: 'Team',
    excerpt:
      'Get to know the people, ideas and collaborative spirit behind STACKFLORA. This is where we share our journey, experiences and team milestones.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200&auto=format&fit=crop&q=80',
    imageAlt: 'STACKFLORA team and its working culture',
    body: [
      'Welcome to the STACKFLORA team blog. This space is created to share the people, experiences and ideas that shape our everyday work. Behind every project is a team that brings creativity, technical knowledge and dedication together.',
      'Through this blog, we will share project updates, professional experiences, team activities and lessons we learn while working with different businesses.',
      'Our goal is to build meaningful digital experiences while creating an environment where people can learn, collaborate and grow together.',
    ],
  },
  {
    slug: 'building-modern-websites',
    title: 'How We Approach Modern Website Development',
    date: '2026-12-19',
    author: 'Avnish Maurya',
    role: 'Full Stack Developer',
    category: 'Development',
    excerpt:
      'A look at how our development process combines clean design, responsive layouts, performance and practical functionality.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&auto=format&fit=crop&q=80',
    imageAlt: 'Modern website development workspace',
    body: [
      'Building a modern website involves much more than writing code. A successful website should communicate clearly, work smoothly across devices and make it easy for visitors to find the information they need.',
      'At STACKFLORA, we focus on understanding project requirements before choosing the right technologies and development approach. Every section, interaction and feature should serve a clear purpose.',
      'We also pay attention to responsive design, loading performance, accessibility and maintainable code. These details help create websites that remain useful as a business grows.',
    ],
  },
  {
    slug: 'learning-react-development',
    title: 'What We Learn While Working with React.js',
    date: '2026-12-18',
    author: 'Avnish Maurya',
    role: 'React Developer',
    category: 'Technology',
    excerpt:
      'Our practical experience with React.js, reusable components, application structure and building interactive user interfaces.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&auto=format&fit=crop&q=80',
    imageAlt: 'React.js development and programming workspace',
    body: [
      'React.js gives developers a flexible way to create interactive user interfaces. Its component-based approach makes it easier to divide complex interfaces into smaller and reusable parts.',
      'While working on projects, we focus on component structure, state management, routing and keeping the application easy to maintain. Good development practices make future improvements more manageable.',
      'Every project brings a different challenge. Solving these challenges helps us understand the technology better and improve the quality of our work.',
    ],
  },
  {
    slug: 'wordpress-website-development',
    title: 'Why WordPress Remains Useful for Business Websites',
    date: '2026-12-17',
    author: 'STACKFLORA Team',
    role: 'WordPress Development Team',
    category: 'Development',
    excerpt:
      'Exploring how WordPress helps businesses manage website content, publish updates and build a flexible online presence.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80',
    imageAlt: 'WordPress website development workspace',
    body: [
      'WordPress is a flexible content management system that allows businesses to create and manage their websites without depending on developers for every small content update.',
      'It can support business websites, blogs, landing pages and ecommerce experiences. The right theme, plugins and custom development approach depend on the actual needs of each project.',
      'Our focus is on creating websites that are easy to manage, responsive and structured around the business objectives rather than adding unnecessary features.',
    ],
  },
  {
    slug: 'seo-and-digital-growth',
    title: 'Understanding the Role of SEO in Digital Growth',
    date: '2026-12-16',
    author: 'STACKFLORA Team',
    role: 'SEO Specialist',
    category: 'Digital Marketing',
    excerpt:
      'How search engine optimisation helps businesses improve their online visibility through useful content, technical improvements and relevant information.',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1200&auto=format&fit=crop&q=80',
    imageAlt: 'SEO analytics and digital marketing workspace',
    body: [
      'Search engine optimisation is an ongoing process that helps search engines understand a website and helps people discover relevant information through organic search.',
      'A good SEO strategy includes technical website health, useful content, clear page structure, internal linking and an understanding of what the target audience is searching for.',
      'At STACKFLORA, we believe SEO should support real business goals. Instead of focusing only on rankings, we pay attention to relevant traffic, useful information and the overall experience of website visitors.',
    ],
  },
  {
    slug: 'social-media-marketing-strategy',
    title: 'Creating a Consistent Social Media Marketing Strategy',
    date: '2026-12-15',
    author: 'STACKFLORA Team',
    role: 'Digital Marketing Team',
    category: 'Marketing',
    excerpt:
      'A practical look at content planning, audience engagement and maintaining a consistent brand presence across social media platforms.',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1200&auto=format&fit=crop&q=80',
    imageAlt: 'Social media marketing and content planning',
    body: [
      'Social media marketing is not simply about publishing posts every day. Businesses need a clear understanding of their audience, communication style and the type of content they want to share.',
      'A consistent strategy starts with content planning. Educational posts, project updates, customer questions and behind-the-scenes content can all help a brand communicate more effectively.',
      'Regularly reviewing engagement and audience responses also helps identify what is useful and where the content strategy can improve.',
    ],
  },
  {
    slug: 'importance-of-ui-ux-design',
    title: 'Why UI and UX Matter in Every Digital Project',
    date: '2026-12-14',
    author: 'STACKFLORA Team',
    role: 'UI/UX Design Team',
    category: 'Design',
    excerpt:
      'Good digital experiences start with clear layouts, understandable navigation and thoughtful interactions that make websites easier to use.',
    image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1200&auto=format&fit=crop&q=80',
    imageAlt: 'UI and UX design process on a computer screen',
    body: [
      'A website may have impressive features, but visitors still need to understand how to use it. This is where user interface and user experience design become important.',
      'UI focuses on the visual elements of an interface, including typography, spacing, colours and components. UX considers the complete experience, including navigation, usability and how easily users complete their goals.',
      'We aim to keep designs simple, consistent and practical. Every design decision should make the experience clearer instead of adding unnecessary complexity.',
    ],
  },
  {
    slug: 'teamwork-behind-every-project',
    title: 'The Teamwork Behind Every Successful Project',
    date: '2026-12-13',
    author: 'STACKFLORA Team',
    role: 'Project Coordination Team',
    category: 'Team Culture',
    excerpt:
      'A project becomes stronger when designers, developers and marketing professionals communicate and work towards the same goal.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&auto=format&fit=crop&q=80',
    imageAlt: 'Team collaboration during a digital project',
    body: [
      'Every digital project involves several decisions, from understanding requirements to planning the design, developing features and reviewing the final result.',
      'Communication plays an important role throughout this process. When team members understand the project goals and share progress regularly, it becomes easier to identify issues and make improvements.',
      'At STACKFLORA, we value collaboration, learning and taking responsibility for the quality of our work. These principles help us approach projects with a shared sense of purpose.',
    ],
  },
  {
    slug: 'lessons-from-client-projects',
    title: 'Lessons We Learn from Working on Client Projects',
    date: '2026-12-12',
    author: 'Avnish Maurya',
    role: 'Founder & CEO',
    category: 'Experience',
    excerpt:
      'Every client project offers an opportunity to understand business requirements, solve practical problems and improve the way we work.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&auto=format&fit=crop&q=80',
    imageAlt: 'Planning and reviewing a client website project',
    body: [
      'Working on client projects teaches lessons that go beyond technical skills. Each business has different priorities, audiences and challenges, which means every project requires careful understanding.',
      'We have learned the importance of asking clear questions, defining project requirements and keeping communication straightforward throughout development.',
      'Our approach is to focus on practical solutions that match the project requirements and provide a reliable experience for the people who will use the final product.',
    ],
  },
  {
    slug: 'continuous-learning-in-technology',
    title: 'Why Continuous Learning Matters in Technology',
    date: '2026-12-11',
    author: 'STACKFLORA Team',
    role: 'Development Team',
    category: 'Learning',
    excerpt:
      'Technology changes constantly, making practical learning, experimentation and knowledge sharing important parts of professional development.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80',
    imageAlt: 'Developer learning new technologies',
    body: [
      'The technology industry continues to evolve. New tools, frameworks and development practices create opportunities to improve how digital products are designed and built.',
      'Continuous learning does not always require learning an entirely new technology. Sometimes it means understanding an existing tool more deeply, improving code quality or finding a better way to solve a familiar problem.',
      'We encourage experimentation, documentation and knowledge sharing because these habits help individuals and teams become more confident in their work.',
    ],
  },
  {
    slug: 'behind-the-scenes-at-stackflora',
    title: 'A Look Behind the Scenes at STACKFLORA',
    date: '2026-12-10',
    author: 'STACKFLORA Team',
    role: 'Creative & Development Team',
    category: 'Team Activities',
    excerpt:
      'From planning and brainstorming to development and review, discover some of the everyday activities that keep our projects moving.',
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&auto=format&fit=crop&q=80',
    imageAlt: 'Behind the scenes at STACKFLORA',
    body: [
      'There is a lot of work that happens before a website or digital project reaches its audience. Ideas are discussed, requirements are organised and different approaches are considered before the actual work begins.',
      'Our everyday activities include reviewing project requirements, planning website sections, developing features, checking designs and discussing improvements.',
      'This blog will also give readers a closer look at these activities and the people contributing to our work.',
    ],
  },
  {
    slug: 'building-a-strong-digital-presence',
    title: 'Building a Strong Digital Presence for Growing Businesses',
    date: '2026-12-09',
    author: 'STACKFLORA Team',
    role: 'Digital Growth Team',
    category: 'Business Growth',
    excerpt:
      'A business website, useful content and a consistent online presence can help customers understand what a brand offers.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80',
    imageAlt: 'Digital presence and business growth planning',
    body: [
      'A strong digital presence helps businesses explain their services, share useful information and make it easier for potential customers to find them online.',
      'A well-structured website, relevant search content and consistent communication across digital channels can work together to support business visibility.',
      'The right approach depends on the business, its audience and its objectives. Building a digital presence is a gradual process that benefits from regular evaluation and improvement.',
    ],
  },
];


export const sortedTeamPosts = [...teamPosts].sort((a, b) => b.date.localeCompare(a.date));

export const formatPostDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
