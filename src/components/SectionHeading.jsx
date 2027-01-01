import { Eyebrow } from './ui';

export default function SectionHeading({ label, title, description, children, className = '' }) {
  return (
    <div
      className={`mb-12 flex flex-col justify-between gap-7 md:mb-16 md:flex-row md:items-end ${className}`}
      data-reveal
    >
      <div>
        <Eyebrow className="mb-6">{label}</Eyebrow>
        <h2 className="max-w-[850px] text-[clamp(42px,5.4vw,78px)] font-medium leading-[1.05] tracking-[-.065em]">
          {title}
        </h2>
        {description && (
          <p className="mt-6 max-w-[570px] text-[16px] leading-relaxed text-current/65">
            {description}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}
