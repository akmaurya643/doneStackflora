import { useState } from 'react';
import { articles } from '../data';
import { PageIntro } from '../components/ui';
import { ArticleCard } from '../components/BlogSection';
import ContactCTA from '../components/ContactCTA';

export default function Insights() {
  const [category, setCategory] = useState('All Insights');
  const categories = ['All Insights', 'Strategy', 'Design', 'Digital Marketing'];
  const filtered =
    category === 'All Insights' ? articles : articles.filter((item) => item.category === category);
  return (
    <>
      <PageIntro
        label="Insights / A few thoughts worth sharing"
        title={
          <>
            Curiosity is
            <br />a good starting point.
          </>
        }
        description="Practical perspectives on design, technology, digital marketing, and business growth. Ideas to help you ask better questions and see things differently."
      />
      <section className="pb-24">
        <div className="page-container">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-6 border-y border-ink/15 py-6">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter articles by category"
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
            <span aria-live="polite" className="text-[10px] text-ink/65">
              {filtered.length} {filtered.length === 1 ? 'ARTICLE' : 'ARTICLES'}
            </span>
          </div>
          <div className="grid gap-x-7 gap-y-14 md:grid-cols-3">
            {filtered.map((article) => (
              <ArticleCard article={article} key={article.slug} />
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
