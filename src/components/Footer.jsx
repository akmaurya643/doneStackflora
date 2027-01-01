
import { useEffect, useRef, useState } from 'react';
import { Link } from '@/components/AppLink.jsx';
import {
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF,
  FaXTwitter,
  FaPinterestP,
  FaEnvelope,
  FaPhone,
  FaArrowUp,
  FaArrowUpRightFromSquare,
} from 'react-icons/fa6';
import { FaRegPaperPlane } from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Logo, Eyebrow } from './ui';
import { navigation, services, siteConfig } from '../data';

gsap.registerPlugin(ScrollTrigger);

const socialIcons = {
  Instagram: FaInstagram,
  LinkedIn: FaLinkedinIn,
  Facebook: FaFacebookF,
  X: FaXTwitter,
  'X (Twitter)': FaXTwitter,
  Pinterest: FaPinterestP,
};

function SocialLink({ name, url }) {
  const Icon = socialIcons[name];

  if (!url) {
    return (
      <span className="group flex items-center gap-3 text-sm text-slate-500">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border bg-white/3">
          {Icon ? <Icon /> : <FaArrowUpRightFromSquare />}
        </span>
        {name}
        <span className="text-xs">Coming soon</span>
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit StackFlora on ${name}`}
      className="social-link group flex w-fit items-center gap-3 text-sm text-slate-300 transition-colors duration-300 hover:text-cyan-300"
    >
      <span className="social-icon flex h-9 w-9 items-center justify-center rounded-full border border-cyan-300/20 bg-[#07152b] text-base text-cyan-200 transition-all duration-300 group-hover:border-fuchsia-400/70 group-hover:bg-fuchsia-500/15 group-hover:text-white">
        {Icon ? <Icon /> : <FaArrowUpRightFromSquare />}
      </span>
      <span>{name}</span>
      <FaArrowUpRightFromSquare className="text-[10px] opacity-40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
    </a>
  );
}

function FooterColumn({ title, children }) {
  return (
    <div className="footer-column">
      <h3 className="mb-5 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-100">
        {title}
      </h3>
      <div className="mb-6 h-[3px] w-10 rounded-full bg-linear-to-r from-cyan-400 via-blue-500 to-fuchsia-500" />
      {children}
    </div>
  );
}

export default function Footer() {
  const footerRef = useRef(null);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const root = footerRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-cta',
        { autoAlpha: 0, y: 45 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.footer-cta',
            start: 'top 88%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        '.footer-column, .footer-brand',
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.footer-links',
            start: 'top 90%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        '.footer-wordmark',
        { autoAlpha: 0, y: 35 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.footer-wordmark',
            start: 'top 95%',
            once: true,
          },
        },
      );

      gsap.to('.footer-orb-one', {
        y: -18,
        x: 12,
        duration: 4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      gsap.to('.footer-orb-two', {
        y: 16,
        x: -10,
        duration: 5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const subscribe = (event) => {
    event.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    const subject = 'STACKFLORA updates by email';
    const body = `Please add this address to the STACKFLORA updates mailing list: ${email.trim()}\n\nI understand this request is sent only if I review and send this email.`;
    window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubscribed(true);
  };

  const socialEntries = Object.entries(siteConfig.social || {});

  return (
    <footer
      ref={footerRef}
      id="site-footer"
      data-theme="dark"
      className="relative isolate overflow-hidden bg-[#090611] pb-5 pt-12 text-white sm:pt-16 lg:pt-20"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="footer-orb-one absolute -left-40 bottom-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[110px]" />
        <div className="footer-orb-two absolute -right-32 top-40 h-96 w-96 rounded-full bg-violet-600/15 blur-[120px]" />
        <div className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 bg-linear-to-r from-transparent via-cyan-400/50 to-transparent" />
        <div className="absolute inset-0 opacity-[0.035] [background-image:linear-linear(rgba(255,255,255,.5)_1px,transparent_1px),linear-linear(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] bg-size-[48px_48px]" />
      </div>

      <div className="page-container">
        {/* CTA panel */}
        <section className="footer-cta relative mb-14 overflow-hidden rounded-[25px] border border-cyan-300/30 bg-linear-to-br from-[#062033] via-[#07102a] to-[#180b39] p-6 shadow-[0_0_55px_rgba(0,149,255,0.09)] sm:mb-20 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-32 border-cyan-400/15 blur-[1px]" />
          <div className="pointer-events-none absolute -bottom-32 right-20 h-64 w-64 rounded-full border-35 border-fuchsia-500/15" />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_auto_0.8fr] lg:gap-10">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-[11px] font-medium text-cyan-100">
                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-300" />
                Let&apos;s Build Something Great
              </span>

              <h2 className="mt-5 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">
                Ready to grow your business
                <br className="hidden sm:block" /> with{' '}
                <span className="bg-linear-to-r from-cyan-300 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent">
                  StackFlora?
                </span>
              </h2>

              <p className="mt-4 max-w-md text-sm leading-7 text-blue-100/80">
                Get in touch with our team and let’s turn your ideas into digital success.
              </p>
            </div>

            <Link
              to="/contact"
              className="group inline-flex min-h-12 items-center justify-center gap-4 rounded-full bg-linear-to-r from-cyan-400 via-blue-500 to-fuchsia-500 px-6 py-4 text-sm font-semibold text-[#020611] shadow-[0_0_28px_rgba(0,200,255,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_42px_rgba(168,85,247,0.35)]"
            >
              Start Your Project
              <FaArrowUpRightFromSquare className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

            <div className="space-y-4 border-t border-white/10 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {[
                ['Digital Marketing', '/services/growth-marketing'],
                ['Website Development', '/services/web-design-development'],
                ['SEO, AEO & GEO', '/services/growth-marketing'],
                ['E-commerce Design', '/services/web-design-development'],
              ].map(([label, path]) => (
                <Link
                  key={label}
                  to={path}
                  className="group flex items-center gap-3 text-sm text-blue-100/90 transition-colors hover:text-cyan-300"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-400/50 text-cyan-300 transition-all group-hover:border-fuchsia-400 group-hover:bg-fuchsia-500/10">
                    <FaArrowUpRightFromSquare size={12} />
                  </span>
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Footer columns */}
        <div className="footer-links grid gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1fr_1fr] lg:gap-8 lg:pb-16">
          <div className="footer-brand">
            <Logo light />

            <p className="mt-6 max-w-[260px] text-sm leading-7 text-slate-300">
              Digital experiences.
              <br />
              Creative thinking.
              <br />
              Measurable growth.
            </p>

            {/* <div className="mt-6 flex flex-wrap gap-3"> */}
              {/* {socialEntries.map(([name, url]) => (
                <SocialLink key={name} name={name} url={url} />
              ))}
            </div> */}

            <Link
              to="/contact"
              className="group mt-7 flex max-w-[300px] items-center justify-between gap-4 rounded-2xl border border-cyan-400/25 bg-linear-to-r from-cyan-400/8 to-violet-500/8 p-4 transition-all duration-300 hover:border-fuchsia-400/60 hover:shadow-[0_0_30px_rgba(0,200,255,0.09)]"
            >
              <span>
                <span className="flex items-center gap-2 text-xs text-slate-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  Let&apos;s create something amazing
                </span>
                <span className="mt-3 block text-sm font-medium text-white">
                  Start Your Project
                </span>
              </span>
              <FaArrowUpRightFromSquare className="shrink-0 text-cyan-300 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>

          <FooterColumn title="Explore">
            <nav aria-label="Footer navigation" className="flex flex-col items-start gap-3.5">
              {navigation.map(([name, path]) => (
                <Link
                  key={`${name}-${path}`}
                  to={path}
                  className="group flex items-center gap-2 text-sm text-slate-300 transition-colors hover:text-cyan-300"
                >
                  {name}
                  <span className="text-xs opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100">
                    →
                  </span>
                </Link>
              ))}
            </nav>
          </FooterColumn>

          <FooterColumn title="What We Do">
            <div className="flex flex-col items-start gap-3.5">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="text-sm text-slate-300 transition-colors hover:text-cyan-300"
                >
                  {service.shortTitle}
                </Link>
              ))}
              {[
                ['SEO', '/services/growth-marketing'],
                ['Google Ads', '/services/growth-marketing'],
                ['Performance Marketing', '/services/growth-marketing'],
              ].map(([name, path]) => (
                <Link
                  key={name}
                  to={path}
                  className="text-sm text-slate-300 transition-colors hover:text-cyan-300"
                >
                  {name}
                </Link>
              ))}
            </div>
          </FooterColumn>

          <FooterColumn title="Technologies">
            <div className="flex flex-col items-start gap-3.5">
              {[
                'React.js',
                'Next.js',
                'Node.js',
                'MEAN Stack',
                'WordPress',
                'Shopify',
                'Web Development',
                'UI/UX Design',
                'API Integration',
              ].map((technology) => (
                <span key={technology} className="text-sm text-slate-300">
                  {technology}
                </span>
              ))}
            </div>
          </FooterColumn>

          <div className="footer-column">
            <FooterColumn title="Say Hello">
              <p className="max-w-60 text-sm leading-6 text-slate-300">
                A good idea is a good place to start. Let’s talk about yours.
              </p>

              {siteConfig.email && (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-5 flex items-start gap-3 break-all text-sm text-cyan-300 transition-colors hover:text-fuchsia-300"
                >
                  <FaEnvelope className="mt-1 shrink-0" />
                  {siteConfig.email}
                </a>
              )}

              {siteConfig.phone && (
                <a
                  href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`}
                  className="mt-4 flex items-center gap-3 text-sm text-slate-300 transition-colors hover:text-cyan-300"
                >
                  <FaPhone className="shrink-0 text-cyan-300" />
                  {siteConfig.phone}
                </a>
              )}
            </FooterColumn>

            <div className="mt-9">
              <h3 className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-100">
                Stay Connected
              </h3>
              <div className="mb-5 h-[3px] w-10 rounded-full bg-linear-to-r from-cyan-400 to-fuchsia-500" />

              <div className="t-6 flex flex-wrap gap-3">
                {socialEntries.map(([name, url]) => (
                  <SocialLink key={`connected-${name}`} name={name} url={url} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <section className="grid gap-6 border-b border-white/10 py-8 md:grid-cols-[1fr_1fr] md:items-center">
          <div>
            <Eyebrow className="text-cyan-300">A little inspiration, occasionally</Eyebrow>
            <h3 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl">
              Good ideas deserve an inbox.
            </h3>
          </div>

          <div>
            {subscribed ? (
              <div role="status" className="rounded-xl border border-emerald-300/25 bg-emerald-300/6 p-4">
                <p className="flex items-center gap-2 text-sm text-emerald-200">
                  <FaRegPaperPlane />
                  Email draft prepared.
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-400">
                  Your email app should open with a request. Review and send it to subscribe; nothing is added to a list until STACKFLORA receives your email.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubscribed(false);
                    setEmail('');
                  }}
                  className="mt-3 text-xs text-cyan-300 underline underline-offset-4"
                >
                  Try another email
                </button>
              </div>
            ) : (
              <form onSubmit={subscribe} noValidate>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address for newsletter
                </label>
                
<div className="flex items-center gap-3 border-b border-white/25 pb-3 transition-colors focus-within:border-cyan-300">
  <input
    id="newsletter-email"
    type="email"
    value={email}
    onChange={(event) => {
      setEmail(event.target.value);
      setError('');
    }}
    placeholder="Your email address"
    autoComplete="email"
    aria-invalid={Boolean(error)}
    aria-describedby={error ? 'newsletter-error' : 'newsletter-note'}
    className="w-full min-w-0 appearance-none border-0 bg-transparent py-3 text-sm text-white outline-none ring-0 shadow-none focus:border-0 focus:outline-none focus:ring-0 focus:shadow-none  focus-visible:ring-0 placeholder:text-slate-500"
  />

  <button
    type="submit"
    className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-cyan-300 transition-colors hover:text-fuchsia-300"
  >
    Subscribe <FaArrowUpRightFromSquare />
  </button>
</div>


                {error && (
                  <p id="newsletter-error" role="alert" className="mt-2 text-xs text-rose-300">
                    {error}
                  </p>
                )}

                <p id="newsletter-note" className="mt-3 text-[11px] leading-5 text-slate-500">
                  Opens an email draft; your address is not sent until you press Send.{' '}
                  <Link to="/privacy" className="text-slate-300 underline underline-offset-2">
                    Privacy policy
                  </Link>
                </p>
              </form>
            )}
          </div>
        </section>

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-5 py-7 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} STACKFLORA. All rights reserved.</p>

          <nav aria-label="Legal links" className="flex flex-wrap gap-x-5 gap-y-3">
            <Link to="/privacy" className="transition-colors hover:text-cyan-300">
              Privacy Policy
            </Link>
            <Link to="/#faqs" className="transition-colors hover:text-cyan-300">
              FAQs
            </Link>
            <Link to="/terms" className="transition-colors hover:text-cyan-300">
              Website Terms
            </Link>
            <Link to="/contact" className="transition-colors hover:text-cyan-300">
              Contact
            </Link>
          </nav>

          <a
            href="#site-footer"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 transition-colors hover:text-cyan-300"
          >
            Back to top <FaArrowUp />
          </a>
        </div>

        {/* Oversized brand wordmark */}
        <div className="footer-wordmark relative overflow-hidden border-t border-white/[0.07] pt-8 text-center">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap bg-linear-to-r from-violet-700/45 via-cyan-500/40 to-blue-700/45 bg-clip-text text-[clamp(42px,12.2vw,180px)] font-black leading-[0.9] tracking-[-0.085em] text-transparent"
          >
            STACKFLORA
            <sup className="ml-1 align-top text-[0.18em] tracking-normal">®</sup>
          </p>
          <p className="mt-5 text-[10px] uppercase tracking-[0.28em] text-slate-600">
            Digital experiences. Creative thinking. Measurable growth.
          </p>
        </div>
      </div>
    </footer>
  );
}
