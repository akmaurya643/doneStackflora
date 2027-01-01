import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data';
import { PageIntro, Eyebrow, TextLink } from '../components/ui';
import ProjectCard from '../components/ProjectCard';
import ContactCTA from '../components/ContactCTA';

export default function Work() {
  const [category, setCategory] = useState('All Work');
  const categories = ['All Work', 'Web Design', 'E-commerce', 'Branding', 'Marketing'];
  const filtered =
    category === 'All Work'
      ? projects
      : projects.filter((project) => project.category === category);
  return (
    <>
      <PageIntro
        label="Our work / Ideas, made tangible"
        title={
          <>
            A different way
            <br />
            to see what’s possible.
          </>
        }
        description="A collection of original concept projects, exploring the connection between creative thinking, useful design, and thoughtful technology."
      />
      <section className="pb-24">
        <div className="page-container">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-6 border-y border-ink/15 py-6">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter projects by category"
            >
              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  aria-pressed={category === item}
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-4 py-2.5 text-[11px] transition-colors ${category === item ? 'border-ink bg-ink text-white' : 'border-ink/15 text-ink/65 hover:border-ink/40'}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <span aria-live="polite" className="text-[10px] tracking-[.1em] text-ink/65">
              {String(filtered.length).padStart(2, '0')} ORIGINAL CONCEPTS
            </span>
          </div>
          <div className="grid gap-x-7 gap-y-14 md:grid-cols-2">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
          <p className="mt-12 rounded-xl border border-ink/10 p-5 text-[11px] leading-7 text-ink/65">
            A note on our work: these are self-initiated design and development concepts. They are
            not presented as commissioned client projects, and no performance results are claimed.
            Real project case studies will replace these as they become available.
          </p>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
