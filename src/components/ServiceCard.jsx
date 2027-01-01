import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/components/AppLink.jsx';
import { Eyebrow, TextLink } from './ui';

export function ServiceVisual({ type = 'brand', className = '' }) {
  return (
    <div
      className={`service-visual group relative isolate aspect-[1.23] overflow-hidden rounded-[20px] ${type === 'brand' ? 'bg-[#e3e7d8]' : type === 'web' ? 'bg-[#dbe2f1]' : 'bg-[#e8ddee]'} ${className}`}
    >
      {type === 'brand' && (
        <>
          <img
            src="/projects/ever.svg"
            alt="Original Ever brand identity concept, with a lime wordmark and printed brand materials"
            width="1200"
            height="900"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
          />
          <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-cream/90 px-3 py-2 text-[9px] font-medium tracking-widest backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a4b577]" />
            BRAND EXPLORATION / 01
          </div>
        </>
      )}
      {type === 'web' && (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,#aebde7,transparent_65%)]" />
          <img
            src="/projects/pulse.svg"
            alt="Original Pulse SaaS website concept with a responsive analytics interface"
            width="1200"
            height="900"
            loading="lazy"
            className="h-[92%] w-[96%] translate-x-[-5%] translate-y-[3%] object-contain transition-transform duration-700 group-hover:translate-x-[-3%] group-hover:translate-y-[1%]"
          />
          <div className="absolute bottom-[5%] right-[6%] w-[26%] rotate-[7deg] rounded-[22px] border-[5px] border-[#282b35] bg-cream p-1.5 shadow-2xl transition-transform duration-700 group-hover:rotate-3">
            <div className="mb-1.5 flex items-center justify-center">
              <div className="h-1 w-6 rounded-full bg-[#282b35]" />
            </div>
            <div className="overflow-hidden rounded-[14px] bg-[#1b2531] px-3 py-5 text-white">
              <div className="mb-5 text-sm font-bold tracking-tight">
                pulse<span className="text-[#c7eaa3]">.</span>
              </div>
              <div className="text-[clamp(15px,2vw,30px)] font-medium leading-[1.1] tracking-[-.06em]">
                Less noise.
                <br />
                More perspective.
              </div>
              <div className="my-4 rounded-lg bg-[#2d3c49] p-2">
                <svg viewBox="0 0 140 60" fill="none" aria-hidden="true">
                  <path
                    d="M0 55 20 40 40 45 60 28 80 32 105 15 140 5"
                    stroke="#c7eaa3"
                    strokeWidth="2"
                  />
                  <path d="M0 10H140M0 30H140M0 50H140" stroke="#52616a" strokeWidth=".5" />
                </svg>
              </div>
              <div className="rounded-full bg-[#c7eaa3] py-2 text-center text-[8px] text-[#1b2531]">
                Find your clarity ↗
              </div>
            </div>
          </div>
        </>
      )}
      {type === 'growth' && (
        <>
          <img
            src="/projects/orbit.svg"
            alt="Original Orbit campaign concept with a matching website and social advertisement"
            width="1200"
            height="900"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
          />
          <div className="absolute bottom-[7%] left-[7%] w-[38%] rotate-[-7deg] rounded-xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur-lg transition-transform duration-700 group-hover:-rotate-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold">Campaign direction</span>
              <span className="text-[8px] text-ink/65">CONCEPT</span>
            </div>
            <div className="my-3 flex h-10 items-end gap-1.5" aria-hidden="true">
              {[30, 44, 37, 60, 46, 70, 85, 76, 100].map((height, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t bg-[#b3a0ce]"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="text-[9px] text-ink/65">Connected by a clear idea.</div>
          </div>
        </>
      )}
      <span
        className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white/25"
        aria-hidden="true"
      >
        <ArrowUpRight size={16} />
      </span>
    </div>
  );
}

export default function ServiceCard({ service, index = 0, detailed = false }) {
  return (
    <>
    <article
      id={service.slug}
      className="grid items-center gap-9 border-t border-ink/15 py-12 md:grid-cols-2 md:gap-16 md:py-16 lg:gap-24"
      data-reveal
    >
      <div className={index % 2 ? 'md:order-2' : ''}>
        <Eyebrow className="mb-7 text-ink/65">Service {service.number}</Eyebrow>
        <h3 className="max-w-[440px] text-[clamp(34px,3.65vw,55px)] font-medium leading-[1.07] tracking-[-.055em]">
          {service.title}
        </h3>
        <div className="mt-6 flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-ink/15 px-3 py-2 text-[10px] text-ink/65"
            >
              {tag}
            </span>
          ))}
        </div>
        <p className="mt-6 max-w-[430px] text-[15px] leading-[1.8] text-ink/65">
          {service.description}
        </p>
        {detailed && (
          <ul className="my-6 space-y-3">
            {service.includes.map((item) => (
              <li className="flex items-center gap-3 text-sm" key={item}>
                <span className="h-1 w-1 rounded-full bg-ink/60" />
                {item}
              </li>
            ))}
          </ul>
        )}
        <TextLink to={`/services/${service.slug}`} className="mt-7">
          Explore Service
        </TextLink>
      </div>
      <Link
        to={`/services/${service.slug}`}
        aria-label={`Explore ${service.title}`}
        className={`block ${index % 2 ? 'md:order-1' : ''}`}
      >
        <ServiceVisual type={service.visual} />
      </Link>
    </article>
    </>
  );
}
