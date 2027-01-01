import { PageIntro, Eyebrow } from '../components/ui';
import ContactForm from '../components/ContactForm';
import FAQ from '../components/FAQ';
import { siteConfig } from '../data';

export default function Contact() {
  return (
    <>
      <PageIntro
        label="Let’s start something good"
        title={
          <>
            A good idea deserves
            <br />a good conversation.
          </>
        }
        description="Tell us what you’re thinking. A new brand, a better website, a bigger ambition—let’s find the next thoughtful step together."
      >
        <a
          href="#contact-form"
          className="rounded-full border border-ink/20 px-6 py-3 text-[12px] hover:bg-ink hover:text-white"
        >
          Share your idea ↓
        </a>
      </PageIntro>
      <ContactForm compact />
      <section className="section-space">
        <div className="page-container">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <Eyebrow className="mb-5">A clear starting point</Eyebrow>
              <h2 className="text-3xl font-medium tracking-[-.04em]">
                A little context.
                <br />A lot of possibility.
              </h2>
            </div>
            <div>
              <h3 className="text-[14px] font-medium">What happens next?</h3>
              <p className="mt-4 text-[13px] leading-7 text-ink/65">
                The form prepares a project brief in your browser. Download it and email it to
                STACKFLORA when you are ready; details are not sent automatically.
              </p>
            </div>
            <div>
              <h3 className="text-[14px] font-medium">Prefer a direct conversation?</h3>
              {siteConfig.email ? (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-4 block break-all text-[13px] underline underline-offset-4"
                >
                  {siteConfig.email}
                </a>
              ) : (
                <p className="mt-4 text-[13px] leading-7 text-ink/65">
                  An official business email and phone number will be added here when supplied. No
                  Direct email details are not configured on this site.
                </p>
              )}
              {siteConfig.phone && (
                <a
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
                  className="mt-3 block text-[13px]"
                >
                  {siteConfig.phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
      <FAQ />
    </>
  );
}
