import { Link } from '@/components/AppLink.jsx';
import { ArrowUpRight } from 'lucide-react';
import { Eyebrow } from './ui';
import { projects } from '../data';

export default function ResultsSection() {
  const explorations = [
    {
      title: 'E-commerce experience',
      project: projects[0],
      label: 'Product discovery and a considered shopping journey.',
    },
    {
      title: 'Product experience',
      project: projects[4],
      label: 'Clear product communication and interface design.',
    },
    { title: 'Business website', project: projects[3], label: 'Editorial structure and accessible navigation.' },
  ];
  return (
    <section className="section-space" id="results">
      <div className="page-container">
        <div className="mb-14 grid gap-8 md:grid-cols-[1.2fr_1fr]" data-reveal>
          <div>
            <Eyebrow className="mb-7">Concept explorations</Eyebrow>
            <h2 className="max-w-[650px] text-[clamp(40px,5.3vw,74px)] font-medium leading-[1.08] tracking-[-.065em]">
              Thoughtful digital experiences start with clear decisions.
            </h2>
          </div>
          <div className="flex flex-col justify-end md:pl-16">
            <p className="max-w-[390px] text-[15px] leading-[1.8] text-ink/65">
              These self-initiated concepts explore common design challenges. They are not client
              case studies and do not claim measured business results.
            </p>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {explorations.map((metric, index) => (
            <article
              key={metric.title}
              className="overflow-hidden rounded-[18px] border border-ink/10 bg-[#eeeee8]"
              data-reveal
            >
              <div className="p-6 lg:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-medium uppercase tracking-[.1em]">
                    Concept focus
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#a5ac98]" />
                </div>
                <div
                  aria-label={`Concept ${index + 1}: ${metric.title}`}
                  className="my-4 text-[92px] font-medium leading-none tracking-[-.08em] text-[#7f8278]"
                >
                  0{index + 1}
                </div>
                <p className="text-[14px] text-ink/65">{metric.title}</p>
                <p className="mt-2 text-[11px] text-ink/65">{metric.label}</p>
              </div>
              <div className="group relative mx-3 mb-3 overflow-hidden rounded-[12px]">
                <img
                  src={metric.project.image}
                  alt={`${metric.project.name}, an original self-initiated ${metric.project.category} concept`}
                  width="1200"
                  height="900"
                  loading="lazy"
                  className="aspect-[1.65] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Link
                  to={`/work/${metric.project.slug}`}
                  className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg bg-cream/95 p-3 text-[11px] backdrop-blur-sm"
                >
                  <span>
                    {metric.project.name}{' '}
                    <span className="ml-1 text-ink/65">/ Explore concept</span>
                  </span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
