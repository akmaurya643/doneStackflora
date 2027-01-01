import { useParams } from 'react-router-dom';
import { Link } from '@/components/AppLink.jsx';
import { ArrowLeft } from 'lucide-react';
import { Eyebrow, TextLink } from '../components/ui';
import ContactCTA from '../components/ContactCTA';
import NotFound from './NotFound';
import { PostCard } from './Blog';
import { formatPostDate, sortedTeamPosts } from '../teamPosts.js';

export default function BlogPost() {
  const { slug } = useParams();
  const post = sortedTeamPosts.find((item) => item.slug === slug);
  if (!post) return <NotFound />;
  const more = sortedTeamPosts.filter((item) => item.slug !== slug).slice(0, 2);
  return (
    <>
      <section className="pb-14 pt-36 md:pt-48">
        <div className="page-container">
          <Link to="/blog" className="mb-12 inline-flex items-center gap-3 text-[11px] text-ink/65">
            <ArrowLeft size={15} />
            Back to blog
          </Link>
          <div className="max-w-[980px]">
            <Eyebrow className="mb-8">
              {post.category} / STACKFLORA TEAM / {formatPostDate(post.date)}
            </Eyebrow>
            <h1 className="text-[clamp(44px,6.9vw,98px)] font-medium leading-[1.06] tracking-[-.065em]">
              {post.title}
            </h1>
            <p className="mt-7 max-w-[680px] text-[17px] leading-[1.8] text-ink/65">
              {post.excerpt}
            </p>
            <p className="mt-6 text-[12px] text-ink/65">
              By <span className="font-semibold text-ink">{post.author}</span> · {post.role} ·{' '}
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            </p>
          </div>
        </div>
      </section>
      <div className="page-container">
        <img
          src={post.image}
          alt={post.imageAlt}
          width="1200"
          height="800"
          className="aspect-[2] w-full rounded-[20px] object-cover"
        />
      </div>
      <article className="py-20 md:py-24">
        <div className="mx-auto max-w-[700px] px-6">
          {post.body.map((paragraph, index) => (
            <p
              key={index}
              className={
                index === 0
                  ? 'border-b border-ink/15 pb-8 text-[20px] leading-[1.7] tracking-[-.025em]'
                  : 'mt-8 text-[15px] leading-[1.95] text-ink/65'
              }
            >
              {paragraph}
            </p>
          ))}
          <div className="mt-14 border-t border-ink/15 pt-8">
            <Eyebrow className="mb-5">Work with the team</Eyebrow>
            <p className="text-[15px] leading-7 text-ink/65">
              Have a website, SEO or marketing project in mind? Tell us about it.
            </p>
            <TextLink to="/contact" className="mt-5">
              Talk about your project
            </TextLink>
          </div>
        </div>
      </article>
      {more.length > 0 && (
        <section className="section-space border-t border-ink/10">
          <div className="page-container">
            <Eyebrow className="mb-10">More from the team</Eyebrow>
            <div className="grid gap-7 md:grid-cols-2">
              {more.map((item) => (
                <PostCard key={item.slug} post={item} />
              ))}
            </div>
          </div>
        </section>
      )}
      <ContactCTA />
    </>
  );
}
