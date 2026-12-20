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

type AppRoute = 'home' | 'about';

function getRouteFromLocation(): AppRoute {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  return pathname === '/about' ? 'about' : 'home';
}

export function App() {
  const [route, setRoute] = useState<AppRoute>(() => getRouteFromLocation());
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);
  const [ecoVoiceOpen, setEcoVoiceOpen] = useState(false);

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
    document.title =
      route === 'about'
        ? 'More About Me — Karan Vishwakarma'
        : 'Karan Vishwakarma — Developer Portfolio';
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

        <PageLoader />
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
