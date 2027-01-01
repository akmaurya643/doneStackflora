import { useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '../data';
import { Eyebrow, TextLink } from './ui';

export default function FAQ({ standalone = false }) {
  const [open, setOpen] = useState(0);
  return (
    <section
      id="faqs"
      className={`scroll-mt-28 border-t border-ink/10 ${standalone ? 'pb-24' : 'section-space'}`}
    >
      <div className="page-container">
        <div className="grid gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-20">
          <div data-reveal>
            <Eyebrow className="mb-7">A few good questions</Eyebrow>
            <h2 className="text-[clamp(40px,4.8vw,69px)] font-medium leading-[1.05] tracking-[-.065em]">
              Good to know.
              <br />
              Even better to ask.
            </h2>
            <p className="mt-6 max-w-[290px] text-[14px] leading-relaxed text-ink/65">
              A little clarity before we begin. Have something else on your mind?
            </p>
            <TextLink to="/contact" className="mt-6">
              Let’s have a conversation
            </TextLink>
          </div>
          <div className="border-t border-ink/20">
            {faqs.map((faq, index) => (
              <div key={faq.question} className="border-b border-ink/20" data-reveal>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(open === index ? null : index)}
                    id={`faq-question-${index}`}
                    aria-expanded={open === index}
                    aria-controls={`faq-answer-${index}`}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-[15px] font-medium leading-relaxed md:py-7"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/15 transition-transform duration-300 ${open === index ? 'rotate-45 bg-ink text-white' : ''}`}
                    >
                      <Plus size={14} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  aria-hidden={open !== index}
                  className={`grid transition-[grid-template-rows] duration-300 ${open === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[530px] pb-6 pr-10 text-[13px] leading-[1.85] text-ink/65">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
