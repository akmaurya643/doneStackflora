import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data';
import { ArrowButton, Button, Eyebrow } from './ui';

export default function FeaturedProject() {
  const [index, setIndex] = useState(0);
  const featured = [projects[0], projects[4], projects[3]];
  const project = featured[index];
  return (
    <section
      data-theme="dark"
      className="bg-ink pb-20 text-white md:pb-28"
      aria-label="Featured project showcase"
    >
      <div className="page-container">
        <div className="mb-7 flex items-center justify-between border-t border-white/15 pt-8">
          <Eyebrow className="text-white/75">A closer look / Featured concept</Eyebrow>
          <div className="flex items-center gap-2">
            <span className="mr-4 hidden text-[10px] text-white/65 sm:block">
              0{index + 1} / 03
            </span>
            <ArrowButton
              light
              direction="previous"
              onClick={() => setIndex((index + 2) % 3)}
              label="Previous featured project"
            />
            <ArrowButton
              light
              onClick={() => setIndex((index + 1) % 3)}
              label="Next featured project"
            />
          </div>
        </div>
        <div className="relative isolate overflow-hidden rounded-[24px] bg-[#24232e] p-7 md:p-14 lg:min-h-[560px]">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_90%,#bd7dba_0%,transparent_50%),radial-gradient(ellipse_at_85%_30%,#5b74a2_0%,transparent_55%),radial-gradient(ellipse_at_35%_100%,#535087_0%,transparent_60%)]" />
          <div
            key={project.slug}
            className="grid animate-panel-in items-center gap-12 lg:grid-cols-[.85fr_1.15fr]"
          >
            <div className="relative z-10">
              <span className="text-[10px] tracking-[.15em] text-white/75">
                ORIGINAL CONCEPT / {project.service.toUpperCase()}
              </span>
              <h3 className="mt-7 text-[clamp(48px,6vw,85px)] font-medium leading-none tracking-[-.07em]">
                {project.name}
                <span className="text-[#c9b6dd]">.</span>
              </h3>
              <p className="mt-5 max-w-[380px] text-[clamp(24px,2.5vw,34px)] leading-[1.2] tracking-[-.04em]">
                {project.title}
              </p>
              <p className="mt-6 max-w-[350px] text-[13px] leading-[1.8] text-white/75">
                {project.description}
              </p>
              <Button to={`/work/${project.slug}`} variant="light" className="mt-8">
                View Project
              </Button>
            </div>
            <div className="relative min-h-[270px] lg:min-h-[390px]" aria-live="polite">
              <img
                key={project.image}
                src={project.image}
                alt={`${project.name} original concept website preview`}
                width="1200"
                height="900"
                className="absolute -right-16 top-5 w-[110%] rotate-[-6deg] rounded-[10px] shadow-2xl lg:-right-24 lg:top-6"
                loading="lazy"
              />
              <div className="absolute bottom-[-5px] left-0 w-[28%] -rotate-[3deg] overflow-hidden rounded-[18px] border-[5px] border-[#2d2937] bg-cream shadow-2xl">
                <div className="h-3 w-10 rounded-full bg-[#2d2937] mx-auto" />
                <div className="p-3 pt-5">
                  <div className="text-[16px] font-bold tracking-[-.07em] text-ink">
                    {project.name.toLowerCase()}.
                  </div>
                  <div className="my-4 text-[13px] font-medium leading-tight tracking-[-.04em] text-ink">
                    {project.title}
                  </div>
                  <img
                    src={project.image}
                    alt=""
                    width="1200"
                    height="900"
                    className="aspect-[.85] rounded object-cover"
                    loading="lazy"
                  />
                  <div className="mt-3 rounded-full bg-ink py-1.5 text-center text-[7px] text-white">
                    Discover more ↗
                  </div>
                </div>
              </div>
              <span className="absolute -bottom-3 right-1 flex items-center gap-2 text-[8px] tracking-[.15em] text-white/70">
                <ArrowUpRight size={12} />
                DESIGNED TO BE DIFFERENT.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
