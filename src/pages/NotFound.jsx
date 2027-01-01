import { ArrowUpRight } from 'lucide-react';
import { Button, Eyebrow, BrandMark } from '../components/ui';

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-cream pb-24 pt-44 md:pb-32 md:pt-56">
      <div className="page-container">
        <div className="relative">
          <Eyebrow className="mb-8">404 / A little off the map</Eyebrow>
          <h1 className="relative z-10 max-w-[820px] text-[clamp(60px,8vw,112px)] font-medium leading-[1.04] tracking-[-.075em]">
            Good ideas.
            <br />
            This isn’t one
            <br />
            of the pages.
          </h1>
          <p className="mt-7 max-w-[450px] text-[15px] leading-7 text-ink/65">
            This page may have moved, or the address might need a second look. There’s plenty to
            explore back at the beginning.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/">Back to Home</Button>
            <Button to="/work" variant="outline">
              Explore Our Work
            </Button>
          </div>
          <BrandMark className="pointer-events-none absolute right-[-50px] top-0 -z-10 h-[450px] w-[450px] rotate-15 text-[#d7c9e2] opacity-50 [&_.fill-cream]:fill-[#e9e1ee] md:right-0 md:h-[550px] md:w-[550px]" />
        </div>
      </div>
    </section>
  );
}
