import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/components/AppLink.jsx';
import { PageIntro } from '../components/ui';
import ContactCTA from '../components/ContactCTA';
import { formatPostDate, sortedTeamPosts } from '../teamPosts.js';

export function PostCard({ post, priority = false }) {
  return (
    <article className="group" data-reveal>
      <Link to={`/blog/${post.slug}`} className="block">
        <div
          className="relative aspect-[1.45] overflow-hidden rounded-2xl"
          style={{ background: '#e7e4de' }}
        >
          <img
            src={post.image}
            alt={post.imageAlt}
            width="1200"
            height="800"
            loading={priority ? 'eager' : 'lazy'}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[8px] font-medium tracking-widest">
            STACKFLORA TEAM
          </span>
        </div>
        <div className="mt-5 flex items-center justify-between text-[9px] font-medium uppercase tracking-[.1em] text-ink/65">
          <span>{post.category}</span>
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
        </div>
        <h3 className="mt-4 text-[26px] font-medium leading-[1.2] tracking-[-.045em] transition-colors group-hover:text-[#76618c]">
          {post.title}
        </h3>
        <p className="mt-3 text-[13px] leading-[1.7] text-ink/65">{post.excerpt}</p>
        <p className="mt-4 text-[11px] text-ink/65">
          By <span className="font-semibold text-ink">{post.author}</span> · {post.role}
        </p>
        <span className="mt-5 inline-flex items-center gap-4 border-b border-ink/20 pb-1 text-[12px] font-semibold">
          Read Post{' '}
          <ArrowUpRight
            size={15}
            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </Link>
    </article>
  );
}

export default function Blog() {
  return (
    <>
      <PageIntro
        label="Blog / From the STACKFLORA team"
        title={
          <>
            Stories from
            <br />
            the people behind it.
          </>
        }
        description="Updates, lessons and moments shared by the STACKFLORA team, each with a photo and a few words from the person who lived it."
      />
      <section className="pb-24">
        <div className="page-container">
          <div className="mb-10 flex items-center justify-between border-y border-ink/15 py-6">
            <span className="text-[11px] text-ink/65">Latest from the team</span>
            <span aria-live="polite" className="text-[10px] text-ink/65">
              {sortedTeamPosts.length} {sortedTeamPosts.length === 1 ? 'POST' : 'POSTS'}
            </span>
          </div>
          <div className="grid gap-x-7 gap-y-14 md:grid-cols-3">
            {sortedTeamPosts.map((post, index) => (
              <PostCard post={post} key={post.slug} priority={index === 0} />
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
