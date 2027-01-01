import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/components/AppLink.jsx';
import { PageIntro, Eyebrow, BrandMark, Button, TextLink } from '../components/ui';
import ContactCTA from '../components/ContactCTA';

export default function About() {
  const values = [
    [
      '01',
      'Clarity before complexity.',
      'Better questions lead to better decisions. We make space to understand before we start making.',
    ],
    [
      '02',
      'Care in the details.',
      'The small things shape the whole experience. Thoughtful craft is a commitment, not an extra.',
    ],
    [
      '03',
      'Curiosity, always.',
      'We stay open to different perspectives, unexpected connections, and a better way forward.',
    ],
    [
      '04',
      'Progress with purpose.',
      'Good creative work should do something useful. We connect every decision to what matters for your business.',
    ],
  ];
  return (
    <>
      <PageIntro
        label="About STACKFLORA / A little different by design"
        title={
          <>
            Independent minds.
            <br />
            Connected thinking.
          </>
        }
        description="We bring strategy, creativity, and technology together to help ambitious businesses find their next good direction."
      />
      <section className="pb-24">
        <div className="page-container">
          <div className="relative isolate flex min-h-[450px] items-center justify-center overflow-hidden rounded-[24px] bg-[#e5dfed] md:min-h-[550px]">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_70%,#bdcfd0,transparent_60%),radial-gradient(ellipse_at_80%_30%,#c3b1d9,transparent_60%),radial-gradient(ellipse_at_50%_100%,#eed0dd,transparent_60%)]" />
            <BrandMark className="absolute h-[360px] w-[360px] rotate-[-15deg] text-ink/85 [&_.fill-cream]:fill-[#d4c5df] md:h-[470px] md:w-[470px]" />
            <span className="absolute left-8 top-8 text-[9px] uppercase tracking-[.15em] text-ink/65">
              A shared ambition
            </span>
            <p className="absolute bottom-9 left-8 max-w-[250px] text-[25px] font-medium leading-tight tracking-[-.045em]">
              Different perspectives.
              <br />
              One thoughtful whole.
            </p>
            <span className="absolute bottom-9 right-8 flex h-11 w-11 items-center justify-center rounded-full border border-ink/25">
              <ArrowUpRight size={20} />
            </span>
          </div>
        </div>
      </section>
      <section className="section-space border-t border-ink/10">
        <div className="page-container">
          <div className="grid gap-12 md:grid-cols-[.7fr_1.3fr] md:gap-20">
            <div data-reveal>
              <Eyebrow className="mb-7">Our purpose</Eyebrow>
              <h2 className="text-[clamp(38px,4.6vw,65px)] font-medium leading-[1.1] tracking-[-.055em]">
                Making the next
                <br />
                chapter matter.
              </h2>
            </div>
            <div data-reveal>
              <p className="text-[clamp(24px,2.7vw,37px)] font-medium leading-[1.35] tracking-[-.04em]">
                Every business reaches a moment when its next stage of growth needs a clearer story,
                a stronger digital presence, and better experiences.
              </p>
              <p className="mt-7 max-w-[560px] text-[14px] leading-[1.9] text-ink/65">
                That is where STACKFLORA begins. We help turn a big ambition into a coherent digital
                direction—connecting how a business thinks, how it looks, and how it grows. Our
                approach is collaborative, curious, and grounded in what makes each business
                different.
              </p>
              <p className="mt-6 text-[13px] leading-[1.9] text-ink/65">
                No one-size-fits-all formula. No unnecessary complexity. Just the right mix of
                thinking and making, carefully brought together.
              </p>
              <TextLink to="/services" className="mt-8">
                Explore our connected services
              </TextLink>
            </div>
          </div>
        </div>
      </section>
      <section className="section-space bg-[#eeede7]">
        <div className="page-container">
          <Eyebrow className="mb-7">What matters to us</Eyebrow>
          <h2 className="max-w-[700px] text-[clamp(42px,5.4vw,76px)] font-medium leading-[1.08] tracking-[-.065em]">
            The way we work
            <br />
            is part of the work.
          </h2>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {values.map(([number, title, description]) => (
              <article
                key={number}
                className="rounded-[18px] border border-ink/10 bg-cream p-8 md:p-10"
                data-reveal
              >
                <span className="text-[10px] text-ink/65">{number} /</span>
                <h3 className="mt-9 text-[29px] font-medium tracking-[-.045em]">{title}</h3>
                <p className="mt-5 max-w-[440px] text-[13px] leading-[1.9] text-ink/65">
                  {description}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-12 flex justify-end">
            <TextLink to="/team">Meet the thinking behind STACKFLORA</TextLink>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
