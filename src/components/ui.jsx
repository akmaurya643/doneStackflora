import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from '@/components/AppLink.jsx';

export function BrandMark({ className = '', ...props }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true" {...props}>
      <g fill="currentColor" transform="translate(24 24)">
        <ellipse rx="5.6" ry="22" />
        <ellipse rx="5.6" ry="22" transform="rotate(60)" />
        <ellipse rx="5.6" ry="22" transform="rotate(120)" />
      </g>
      <circle cx="24" cy="24" r="4.8" className="fill-cream" />
    </svg>
  );
}

export function Logo({ className = '', light = false }) {
  return (
    <Link
      to="/"
      aria-label="STACKFLORA home"
      className={`inline-flex shrink-0 items-center gap-2.5 ${className}`}
    >
      <BrandMark className={`h-8 w-8 ${light ? '[&_.fill-cream]:fill-ink' : ''}`} />
      <span className="text-[23px] font-extrabold tracking-[-1.1px]">
        STACKFLORA<span className="ml-0.5 align-top text-[9px] leading-3">✳</span>
      </span>
    </Link>
  );
}

export function Button({ to, children, variant = 'dark', arrow = true, className = '', ...props }) {
  const styles = `group inline-flex min-h-[51px] items-center justify-center gap-8 rounded-full px-7 py-3.5 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500 disabled:pointer-events-none disabled:opacity-40 ${variant === 'dark' ? 'bg-ink text-white hover:bg-[#363438]' : variant === 'light' ? 'bg-cream text-ink hover:bg-white' : 'border border-current/25 bg-transparent hover:bg-ink/5'} ${className}`;
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowUpRight
          size={17}
          strokeWidth={1.7}
          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  );
  return to ? (
    <Link to={to} className={styles} {...props}>
      {content}
    </Link>
  ) : (
    <button type="button" className={styles} {...props}>
      {content}
    </button>
  );
}

export function TextLink({ to, children, className = '' }) {
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-5 text-[14px] font-semibold ${className}`}
    >
      <span className="border-b border-current/30 pb-1 transition-colors group-hover:border-current">
        {children}
      </span>
      <ArrowUpRight
        size={19}
        className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
      />
    </Link>
  );
}

export function Eyebrow({ children, className = '' }) {
  return (
    <p
      className={`flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.18em] ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </p>
  );
}

export function ArrowButton({
  direction = 'next',
  label,
  onClick,
  disabled = false,
  light = false,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label || (direction === 'next' ? 'Next' : 'Previous')}
      className={`flex h-12 w-12 items-center justify-center rounded-full border transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-30 ${light ? 'border-white/25 text-white hover:bg-white hover:text-ink' : 'border-ink/20 hover:bg-ink hover:text-white'}`}
    >
      <ArrowRight
        size={20}
        strokeWidth={1.5}
        className={direction === 'previous' ? 'rotate-180' : ''}
      />
    </button>
  );
}

export function PageIntro({ label, title, description, children, dark = false }) {
  return (
    <section
      className={`relative overflow-hidden pb-20 pt-44 md:pb-28 md:pt-56 ${dark ? 'bg-ink text-white' : 'bg-cream'}`}
    >
      <div className="page-container relative z-10">
        <Eyebrow>{label}</Eyebrow>
        <h1 className="mt-10 max-w-[1100px] text-[clamp(52px,7.6vw,112px)] font-medium leading-[1.03] tracking-[-.075em]">
          {title}
        </h1>
        <div className="mt-9 flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <p
            className={`max-w-[570px] text-[17px] leading-relaxed ${dark ? 'text-white/75' : 'text-ink/65'}`}
          >
            {description}
          </p>
          {children}
        </div>
      </div>
    </section>
  );
}
