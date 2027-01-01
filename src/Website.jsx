import { useEffect, useLayoutEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services, { ServiceDetail } from './pages/Services';
import Work from './pages/Work';
import ProjectDetail from './pages/ProjectDetail';
import About from './pages/About';
import Team from './pages/Team';
import Insights from './pages/Insights';
import Article from './pages/Article';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';
import { getPageSeo } from './seo';
import Careers from './pages/Careers';

gsap.registerPlugin(ScrollTrigger);

// A single scroll and reveal setup, shared by the complete site.
function ScrollAndMotion() {
  const { pathname, hash, key } = useLocation();
  const lenis = useRef(null);
  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionPreference.matches) return;
    const smooth = new Lenis({ duration: 1.05, smoothWheel: true, anchors: false });
    lenis.current = smooth;
    smooth.on('scroll', ScrollTrigger.update);
    const tick = (time) => smooth.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const handleMenu = (event) => {
      if (event.detail?.open) smooth.stop();
      else smooth.start();
    };
    const handleMotionChange = (event) => {
      if (event.matches || document.body.style.overflow === 'hidden') smooth.stop();
      else smooth.start();
    };
    motionPreference.addEventListener('change', handleMotionChange);
    window.addEventListener('stackflora-menu', handleMenu);
    return () => {
      gsap.ticker.remove(tick);
      smooth.destroy();
      lenis.current = null;
      motionPreference.removeEventListener('change', handleMotionChange);
      window.removeEventListener('stackflora-menu', handleMenu);
    };
  }, []);

  useLayoutEffect(() => {
    const metadata = getPageSeo(pathname);
    const title = metadata.title;
    document.title = title;
    const setMeta = (selector, attribute, value) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        if (selector.startsWith('meta[property='))
          element.setAttribute('property', selector.match(/\[(?:property|name)="([^"]+)"\]/)?.[1] || '');
        else element.setAttribute('name', selector.match(/\[(?:property|name)="([^"]+)"\]/)?.[1] || '');
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };
    setMeta('meta[name="description"]', 'content', metadata.description);
    setMeta('meta[name="robots"]', 'content', metadata.robots);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', metadata.description);
    setMeta('meta[property="og:url"]', 'content', metadata.canonical);
    setMeta('meta[property="og:type"]', 'content', metadata.kind === 'article' ? 'article' : 'website');
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', metadata.description);
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = metadata.canonical;
    const frame = requestAnimationFrame(() => {
      const target = hash ? document.getElementById(hash.slice(1)) : 0;
      if (lenis.current)
        lenis.current.scrollTo(target || 0, {
          immediate: true,
          offset: target ? -112 : 0,
          force: true,
        });
      else if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const context = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 25,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 92%', once: true },
        });
      });
    });
    return () => context.revert();
  }, [pathname]);
  return null;
}

export function WebsiteContent() {
  return (
    <>
      <a
        href="#main-content"
        className="fixed left-5 top-[-100px] z-200 rounded-full bg-ink px-6 py-3 text-sm text-white focus:top-4"
      >
        Skip to content
      </a>
      <ScrollAndMotion />
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<ProjectDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<Article />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Legal />} />
          <Route path="/terms" element={<Legal />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <WebsiteContent />
    </BrowserRouter>
  );
}
