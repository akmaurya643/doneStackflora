import {
  ArrowUpRight,
  Atom,
  Braces,
  ChartNoAxesColumnIncreasing,
  Infinity,
  Wind,
} from 'lucide-react';
import { Link } from '@/components/AppLink.jsx';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import SectionHeading from '../components/SectionHeading';
import Framework from '../components/Framework';
import ProjectCard from '../components/ProjectCard';
import FeaturedProject from '../components/FeaturedProject';
import ResultsSection from '../components/ResultsSection';
import Testimonials from '../components/Testimonials';
import BlogSection from '../components/BlogSection';
import FAQ from '../components/FAQ';
import ContactCTA from '../components/ContactCTA';
import ContactForm from '../components/ContactForm';
import { Eyebrow, Button, TextLink } from '../components/ui';
import { projects, services } from '../data';

function TechnologyEcosystem() {
  const tools = [
    { name: 'React', icon: <Atom size={28} strokeWidth={1.6} /> },
    {
      name: 'JavaScript',
      icon: (
        <span className="flex h-7 w-7 items-end justify-end bg-ink/80 p-0.5 text-[13px] font-bold text-cream">
          JS
        </span>
      ),
    },
    { name: 'Tailwind CSS', icon: <Wind size={28} strokeWidth={1.7} /> },
    { name: 'Google Analytics', icon: <ChartNoAxesColumnIncreasing size={27} strokeWidth={2.2} /> },
    {
      name: 'Google Ads',
      icon: (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M15 5 25 23" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
          <path
            d="M14 5 4 23"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinecap="round"
            opacity=".55"
          />
        </svg>
      ),
    },
    { name: 'Meta Ads', icon: <Infinity size={32} strokeWidth={1.8} /> },
    {
      name: 'WordPress',
      icon: (
        <span className="flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-current font-serif text-2xl italic">
          W
        </span>
      ),
    },
    {
      name: 'Figma',
      icon: (
        <svg width="20" height="30" viewBox="0 0 20 30" fill="none" aria-hidden="true">
          <rect
            x="1"
            y="1"
            width="18"
            height="9"
            rx="4.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M10 1V29M1 10V14.5A4.5 4.5 0 0 0 5.5 19H10M1 19V24.5A4.5 4.5 0 0 0 10 24.5V19"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="14.5" cy="14.5" r="4.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
    },
  ];
  return (
    <section className="border-y border-ink/10 bg-[#efeee9] py-20 md:py-24">
      <div className="page-container">
        <div className="mb-12 grid gap-6 md:grid-cols-2" data-reveal>
          <div>
            <Eyebrow className="mb-6">Our technology ecosystem</Eyebrow>
            <h2 className="text-[clamp(35px,3.8vw,54px)] font-medium leading-[1.1] tracking-[-.06em]">
              The tools behind
              <br />
              the experience.
            </h2>
          </div>
          <p className="max-w-[380px] self-end text-[13px] leading-[1.8] text-ink/65 md:ml-auto">
            The right technology, thoughtfully connected. Tools we use to turn good ideas into
            useful, flexible digital experiences.
          </p>
        </div>
        <div
          className="grid grid-cols-2 gap-x-7 gap-y-9 border-y border-ink/10 py-11 md:grid-cols-4 lg:grid-cols-8 lg:gap-5"
          data-reveal
        >
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="flex items-center justify-center gap-2.5 text-ink/65 lg:flex-col lg:gap-4"
              aria-label={tool.name}
            >
              {tool.icon}
              <span className="text-center text-[11px] font-semibold tracking-[-.02em]">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-5 text-[9px] leading-5 text-ink/65">
          Technology and platform references, not claims of partnership, sponsorship, or
          certification. All trademarks belong to their respective owners.
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  const introduction = [
    ['01', 'Brand Clarity', 'Clear positioning and thoughtful digital strategy.'],
    ['02', 'Creative Craft', 'Distinctive design and engaging digital experiences.'],
    ['03', 'Commercial Growth', 'Connected websites and marketing built around business goals.'],
  ];
  return (
    <>
      <Hero />
      <section id="introduction" className="section-space scroll-mt-24 bg-cream">
        <div className="page-container">
          <div className="grid gap-10 md:grid-cols-[.6fr_1.4fr] md:gap-16" data-reveal>
            <div>
              <Eyebrow className="mb-7 text-ink/65">A little about us</Eyebrow>
              <p className="max-w-60 text-[13px] leading-[1.8] text-ink/65">
                Creative thinking meets a clear purpose. And the right people bring it all together.
              </p>
            </div>
            <div>
              <h2 className="text-[clamp(38px,4.7vw,67px)] font-medium leading-[1.1] tracking-[-.065em]">
                Helping businesses become more visible, valuable, and memorable.
              </h2>
              <div className="mt-9 grid gap-7 sm:grid-cols-[1fr_1fr]">
                <p className="max-w-[420px] text-[14px] leading-[1.85] text-ink/65">
                  Every business reaches a moment when its next stage of growth requires a clearer
                  story, a stronger digital presence, and better experiences. That is where
                  STACKFLORA begins.
                </p>
                <div className="flex items-end justify-end">
                  <TextLink to="/about">Get to know us</TextLink>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3">
            {introduction.map(([number, title, copy]) => (
              <article
                key={number}
                className="flex min-h-[250px] flex-col justify-between rounded-[18px] border border-ink/5 bg-[#eeede7] p-7 md:min-h-[285px] lg:p-9"
                data-reveal
              >
                <div className="flex items-start justify-between">
                  <span className="text-[11px] text-ink/65">{number} /</span>
                  <ArrowUpRight size={20} strokeWidth={1.2} className="text-ink/65" />
                </div>
                <div className="mt-12">
                  <h3 className="text-[clamp(25px,2.4vw,35px)] font-medium tracking-[-.055em]">
                    {title}
                  </h3>
                  <p className="mt-3 max-w-[290px] text-[13px] leading-[1.8] text-ink/65">{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section id="services" className="section-space border-t border-ink/10">
        <div className="page-container">
          <SectionHeading
            label="Our services"
            title={
              <>
                Good thinking.
                <br />
                Great execution.
              </>
            }
            description="From the first idea to the next stage of growth. Three connected disciplines, one thoughtful approach."
          >
            <Link
              to="/services"
              className="group mb-1 inline-flex h-14 w-14 items-center justify-center rounded-full border border-ink/20 transition-colors hover:bg-ink hover:text-white"
              aria-label="Explore all services"
            >
              <ArrowUpRight size={22} strokeWidth={1.4} />
            </Link>
          </SectionHeading>
          {services.map((service, index) => (
            <ServiceCard service={service} key={service.slug} index={index} />
          ))}
        </div>
      </section>
      <Framework />
      <section data-theme="dark" className="section-space bg-ink text-white">
        <div className="page-container">
          <div data-reveal>
            <Eyebrow className="mb-8 text-white/75">Selected concepts / Thoughtfully made</Eyebrow>
            <div className="flex flex-wrap items-end justify-between gap-7">
              <h2 className="text-[clamp(80px,10.5vw,150px)] font-medium leading-[.95] tracking-[-.075em]">
                Our Work<span className="text-[#bfa5d6]">.</span>
              </h2>
              <Button variant="light" to="/work" className="mb-2">
                View All Projects
              </Button>
            </div>
            <div className="my-12 grid gap-6 border-t border-white/15 pt-9 md:grid-cols-[1fr_1fr]">
              <h3 className="max-w-[490px] text-[clamp(26px,3vw,42px)] font-medium leading-[1.15] tracking-[-.05em]">
                Creative ideas.
                <br />
                Thoughtful execution.
                <br />
                Digital experiences.
              </h3>
              <p className="max-w-[450px] self-end text-[14px] leading-[1.85] text-white/75 md:ml-auto">
                Explore selected concepts and projects that demonstrate how strategy, design,
                technology, and marketing can work together. A little glimpse of what’s possible.
              </p>
            </div>
          </div>
          <div className="grid gap-x-7 gap-y-14 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.slug} />
            ))}
          </div>
          <p className="mt-12 text-[10px] leading-6 text-white/65">
            These are original, self-initiated concept projects, not commissioned client work. Real
            case studies will be added when available.
          </p>
        </div>
      </section>
      <FeaturedProject />
      <ResultsSection />
      <TechnologyEcosystem />
      <Testimonials />
      <BlogSection />
      <FAQ />
      <ContactCTA />
      <ContactForm />
    </>
  );
}
