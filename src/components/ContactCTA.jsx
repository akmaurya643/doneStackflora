import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/components/AppLink.jsx';
import { Button, Eyebrow } from './ui';

export default function ContactCTA() {
  return (
    <section
      data-theme="dark"
      className="relative isolate overflow-hidden bg-ink py-24 text-white md:py-32"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_55%_115%,#926fb9_0%,transparent_55%),radial-gradient(ellipse_at_95%_85%,#687d9d_0%,transparent_45%),radial-gradient(ellipse_at_0%_100%,#5b7879_0%,transparent_45%)] opacity-65" />
      <div className="pointer-events-none absolute left-[10%] top-[-300px] h-[500px] w-[700px] rounded-full bg-[#bd87ad]/10 blur-[100px]" />
      <div className="page-container relative text-center" data-reveal>
        <Eyebrow className="mb-9 justify-center text-white/75">
          Good things start with a conversation
        </Eyebrow>
        <h2 className="text-[clamp(58px,8.3vw,118px)] font-medium leading-[1.02] tracking-[-.075em]">
          Have an idea
          <br />
          worth building<span className="text-[#cfb9e9]">?</span>
        </h2>
        <p className="mx-auto mt-7 max-w-[490px] text-[15px] leading-[1.8] text-white/75">
          Let’s turn your next digital challenge into a thoughtful, well-designed experience.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <Button to="/contact" variant="light">
            Start Your Project
          </Button>
          <Link
            to="/contact?topic=requirements"
            className="inline-flex items-center gap-3 border-b border-white/30 py-2 text-[12px] text-white/80 transition-colors hover:text-white"
          >
            Discuss Your Requirements <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
