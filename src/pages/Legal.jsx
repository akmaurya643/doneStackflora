import { useLocation } from 'react-router-dom';
import { Link } from '@/components/AppLink.jsx';
import { PageIntro, Eyebrow } from '../components/ui';
import { siteConfig } from '../data';

export default function Legal() {
  const privacy = useLocation().pathname === '/privacy';
  return (
    <>
      <PageIntro
        label={privacy ? 'Privacy / Plain language, by design' : 'Website terms / Information for visitors'}
        title={privacy ? 'A little clarity on privacy.' : 'Using this website.'}
        description={
          privacy
            ? 'This notice describes the forms, analytics, advertising scripts, and external services currently used by this website.'
            : 'These terms summarize use of the STACKFLORA website. Any paid project requires a separate written agreement covering its scope and responsibilities.'
        }
      />
      <section className="pb-24">
        <div className="mx-auto max-w-[760px] px-6">
          <div className="rounded-[18px] bg-[#eeede7] p-7 text-[12px] leading-7 text-ink/65">
            {privacy
              ? 'This website loads Google Tag Manager, Google Analytics 4, and Meta Pixel scripts. It also requests the Manrope font from Google Fonts. The current frontend does not include a cookie consent or preference control. Review the configured services and applicable privacy requirements before production use.'
              : 'This website shares information about STACKFLORA’s services, original concept work, and insights. Information on the site does not by itself create a client relationship or project agreement.'}
          </div>
          <div className="mt-12 space-y-10">
            {(privacy
              ? [
                  [
                    'Your form information',
                    'The project inquiry form validates entries in your browser and can create a text brief on your device; it does not submit the form to a website server. The career enquiry form prepares an email draft in your email app. Nothing is sent until you review and send that message. Attachments must be added to the email manually.',
                  ],
                  [
                    'Newsletter and preferences',
                    'The updates form prepares an email draft to STACKFLORA. Your address is not transmitted by the website form; it reaches STACKFLORA only if you review and send the email. The site does not provide an unsubscribe or preference-management page.',
                  ],
                  [
                    'External fonts and assets',
                    'The website may request fonts from Google Fonts when a local font is not available. Your browser may share standard connection information with the font provider. All main graphics are original local assets. A production site should self-host its fonts or update this policy to reflect that service.',
                  ],
                  [
                    'Tracking and advertising',
                    'The page source loads Google Tag Manager (GTM-TQXDCGSP), Google Analytics 4 (G-2RXFNQHHVM), and Meta Pixel (1780276253233725). These scripts are loaded automatically; this frontend does not provide a consent banner or tracking preference setting. Check the active container configuration and update this notice if those integrations change.',
                  ],
                  [
                    'Configurable contact and social details',
                    'Contact details and social links are configured in the site content. Following an email, telephone, or social link opens the corresponding external application or service. Information shared there is handled by that service and the recipient.',
                  ],
                  [
                    'Your questions',
                    `For questions about this notice, contact ${siteConfig.email}.`,
                  ],
                ]
              : [
                  [
                    'Purpose of this website',
                    'The website provides information about STACKFLORA, its services, and ways to make an enquiry. Content may be updated as the business and its services change.',
                  ],
                  [
                    'Original concept projects',
                    'Portfolio examples are clearly labeled as self-initiated concepts. They are not commissioned client work and do not imply client relationships, sponsorships, partnerships, or verified outcomes.',
                  ],
                  [
                    'Third-party trademarks',
                    'Portfolio pieces identified as concepts are self-initiated explorations, not commissioned client projects or evidence of measured client results. Third-party names and marks belong to their respective owners; their appearance does not imply endorsement or affiliation.',
                  ],
                  [
                    'Enquiries and project agreements',
                    'The project enquiry form prepares a local brief and does not transmit it to a server. The careers and email updates forms prepare email drafts; you must review and send them. A project begins only after STACKFLORA and the customer agree its scope, fees, timing, and responsibilities in writing.',
                  ],
                  [
                    'External services',
                    'The website uses third-party fonts, analytics, and advertising scripts as described in the privacy notice. External websites and services are governed by their own terms and privacy practices.',
                  ],
                  [
                    'Questions',
                    `For questions about these website terms, contact ${siteConfig.email}. These terms do not replace a separately signed service agreement.`,
                  ],
                ]
            ).map(([title, text]) => (
              <section key={title}>
                <h2 className="text-[25px] font-medium tracking-[-.04em]">{title}</h2>
                <p className="mt-4 text-[14px] leading-[1.9] text-ink/65">{text}</p>
              </section>
            ))}
          </div>
          <Link
            to="/contact"
            className="mt-12 inline-block rounded-full bg-ink px-7 py-3.5 text-[12px] text-white"
          >
            Explore the contact experience ↗
          </Link>
        </div>
      </section>
    </>
  );
}
