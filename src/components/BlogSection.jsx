import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/components/AppLink.jsx';
import { articles } from '../data';
import { TextLink } from './ui';
import SectionHeading from './SectionHeading';

export function ArticleCard({ article }) {
  return (
    <article className="group" data-reveal>
      <Link to={`/insights/${article.slug}`} className="block">
        <div
          className="relative aspect-[1.45] overflow-hidden rounded-2xl"
          style={{ background: '#e7e4de' }}
        >
          <img
            src={article.image}
            alt={`${article.category} concept illustration`}
            width="1200"
            height="900"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[8px] font-medium tracking-widest">
            STACKFLORA INSIGHTS
          </span>
        </div>
        <div className="mt-5 flex items-center justify-between text-[9px] font-medium uppercase tracking-widest text-ink/65">
          <span>{article.category}</span>
          <span>{article.time}</span>
        </div>
        <h3 className="mt-4 text-[26px] font-medium leading-[1.2] tracking-[-.045em] transition-colors group-hover:text-[#76618c]">
          {article.title}
        </h3>
        <p className="mt-3 text-[13px] leading-[1.7] text-ink/65">{article.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-4 border-b border-ink/20 pb-1 text-[12px] font-semibold">
          Read Article{' '}
          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </Link>
    </article>
  );
}

export default function BlogSection() {
  return (
    <section className="section-space">
      <div className="page-container">
        <SectionHeading
          label="Latest insights"
          title="Ideas worth exploring."
          description="Practical perspectives on design, technology, digital marketing, and business growth."
        >
          <TextLink to="/insights" className="shrink-0">
            View All Insights
          </TextLink>
        </SectionHeading>
        <div className="grid gap-x-7 gap-y-12 md:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard article={article} key={article.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}
