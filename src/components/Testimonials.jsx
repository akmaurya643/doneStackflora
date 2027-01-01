import { Check } from 'lucide-react';
import { Eyebrow } from './ui';

export default function Testimonials() {
  return (
    <section
      className="section-space border-t border-ink/10 bg-[#efeee9]"
      aria-labelledby="collaboration-title"
    >
      <div className="page-container">
        <div className="grid gap-12 md:grid-cols-[.7fr_1.3fr] md:gap-20">
          <div data-reveal>
            <Eyebrow className="mb-8">A considered collaboration</Eyebrow>
            <h2
              id="collaboration-title"
              className="max-w-[370px] text-[clamp(36px,3.7vw,52px)] font-medium leading-[1.1] tracking-[-.06em]"
            >
              Clear goals.
              <br />
              Honest choices.
              <br />
              Shared progress.
            </h2>
            <p className="mt-6 max-w-[330px] text-[14px] leading-[1.8] text-ink/65">
              The project process is shaped around the brief, with clear communication about scope,
              decisions, and next steps.
            </p>
          </div>
          <div
            className="relative flex min-h-[330px] flex-col justify-between rounded-[22px] bg-cream p-8 md:p-12"
            data-reveal
          >
            <Eyebrow className="mb-7">A useful starting point</Eyebrow>
            <h3 className="max-w-[530px] text-[clamp(30px,3.1vw,44px)] font-medium leading-[1.15] tracking-[-.055em]">
              Make the important decisions together.
            </h3>
            <ul className="mt-7 space-y-4 text-[14px] leading-7 text-ink/65">
              <li className="flex gap-3">
                <Check size={16} className="mt-1 shrink-0 text-[#8b769e]" />
                Agree on the project goals and scope before work begins.
              </li>
              <li className="flex gap-3">
                <Check size={16} className="mt-1 shrink-0 text-[#8b769e]" />
                Keep feedback and decisions connected to the brief.
              </li>
              <li className="flex gap-3">
                <Check size={16} className="mt-1 shrink-0 text-[#8b769e]" />
                Review outcomes against the measures agreed for the project.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
