import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { HeroBot } from './HeroBot';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const HEADLINES = portfolioData.hero.rotatingHeadlines;
const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUpVariant = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: EASE },
});

export function Hero() {
  const [headlineIndex, setHeadlineIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % HEADLINES.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-between px-5 pt-28 pb-10 sm:px-8 sm:pt-32 lg:px-10 lg:pt-36"
    >
      <div className="mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
        {/* Left Column: Staggered Framer Motion Entrance */}
        <div className="flex flex-col items-start">
          {/* Availability indicator shown inline on screens below xl where navbar hides it */}
          <motion.div {...fadeUpVariant(0.15)} className="mb-6 flex items-center gap-2 xl:hidden">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-availability-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400/75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-xs font-medium text-[#9CA3AF]">
              {portfolioData.availability}
            </span>
          </motion.div>

          <motion.p
            {...fadeUpVariant(0.2)}
            className="mb-4 font-mono text-xs font-medium tracking-[0.2em] text-[#22D3EE]"
          >
            {portfolioData.hero.eyebrow}
          </motion.p>

          <motion.h1
            {...fadeUpVariant(0.28)}
            className="font-display text-[clamp(2.6rem,5.2vw,4.55rem)] leading-[1.06] font-bold tracking-[-0.03em] text-[#F5F7FA]"
          >
            Karan{' '}
            <span className="bg-gradient-to-r from-[#F5F7FA] via-[#E9E4FF] to-[#C4B5FD] bg-clip-text text-transparent">
              Vishwakarma
            </span>
          </motion.h1>

          {/* Smooth cycling role tag with AnimatePresence */}
          <motion.div
            {...fadeUpVariant(0.36)}
            className="relative mt-5 h-9 w-full overflow-hidden sm:h-10"
            aria-live="polite"
            aria-atomic="true"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={HEADLINES[headlineIndex]}
                initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -16, filter: 'blur(4px)' }}
                transition={{ duration: 0.42, ease: EASE }}
                className="absolute inset-x-0 top-0 flex h-full items-center whitespace-nowrap font-display text-lg font-medium tracking-tight text-[#9CA3AF] sm:text-2xl"
              >
                <span
                  className="mr-3 inline-block h-[1px] w-6 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]"
                  aria-hidden="true"
                />
                <span className="bg-gradient-to-r from-[#F5F7FA] to-[#C4B5FD] bg-clip-text text-transparent">
                  {HEADLINES[headlineIndex]}
                </span>
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p
            {...fadeUpVariant(0.44)}
            className="mt-7 max-w-[56ch] text-[15.5px] leading-[1.72] text-[#9CA3AF] sm:text-base"
          >
            {portfolioData.hero.introduction}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div {...fadeUpVariant(0.52)} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={portfolioData.hero.primaryCta.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('projects');
              }}
              className="group inline-flex min-h-[46px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg bg-[#8B5CF6] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#7C3AED] hover:shadow-[0_12px_30px_-10px_rgba(139,92,246,0.65)] active:scale-[0.98]"
            >
              <span>{portfolioData.hero.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href={portfolioData.hero.secondaryCta.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('contact');
              }}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-white/[0.12] bg-[#0D1220]/70 px-6 py-3 text-sm font-medium text-[#F5F7FA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#22D3EE]/45 hover:bg-[#111827] active:scale-[0.98]"
            >
              {portfolioData.hero.secondaryCta.label}
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            {...fadeUpVariant(0.6)}
            className="mt-10 flex items-center gap-6 text-sm text-[#9CA3AF]"
          >
            <a
              href={portfolioData.contact.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline group inline-flex items-center gap-2 py-1 transition-colors duration-200 hover:text-[#F5F7FA]"
              aria-label="Visit Karan Vishwakarma on GitHub (opens in a new tab)"
            >
              <GitHubIcon className="h-[18px] w-[18px] transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span>GitHub</span>
            </a>

            <span aria-hidden="true" className="h-3.5 w-[1px] bg-white/[0.12]" />

            <a
              href={portfolioData.contact.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline group inline-flex items-center gap-2 py-1 transition-colors duration-200 hover:text-[#F5F7FA]"
              aria-label="Visit Karan Vishwakarma on LinkedIn (opens in a new tab)"
            >
              <LinkedInIcon className="h-[18px] w-[18px] transition-transform duration-200 group-hover:-translate-y-0.5" />
              <span>LinkedIn</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Interactive Animated Minimalist AI Robot */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.72, delay: 0.3, ease: EASE }}
          className="relative flex items-center justify-center pt-4 lg:pt-0"
        >
          <HeroBot />
        </motion.div>
      </div>

      {/* Subtle Scroll-Down Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.72, ease: EASE }}
        className="mx-auto mt-10 flex w-full max-w-7xl justify-center lg:mt-6"
      >
        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('projects');
          }}
          aria-label="Scroll down to Featured Projects section"
          className="group flex flex-col items-center gap-2.5 text-[11px] font-medium tracking-[0.18em] text-[#9CA3AF]/80 transition-colors duration-200 hover:text-[#F5F7FA]"
        >
          <span>Scroll</span>
          <span className="relative h-8 w-[1px] overflow-hidden bg-white/[0.14]" aria-hidden="true">
            <span className="animate-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent via-[#22D3EE] to-transparent" />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
