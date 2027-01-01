
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from '@/components/AppLink.jsx';
import { ArrowUpRight, X } from 'lucide-react';
import { navigation } from '../data';
import { Logo, BrandMark } from './ui';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  const panel = useRef(null);
  const menuButton = useRef(null);
  const timer = useRef(null);

  const { pathname } = useLocation();

  const close = () => {
    if (closing) return;

    setClosing(true);

    clearTimeout(timer.current);

    timer.current = setTimeout(() => {
      setOpen(false);
      setClosing(false);
      menuButton.current?.focus();
    }, 240);
  };

  // Header scroll and theme detection
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = document.querySelectorAll('[data-theme="dark"]');
      let onDark = false;

      sections.forEach((section) => {
        const { top, bottom } = section.getBoundingClientRect();

        if (top <= 60 && bottom > 60) {
          onDark = true;
        }
      });

      setDark(onDark);
    };

    onScroll();

    window.addEventListener('scroll', onScroll, {
      passive: true,
    });

    const refresh = setTimeout(onScroll, 400);

    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(refresh);
    };
  }, [pathname]);

  // Clear menu timer on unmount
  useEffect(() => {
    return () => {
      clearTimeout(timer.current);
    };
  }, []);

  // Notify other components when menu opens or closes
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent('stackflora-menu', {
        detail: { open },
      })
    );
  }, [open]);

  // Lock body scroll and manage keyboard focus
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const previousOverflowX = document.body.style.overflowX;

    document.body.style.overflow = 'hidden';
    document.body.style.overflowX = 'clip';

    panel.current?.querySelector('a')?.focus();

    const handleKey = (event) => {
      if (event.key === 'Escape') {
        close();
      }

      if (event.key !== 'Tab') return;

      const focusable = panel.current?.querySelectorAll(
        'a[href], button:not([disabled])'
      );

      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === first
      ) {
        event.preventDefault();
        last.focus();
      }

      if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.overflowX = previousOverflowX;

      document.removeEventListener('keydown', handleKey);
    };
  }, [open, closing]);

  return (
    <>
      {/* HEADER */}

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-ink/5 bg-cream/95 backdrop-blur-xl'
            : 'border-transparent'
        } ${
          dark && !scrolled
            ? 'text-white'
            : dark && scrolled
              ? 'bg-ink/95 text-white'
              : 'text-ink'
        }`}
      >
        <div className="page-container flex h-[76px] items-center justify-between sm:h-[84px] md:h-[98px]">

          <Logo
            className={dark ? '[&_.fill-cream]:fill-ink' : ''}
          />

          <div className="flex items-center gap-3 md:gap-7">

            <Link
              to="/contact"
              className="group hidden items-center gap-5 rounded-full border border-current/35 px-5 py-3 text-[12px] font-semibold transition-all duration-300 hover:bg-ink hover:text-white sm:inline-flex md:gap-7 md:px-6"
            >
              Let’s Talk

              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <button
              ref={menuButton}
              type="button"
              onClick={() => {
                if (open) {
                  close();
                } else {
                  setOpen(true);
                }
              }}
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="main-navigation"
              className="group flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-current/25 transition-transform hover:rotate-6 sm:h-12 sm:w-12"
            >
              <span className="h-[1.5px] w-[18px] bg-current transition-transform group-hover:w-[22px]" />
              <span className="h-[1.5px] w-[18px] bg-current transition-transform group-hover:w-[22px]" />
            </button>

          </div>
        </div>
      </header>

      {/* NAVIGATION OVERLAY */}

      {open && (
        <div
          id="main-navigation"
          ref={panel}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Main navigation"
          className={`menu-overlay fixed inset-0 z-[100] overflow-x-clip overflow-y-auto bg-ink text-white ${
            closing ? 'menu-closing' : ''
          }`}
          style={{
            maxWidth: '100vw',
            overscrollBehaviorX: 'none',
          }}
        >

          {/* BACKGROUND GLOW */}

          <div className="pointer-events-none absolute -bottom-64 right-[-100px] h-[750px] w-[750px] rounded-full bg-[radial-gradient(ellipse,rgba(155,113,208,.3),transparent_65%)]" />

          <div className="page-container relative flex min-h-svh flex-col">

            {/* MENU HEADER */}

            <div className="flex h-[76px] shrink-0 items-center justify-between sm:h-[84px] md:h-[98px]">

              <Logo light />

              <button
                type="button"
                onClick={close}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-ink sm:h-12 sm:w-12"
              >
                <X size={20} />
              </button>

            </div>

            {/* MENU CONTENT */}

            <div className="grid flex-1 items-center gap-10 py-8 sm:gap-12 sm:py-10 lg:grid-cols-[1.6fr_1fr]">

              {/* NAVIGATION LINKS */}

              <nav
                aria-label="Main"
                className="flex flex-col"
              >
                {navigation.map(([name, path], index) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={close}
                    aria-current={
                      pathname === path ? 'page' : undefined
                    }
                    className="menu-link group flex items-center justify-between border-b border-white/15 py-3 text-[clamp(32px,5.5vw,76px)] font-medium leading-[1.1] tracking-[-.055em] transition-colors hover:text-[#d5c2ef] sm:py-2.5"
                    style={{
                      '--link-delay': `${index * 40}ms`,
                    }}
                  >

                    <span>
                      <span className="mr-3 align-middle text-[10px] tracking-normal text-white/65 sm:mr-6">
                        0{index + 1}
                      </span>

                      {name}
                    </span>

                    <ArrowUpRight
                      size={28}
                      strokeWidth={1}
                      className="ml-3 shrink-0 opacity-30 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100 sm:h-8 sm:w-8"
                    />

                  </Link>
                ))}
              </nav>

              {/* BRAND INFORMATION */}

              <div className="lg:pl-20">

                <BrandMark
                  className="mb-7 h-20 w-20 text-[#d5c2ef] sm:mb-10 sm:h-24 sm:w-24 [&_.fill-cream]:fill-ink"
                />

                <p className="max-w-[260px] text-2xl leading-snug tracking-tight">
                  A little different.
                  <br />
                  By design.
                </p>

                <p className="mt-5 max-w-60 text-[13px] leading-6 text-white/65 sm:mt-7">
                  Strategy, creative design, modern technology,
                  and a shared ambition to do good work.
                </p>

                {/* CONTACT AND APPLY BUTTONS */}

                <div className="mt-8 flex flex-col items-start gap-4 sm:mt-9 sm:gap-5">

                  <Link
                    to="/contact"
                    onClick={close}
                    className="group inline-flex w-full max-w-[290px] items-center justify-between gap-5 rounded-xl border border-white/25 bg-white/[0.06] px-5 py-4 text-[13px] font-semibold tracking-wide text-white transition-all duration-300 hover:border-white/60 hover:bg-white/15 sm:w-auto sm:min-w-[260px]"
                  >
                    <span>Start a Conversation</span>

                    <ArrowUpRight
                      size={19}
                      className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    to="/careers"
                    onClick={close}
                    className="group inline-flex w-full max-w-[290px] items-center justify-between gap-5 rounded-xl border border-[#d5c2ef]/40 bg-[#d5c2ef]/10 px-5 py-4 text-[13px] font-bold tracking-wide text-[#e6d8ff] transition-all duration-300 hover:border-[#d5c2ef] hover:bg-[#d5c2ef]/20 sm:w-auto sm:min-w-[260px]"
                  >
                    <span>Apply for Opportunities</span>

                    <ArrowUpRight
                      size={19}
                      className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </Link>

                </div>

              </div>

            </div>

            {/* MENU FOOTER */}

            <div className="flex flex-col justify-between gap-3 border-t border-white/15 py-6 text-[9px] tracking-[.12em] text-white/65 sm:flex-row sm:gap-4 sm:py-7 sm:text-[10px] sm:tracking-[.15em]">

              <span>
                DIGITAL EXPERIENCES. CREATIVE THINKING.
              </span>

              <span>
                INDEPENDENT BY NATURE. CONNECTED BY DESIGN.
              </span>

            </div>

          </div>
        </div>
      )}
    </>
  );
}
