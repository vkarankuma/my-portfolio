import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { AboutPage } from './components/AboutPage';
import { AmbientBackground } from './components/AmbientBackground';
import { Contact } from './components/Contact';
import { CursorSpotlight } from './components/CursorSpotlight';
import { EcoVoiceDrawer } from './components/EcoVoiceDrawer';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Interests } from './components/Interests';
import { LearningJourney } from './components/LearningJourney';
import { Navbar } from './components/Navbar';
import { PageLoader } from './components/PageLoader';
import { Projects } from './components/Projects';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Skills } from './components/Skills';
import { ROUTE_SEO, getStructuredDataForRoute, type AppRoute } from './data/seo';

function getRouteFromLocation(): AppRoute {
  if (typeof window === 'undefined') return 'home';
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  return pathname === '/about' ? 'about' : 'home';
}

function upsertMetaTag(selector: string, attrs: Record<string, string>, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    for (const [key, val] of Object.entries(attrs)) {
      tag.setAttribute(key, val);
    }
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

interface AppProps {
  initialRoute?: AppRoute;
  isPrerendered?: boolean;
}

export function App({ initialRoute, isPrerendered }: AppProps) {
  const [route, setRoute] = useState<AppRoute>(() => initialRoute ?? getRouteFromLocation());
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);
  const [ecoVoiceOpen, setEcoVoiceOpen] = useState(false);
  const skipLoader =
    isPrerendered ??
    (typeof document !== 'undefined' && document.documentElement.dataset.prerendered === 'true');

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = getRouteFromLocation();
      setRoute(nextRoute);
      if (nextRoute === 'about') {
        setEcoVoiceOpen(false);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const seo = ROUTE_SEO[route];
    document.title = seo.title;

    upsertMetaTag('meta[name="description"]', { name: 'description' }, seo.description);
    upsertMetaTag('meta[property="og:type"]', { property: 'og:type' }, seo.ogType);
    upsertMetaTag('meta[property="og:url"]', { property: 'og:url' }, seo.canonicalUrl);
    upsertMetaTag('meta[property="og:title"]', { property: 'og:title' }, seo.title);
    upsertMetaTag(
      'meta[property="og:description"]',
      { property: 'og:description' },
      seo.description
    );
    upsertMetaTag('meta[name="twitter:title"]', { name: 'twitter:title' }, seo.title);
    upsertMetaTag(
      'meta[name="twitter:description"]',
      { name: 'twitter:description' },
      seo.description
    );

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', seo.canonicalUrl);

    const ldScript = document.getElementById('structured-data');
    if (ldScript) {
      ldScript.textContent = JSON.stringify(getStructuredDataForRoute(route));
    }
  }, [route]);

  useEffect(() => {
    if (route === 'home') {
      const targetId = pendingSectionId || window.location.hash.replace('#', '') || null;
      if (pendingSectionId) {
        setPendingSectionId(null);
      }
      if (targetId) {
        const timer = window.setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
        return () => window.clearTimeout(timer);
      }
    }
  }, [route, pendingSectionId]);

  const navigateToAbout = useCallback(() => {
    setEcoVoiceOpen(false);
    if (window.location.pathname !== '/about') {
      window.history.pushState({ route: 'about' }, '', '/about');
    }
    setRoute('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToHomeSection = useCallback(
    (sectionId: string) => {
      setEcoVoiceOpen(false);
      const hash = sectionId === 'home' ? '' : `#${sectionId}`;
      const targetUrl = `/${hash}`;

      if (route !== 'home') {
        window.history.pushState({ route: 'home' }, '', targetUrl);
        setRoute('home');
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          setPendingSectionId(sectionId);
        }
        return;
      }

      if (sectionId === 'home') {
        if (window.location.hash) {
          window.history.replaceState({ route: 'home' }, '', '/');
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const target = document.getElementById(sectionId);
      if (target) {
        window.history.replaceState({ route: 'home' }, '', targetUrl);
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [route]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080B12] text-[#F5F7FA]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-md focus:bg-[#8B5CF6] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <PageLoader skip={skipLoader} />
        <ScrollProgressBar />
        <AmbientBackground />
        <CursorSpotlight />
        <Navbar currentRoute={route} onNavigateSection={navigateToHomeSection} />

        <main id="main-content" className="relative z-10">
          {route === 'about' ? (
            <AboutPage onBackHome={() => navigateToHomeSection('home')} />
          ) : (
            <>
              <Hero />
              <Projects onOpenEcoVoice={() => setEcoVoiceOpen(true)} />
              <Experience />
              <Skills />
              <About onReadMore={navigateToAbout} />
              <LearningJourney />
              <Interests />
              <Contact />
            </>
          )}
        </main>

        <div className="relative z-10">
          <Footer onNavigateSection={navigateToHomeSection} />
        </div>

        <EcoVoiceDrawer open={ecoVoiceOpen} onClose={() => setEcoVoiceOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
