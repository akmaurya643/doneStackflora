import { useParams } from 'react-router-dom';
import { Link } from '@/components/AppLink.jsx';
import { ArrowLeft } from 'lucide-react';
import { articles } from '../data';
import { Eyebrow, TextLink } from '../components/ui';
import { ArticleCard } from '../components/BlogSection';
import ContactCTA from '../components/ContactCTA';
import NotFound from './NotFound';

export default function Article() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);
  if (!article) return <NotFound />;
  return (
    <>
      <section className="pb-14 pt-36 md:pt-48">
        <div className="page-container">
          <Link
            to="/insights"
            className="mb-12 inline-flex items-center gap-3 text-[11px] text-ink/65"
          >
            <ArrowLeft size={15} />
            Back to insights
          </Link>
          <div className="max-w-[980px]">
            <Eyebrow className="mb-8">
              {article.category} / STACKFLORA INSIGHTS / {article.time}
            </Eyebrow>
            <h1 className="text-[clamp(44px,6.9vw,98px)] font-medium leading-[1.06] tracking-[-.065em]">
              {article.title}
            </h1>
            <p className="mt-7 max-w-[680px] text-[17px] leading-[1.8] text-ink/65">
              {article.excerpt}
            </p>
          </div>
        </div>
      </section>
      <div className="page-container">
        <img
          src={article.image}
          alt={`${article.category} concept illustration`}
          width="1200"
          height="900"
          className="aspect-[2] w-full rounded-[20px] object-cover"
        />
      </div>
      <article className="py-20 md:py-24">
        <div className="mx-auto max-w-[700px] px-6">
          <p className="border-b border-ink/15 pb-8 text-[20px] leading-[1.7] tracking-[-.025em]">
            {article.opening}
          </p>
          {article.sections.map((section, i) => (
            <section key={section.title} className="mt-12">
              <span className="mb-4 block text-[10px] text-ink/65">0{i + 1} /</span>
              <h2 className="text-[clamp(27px,3vw,36px)] font-medium leading-tight tracking-[-.045em]">
                {section.title}
              </h2>
              <p className="mt-5 text-[15px] leading-[1.95] text-ink/65">{section.text}</p>
            </section>
          ))}
          <div className="mt-14 border-t border-ink/15 pt-8">
            <Eyebrow className="mb-5">Keep the conversation going</Eyebrow>
            <p className="text-[15px] leading-7 text-ink/65">
              Have a challenge you’re exploring? A thoughtful conversation can be a useful next
              step.
            </p>
            <TextLink to="/contact" className="mt-5">
              Talk about your project
            </TextLink>
          </div>
        </div>
      </article>
      <section className="section-space border-t border-ink/10">
        <div className="page-container">
          <Eyebrow className="mb-10">A little more to explore</Eyebrow>
          <div className="grid gap-7 md:grid-cols-2">
            {articles
              .filter((item) => item.slug !== slug)
              .map((item) => (
                <ArticleCard key={item.slug} article={item} />
              ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
