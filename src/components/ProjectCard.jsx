import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/components/AppLink.jsx';

export default function ProjectCard({ project, compact = false }) {
  return (
    <article className="group" data-reveal>
      <Link to={`/work/${project.slug}`} className="block">
        <div
          className={`relative overflow-hidden rounded-[18px] ${compact ? 'aspect-[1.4]' : 'aspect-[1.35]'}`}
          style={{ background: project.color }}
        >
          <img
            src={project.image}
            alt={`${project.name}: ${project.service.toLowerCase()} concept project`}
            width="1200"
            height="900"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
          <span className="absolute left-5 top-5 rounded-full border border-ink/10 bg-white/75 px-3 py-1.5 text-[8px] font-semibold tracking-[.13em] text-ink/65 backdrop-blur-md">
            CONCEPT PROJECT
          </span>
          <span className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight size={20} strokeWidth={1.5} />
          </span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-5">
          <div>
            <h3 className="text-[25px] font-medium tracking-[-.055em]">
              {project.name}
              <span className="ml-3 text-[15px] font-normal tracking-[-.03em] opacity-55">
                {project.title}
              </span>
            </h3>
            <p className="mt-2 text-[11px] text-current/65">{project.service}</p>
          </div>
          <span className="mt-2 hidden text-[10px] text-current/65 sm:block">↗</span>
        </div>
      </Link>
    </article>
  );
}
