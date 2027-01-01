import { lazy, Suspense } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, Check } from 'lucide-react';
import { services } from '../data';
import { Button, PageIntro, Eyebrow, TextLink } from '../components/ui';
import ServiceCard, { ServiceVisual } from '../components/ServiceCard';
import ContactCTA from '../components/ContactCTA';
import FAQ from '../components/FAQ';
import NotFound from './NotFound';
import ServiceKeywords from '../components/ServiceKeywords';
const UPDistrictNetwork = lazy(() => import('@/components/UPDistrictNetwork'));

export default function Services() {
  return (
    <>
      <PageIntro
        label="Our services / Connected by design"
        title={
          <>
            A bigger picture.
            <br />A better experience.
          </>
        }
        description="Brand strategy, digital design, and thoughtful marketing. Connected disciplines that help your business move forward with purpose."
      >
        <a
          href="#service-overview"
          className="flex h-14 w-14 items-center justify-center rounded-full border border-ink/20 hover:bg-ink hover:text-white"
          aria-label="Explore services"
        >
          <ArrowDown size={21} />
        </a>
      </PageIntro>
      <section id="service-overview" className="scroll-mt-28 pb-20">
        <div className="page-container">
          {services.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} detailed />
          ))}
        </div>
      </section>
      <section className="section-space border-t border-ink/10 bg-[#eeeee7]">
        <div className="page-container">
          <div className="grid gap-10 md:grid-cols-2">
            <div data-reveal>
              <Eyebrow className="mb-7">Better, together</Eyebrow>
              <h2 className="text-[clamp(42px,5vw,70px)] font-medium leading-[1.1] tracking-[-.06em]">
                One partner.
                <br />A connected approach.
              </h2>
            </div>
            <div className="self-end" data-reveal>
              <p className="max-w-[480px] text-[15px] leading-[1.85] text-ink/65">
                You don’t need everything at once. Start with the right challenge, or connect
                strategy, design, and marketing from the beginning. Every engagement is shaped
                around your goals, not a one-size-fits-all package.
              </p>
              <Button to="/contact" className="mt-8">
                Find your starting point
              </Button>
            </div>
          </div>
        </div>
      </section>
      <FAQ />
      <ContactCTA />
      <ServiceKeywords />
      <Suspense fallback={<div className="min-h-[44rem]" aria-label="Loading service area map" />}>
        <UPDistrictNetwork />
      </Suspense>
    </>
  );
}

export function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);
  if (!service) return <NotFound />;
  return (
    <>
    
      <PageIntro
        label={`Our services / ${service.number}`}
        title={service.title}
        description={service.description}
      >
        <Button
          to={`/contact?service=${encodeURIComponent(service.visual === 'brand' ? 'Brand Strategy & Design' : service.visual === 'web' ? 'Website Design & Development' : 'Performance Marketing')}`}
        >
          Let’s talk about it
        </Button>
      </PageIntro>
      <section className="pb-24">
        <div className="page-container">
          <div className="grid items-start gap-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
            <div data-reveal>
              <ServiceVisual type={service.visual} />
            </div>
            <div className="py-2" data-reveal>
              <Eyebrow className="mb-7">The thinking behind the work</Eyebrow>
              <h2 className="text-[clamp(33px,3.4vw,47px)] font-medium leading-[1.15] tracking-[-.055em]">
                Purpose in every detail.
              </h2>
              <p className="mt-6 text-[14px] leading-[1.9] text-ink/65">{service.detail}</p>
              <div className="mt-7 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-ink/15 px-3 py-2 text-[10px]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-16 grid gap-10 border-t border-ink/15 pt-12 md:grid-cols-[1fr_1.2fr]">
            <div>
              <Eyebrow className="mb-7">What we can help with</Eyebrow>
              <h2 className="text-[clamp(36px,3.5vw,50px)] font-medium leading-[1.1] tracking-[-.055em]">
                From possibility
                <br />
                to a clear plan.
              </h2>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2">
              {service.includes.map((item, i) => (
                <li key={item} className="border-b border-ink/15 pb-5">
                  <span className="mb-4 block text-[10px] text-ink/65">0{i + 1}</span>
                  <p className="text-[17px] font-medium tracking-[-.025em]">{item}</p>
                  <p className="mt-3 text-[12px] leading-7 text-ink/65">
                    Thoughtfully scoped to the requirements, goals, and opportunities of your
                    project.
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      
      <section className="section-space bg-[#efeee9]">
        <div className="page-container">
          <Eyebrow className="mb-8">Explore the possibilities</Eyebrow>
          <h2 className="text-[clamp(42px,5vw,70px)] font-medium tracking-[-.06em]">
            A little inspiration.
          </h2>
          <div className="mt-10">
            <TextLink to="/work">View our original concept projects</TextLink>
          </div>
        </div>
      </section>
      <ContactCTA />
  
     
    </>
  );
}
