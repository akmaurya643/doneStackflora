
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { seoServiceContent } from '../serviceContent.js';
import { Link } from './AppLink.jsx';

import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* =====================================================
   REUSABLE SEO SERVICE SECTION
===================================================== */

export default function ServiceKeywords() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="seo-services"
      className="w-full overflow-hidden border-t border-ink/10 bg-cream py-16 font-sans text-ink sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* SECTION INTRO */}
        <div
          ref={headingRef}
          className="mb-12 max-w-4xl"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-ink/55">
            <Search size={14} />
            Our Services
          </span>

          <h2 className="text-4xl font-medium leading-[1.1] tracking-[-.05em] sm:text-5xl lg:text-6xl">
            Complete Digital Marketing
            <span className="block text-ink/40">
              & Development Solutions.
            </span>
          </h2>

          <p className="mt-6 max-w-3xl text-base leading-8 text-ink/55 sm:text-lg">
            Stack Flora provides professional SEO services, digital
            marketing, paid advertising, website development and
            e-commerce solutions to help businesses improve their
            online visibility, reach relevant audiences and grow
            their digital presence.
          </p>
        </div>

        {/* FIXED HEIGHT SWIPER */}
        <Swiper
          modules={[Navigation, Pagination, A11y]}
          slidesPerView={1}
          spaceBetween={24}
          navigation={{
            prevEl: ".seo-service-prev",
            nextEl: ".seo-service-next",
          }}
          pagination={{
            clickable: true,
            el: ".seo-service-pagination",
          }}
          grabCursor
          speed={800}
          watchOverflow
          autoHeight={false}
          className="seo-service-swiper !pb-14"
        >
          {seoServiceContent.map((service) => {
            const Icon = service.icon;

            return (
              <SwiperSlide key={service.id} className="!h-auto">
                <article className="grid h-[760px] grid-rows-[300px_460px] overflow-hidden rounded-3xl border border-ink/10 bg-white md:h-[680px] md:grid-cols-[0.9fr_1.1fr] md:grid-rows-1">

                  {/* IMAGE */}
                  <div className="group relative h-full min-h-0 overflow-hidden bg-[#f3f3f3]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

                    <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-4 py-2 text-xs text-white backdrop-blur-md">
                      <Icon size={15} />
                      {service.category}
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <p className="text-xs uppercase tracking-[0.2em] text-white/70">
                        Stack Flora / {service.number}
                      </p>

                      <h3 className="mt-3 text-2xl font-medium leading-tight sm:text-3xl">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm text-white/75">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="flex h-full min-h-0 flex-col overflow-hidden p-5 sm:p-8 lg:p-10">

                    <div className="mb-5 shrink-0">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/40">
                        {service.category}
                      </span>

                      <h3 className="mt-3 text-xl font-medium leading-tight tracking-tight sm:text-2xl lg:text-3xl">
                        {service.title}
                      </h3>

                      <p className="mt-2 text-sm text-ink/45">
                        {service.subtitle}
                      </p>
                    </div>

                    {/* SCROLLABLE TEXT */}
                    <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain pr-2 [scrollbar-width:thin] [scrollbar-color:#c5c5c5_transparent]">
                      {service.paragraphs.map((paragraph, index) => (
                        <p
                          key={index}
                          className="text-sm leading-7 text-ink/65 sm:text-[15px]"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {/* RELATED SERVICES */}
                    <div className="mt-5 shrink-0 border-t border-ink/10 pt-4">
                      <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.17em] text-ink/45">
                        Related Services
                      </h4>

                      <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {service.relatedServices.map((item) => (
                          <span
                            key={item}
                            className="text-xs font-medium text-ink/65"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <Link
                      to="/contact"
                      className="mt-5 inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-[13px] font-semibold text-white transition hover:bg-[#363438]"
                    >
                      Discuss This Service
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </article>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* SLIDER CONTROLS */}
        <div className="mt-3 flex items-center justify-between">
          <div className="seo-service-pagination !static !w-auto" />

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="seo-service-prev flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 transition hover:bg-ink hover:text-white"
              aria-label="Previous service"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              type="button"
              className="seo-service-next flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 transition hover:bg-ink hover:text-white"
              aria-label="Next service"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
