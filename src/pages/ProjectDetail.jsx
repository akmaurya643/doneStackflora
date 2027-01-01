import { useParams } from 'react-router-dom';
import { Link } from '@/components/AppLink.jsx';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '../data';
import { Eyebrow, Button, TextLink } from '../components/ui';
import ContactCTA from '../components/ContactCTA';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) return <NotFound />;
  const next = projects[(index + 1) % projects.length];
  return (
    <>
      <section className="pb-14 pt-36 md:pt-48">
        <div className="page-container">
          <Link to="/work" className="mb-10 inline-flex items-center gap-3 text-[11px] text-ink/65">
            <ArrowLeft size={15} />
            Back to all work
          </Link>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Eyebrow className="mb-6">Original concept / {project.category}</Eyebrow>
              <h1 className="text-[clamp(70px,10vw,145px)] font-medium leading-none tracking-[-.075em]">
                {project.name}
                <span className="text-[#a590b7]">.</span>
              </h1>
              <p className="mt-5 text-[clamp(25px,3vw,42px)] tracking-[-.045em]">{project.title}</p>
            </div>
            <div className="max-w-[340px] pb-2">
              <p className="text-[13px] leading-[1.9] text-ink/65">{project.description}</p>
              <span className="mt-4 inline-block rounded-full border border-ink/15 px-3 py-1.5 text-[9px] tracking-[.08em]">
                SELF-INITIATED CONCEPT
              </span>
            </div>
          </div>
        </div>
      </section>
      <div className="page-container">
        <img
          src={project.image}
          alt={`${project.name} — original concept visual`}
          width="1200"
          height="900"
          className="aspect-[1.65] w-full rounded-[22px] object-cover"
        />
        <div className="mt-8 flex flex-wrap justify-between gap-5 border-b border-ink/15 pb-8">
          <div>
            <span className="mb-2 block text-[9px] uppercase tracking-[.15em] text-ink/65">
              Discipline
            </span>
            <p className="text-sm">{project.service}</p>
          </div>
          <div>
            <span className="mb-2 block text-[9px] uppercase tracking-[.15em] text-ink/65">
              Project type
            </span>
            <p className="text-sm">Original design concept</p>
          </div>
          <div>
            <span className="mb-2 block text-[9px] uppercase tracking-[.15em] text-ink/65">
              Performance
            </span>
            <p className="text-sm text-ink/65">No verified results claimed</p>
          </div>
        </div>
      </div>
      <section className="section-space">
        <div className="page-container">
          <div className="grid gap-14 md:grid-cols-[.8fr_1.2fr] md:gap-24">
            <div>
              <Eyebrow className="mb-8">Behind the concept</Eyebrow>
              <h2 className="text-[clamp(38px,4.6vw,65px)] font-medium leading-[1.08] tracking-[-.06em]">
                A good question.
                <br />A considered answer.
              </h2>
              <p className="mt-6 text-[11px] leading-6 text-ink/65">
                This is an independent exploration of what a thoughtful digital experience could
                look like. It is not affiliated with an actual client or brand.
              </p>
            </div>
            <div className="space-y-12">
              <div>
                <span className="mb-4 block text-[10px] uppercase tracking-[.15em] text-ink/65">
                  01 / The challenge
                </span>
                <p className="text-[22px] leading-[1.5] tracking-[-.035em]">{project.challenge}</p>
              </div>
              <div>
                <span className="mb-4 block text-[10px] uppercase tracking-[.15em] text-ink/65">
                  02 / Our approach
                </span>
                <p className="text-[15px] leading-[1.85] text-ink/65">{project.approach}</p>
              </div>
              <div>
                <span className="mb-5 block text-[10px] uppercase tracking-[.15em] text-ink/65">
                  03 / Design exploration
                </span>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[13px]">
                      <span className="h-1 w-1 rounded-full bg-[#a18bb4]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="border-t border-ink/15 py-14">
        <div className="page-container">
          <div className="flex items-center justify-between gap-5">
            <div>
              <Eyebrow className="mb-3 text-ink/65">Up next / Another possibility</Eyebrow>
              <Link
                to={`/work/${next.slug}`}
                className="text-[clamp(30px,4vw,55px)] font-medium tracking-[-.06em]"
              >
                {next.name} <ArrowUpRight className="inline" size={30} />
              </Link>
            </div>
            <Button
              to={`/work/${next.slug}`}
              arrow={false}
              variant="outline"
              className="hidden sm:flex"
            >
              Next Project
            </Button>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
