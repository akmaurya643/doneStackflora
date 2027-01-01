
import { useLayoutEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Asterisk } from 'lucide-react';
import { Link } from '@/components/AppLink.jsx';
import gsap from 'gsap';
import { Button, Eyebrow } from './ui';
// import o from '../../public/video/o.mp4';

export default function Hero() {
  const hero = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.hero-line > span', {
        yPercent: 110,
        duration: 1.15,
        stagger: 0.12,
        ease: 'power4.out',
        delay: 0.1,
      });

      gsap.from('.hero-fade', {
        y: 18,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        delay: 0.55,
      });

      gsap.from('.hero-glow', {
        scale: 0.9,
        opacity: 0.6,
        duration: 1.6,
        ease: 'power2.out',
      });
    }, hero);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={hero}
      className="hero relative isolate min-h-[760px] overflow-hidden bg-[#f5f2ef] pt-[105px] md:min-h-[850px] md:pt-[125px]"
    >
      {/* Pink, purple and cyan background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="hero-glow absolute -right-[12%] -top-[15%] h-[95%] w-[70%] rounded-full bg-[radial-gradient(ellipse,rgba(218,20,164,0.78)_0%,rgba(193,73,185,0.52)_35%,rgba(228,191,219,0.2)_60%,transparent_75%)] blur-[70px] md:blur-[105px]" />

        <div className="hero-glow absolute right-[23%] top-[-12%] h-[115%] w-[20%] rotate-12 bg-[radial-gradient(ellipse,rgba(80,219,240,0.8)_0%,rgba(104,207,232,0.42)_40%,transparent_73%)] blur-[50px] md:blur-[78px]" />

        <div className="hero-glow absolute -bottom-[35%] right-[5%] h-[75%] w-[65%] rounded-full bg-[radial-gradient(ellipse,rgba(228,30,179,0.66)_0%,rgba(198,102,204,0.3)_45%,transparent_74%)] blur-[75px] md:blur-[110px]" />

        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(255,255,255,0.5),rgba(255,255,255,0.12)_48%,transparent_75%)]" />
      </div>

      <div className="page-container relative">
        {/* Brand details */}
        <div className="hero-fade mb-10 flex items-center justify-between gap-4 md:mb-3">
          <div className="flex items-center gap-4">
            <Eyebrow>STACKFLORA®</Eyebrow>

            <span className="hidden border-l border-black/40 pl-4 text-[10px] font-medium uppercase tracking-[0.15em] text-black/80 sm:block">
              Digital Growth Studio
            </span>
          </div>

          <span className="hidden text-[10px] uppercase tracking-[0.15em] text-black/75 sm:block">
            Founded by Avnish Maurya
          </span>
        </div>

        {/* Oversized headline */}
        <div className="relative">
          <h1 className="relative z-10 font-medium leading-[0.78] tracking-[-0.09em] text-black">
            <span className="sr-only">Build beyond ordinary</span>
            {/* BUILD */}
            <span aria-hidden="true" className="hero-line block overflow-hidden pb-[0.08em]">
              <span className="block text-[clamp(5.5rem,17vw,15rem)]">
                Build
              </span>
            </span>

            {/* BEYOND with video inside O */}
            <span aria-hidden="true" className="hero-line ml-[8%] block overflow-hidden pb-[0.08em] sm:ml-[15%]">
              <span className="flex items-center whitespace-nowrap text-[clamp(4.8rem,15.5vw,13.8rem)]">
                <span>bey</span>

                <span
                  aria-label="StackFlora showreel"
                  className="relative mx-[0.015em] inline-block aspect-square w-[0.70em] shrink-0 translate-y-[0.015em]  overflow-hidden rounded-full bg-black align-middle"
                >
                  <video
                    className="absolute inset-0 h-full w-full rounded-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    
                    aria-label="StackFlora brand showreel"
                  >
                    <source
                      src="/video/o.mp4"
                      type="video/mp4"
                    />
                  </video>
                </span>

                <span>nd</span>
              </span>
            </span>

            {/* ORDINARY */}
            <span aria-hidden="true" className="hero-line block overflow-hidden pb-[0.08em]">
              <span className="flex items-center whitespace-nowrap text-[clamp(3.5rem,12.5vw,11.5rem)] sm:text-[clamp(4.5rem,14vw,12.5rem)]">
                ordinary
                <Asterisk
                  strokeWidth={1.1}
                  className="ml-2 h-[0.38em] w-[0.38em] shrink-0 text-[#a14fb4] sm:ml-4"
                />
              </span>
            </span>
          </h1>

          {/* Company description and CTA */}
          <div className="hero-fade relative z-20 mt-8 grid grid-cols-1 gap-7 sm:mt-10 md:-mt-30 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.72fr)] md:items-end md:gap-12 lg:-mt-36 lg:grid-cols-[1fr_0.62fr] lg:gap-20">
            <div className="hidden md:block" />

            <div className="min-w-0">
              <p className="text-[14px] leading-[1.65] text-black/80 md:text-[16px]">
                StackFlora is an independent digital growth studio helping
                ambitious businesses grow through full-stack development,
                performance marketing, SEO, and e-commerce solutions.
              </p>

              <p className="mt-3 text-[14px] leading-[1.65] text-black/80 md:text-[16px]">
                Founded and led by <strong>Avnish Maurya, Founder & CEO</strong>,
                we combine strategy, technology, and creative thinking to
                build digital experiences that move brands forward.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button to="/contact" className="hero-project-button">
                  Start Your Project
                </Button>

                <span className="text-[9px] font-medium uppercase tracking-[0.15em] text-black/65">
                  Strategy. Technology. Growth.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Services footer */}
        <div className="hero-fade mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-black/20 py-6 md:mt-14">
          <span className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.12em] text-black">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8c9d76]" />
            Full-Stack Development
          </span>

          <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-black">
            Performance Marketing
          </span>

          <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-black">
            SEO & E-commerce
          </span>

          <Link
            to="#introduction"
            className="group flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.12em] text-black/70 transition-colors hover:text-black"
          >
            Discover StackFlora
            <ArrowDown
              size={14}
              className="transition-transform group-hover:translate-y-1"
            />
          </Link>

          <span className="hidden items-center gap-2 text-[10px] font-medium uppercase tracking-[0.12em] text-black/70 lg:flex">
            Led by Avnish Maurya
            <ArrowUpRight size={13} />
          </span>
        </div>
      </div>
    </section>
  );
}
