import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { framework } from '../data';
import { Eyebrow, ArrowButton } from './ui';
import FrameworkArt from './FrameworkArt';

export default function Framework() {
  const [active, setActive] = useState(0);
  const tabs = useRef([]);
  const step = framework[active];
  const change = (index) => setActive((index + framework.length) % framework.length);
  const handleKey = (event, index) => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % framework.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + framework.length) % framework.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = framework.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      change(next);
      tabs.current[next]?.focus();
    }
  };
  return (
    <section className="section-space bg-[#efeee9]" id="framework">
      <div className="page-container">
        <div className="mb-12 md:mb-14" data-reveal>
          <Eyebrow className="mb-7">Our framework</Eyebrow>
          <h2 className="max-w-[900px] text-[clamp(43px,5.6vw,80px)] font-medium leading-[1.07] tracking-[-.065em]">
            Our framework for
            <br />
            building digital growth.
          </h2>
          <p className="mt-6 max-w-[580px] text-base leading-relaxed text-ink/65">
            Our framework for building digital growth. Five connected steps. One shared direction.
          </p>
        </div>
        <div
          role="tablist"
          aria-label="Our five-step framework"
          className="mb-6 flex gap-2 overflow-x-auto pb-2 scrollbar-none"
        >
          {framework.map((item, index) => (
            <button
              key={item.title}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              id={`framework-tab-${index}`}
              role="tab"
              aria-selected={active === index}
              aria-controls="framework-panel"
              tabIndex={active === index ? 0 : -1}
              onKeyDown={(event) => handleKey(event, index)}
              onClick={() => change(index)}
              className={`flex min-h-[49px] shrink-0 items-center gap-3 rounded-full border px-5 py-3 text-[12px] font-medium transition-colors ${active === index ? 'border-ink bg-ink text-white' : 'border-ink/15 text-ink/65 hover:border-ink/40'}`}
            >
              <span className="text-[9px]">0{index + 1}</span>
              {item.title}
            </button>
          ))}
        </div>
        <div
          id="framework-panel"
          role="tabpanel"
          aria-labelledby={`framework-tab-${active}`}
          tabIndex={0}
          className="overflow-hidden rounded-[22px] bg-cream outline-offset-4"
        >
          <div key={active} className="grid animate-panel-in md:grid-cols-[1.15fr_1fr]">
            <div className="aspect-[1.35] overflow-hidden md:aspect-auto">
              <FrameworkArt step={step} />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">
              <Eyebrow className="mb-7 text-ink/65">{step.label}</Eyebrow>
              <h3 className="whitespace-pre-line text-[clamp(32px,3.2vw,47px)] font-medium leading-[1.1] tracking-[-.055em]">
                {step.heading}
              </h3>
              <p className="mt-6 max-w-[355px] text-[15px] leading-[1.8] text-ink/65">
                {step.text}
              </p>
              <div className="mt-10 flex items-center justify-between border-t border-ink/10 pt-5">
                <span className="text-[10px] tracking-[.15em] text-ink/65">
                  0{active + 1} <span className="mx-2">/</span> 05
                </span>
                <div className="flex gap-2">
                  <ArrowButton
                    direction="previous"
                    label="Previous framework step"
                    onClick={() => change(active - 1)}
                  />
                  <ArrowButton label="Next framework step" onClick={() => change(active + 1)} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
