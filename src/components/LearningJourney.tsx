import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal } from './Reveal';
import { TechLogo, resolveTechKey } from './TechLogo';

const EASE = [0.16, 1, 0.3, 1] as const;

export function LearningJourney() {
  const { heading, subtitle, introduction, imageSrc, imageAlt, goals } =
    portfolioData.learningJourney;
  const [imgError, setImgError] = useState(false);
  const [expandedStep, setExpandedStep] = useState<string | null>('01');

  const toggleStep = (stepNumber: string) => {
    setExpandedStep((prev) => (prev === stepNumber ? null : stepNumber));
  };

  return (
    <section
      id="learning-journey"
      aria-labelledby="learning-journey-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#0D1220]/40 px-5 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Balanced Two-Column Intro */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.78fr)] lg:gap-12">
          <Reveal className="max-w-2xl">
            <p className="font-mono text-xs tabular-nums text-[#8B5CF6]">05</p>
            <h2
              id="learning-journey-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#9CA3AF] sm:text-base">
              {subtitle}
            </p>
            <p className="mt-5 max-w-[56ch] text-[15px] leading-[1.72] text-[#D1D5DB]">
              {introduction}
            </p>
          </Reveal>

          <Reveal delayMs={100} variant="scale">
            <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#080B12]">
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                {!imgError ? (
                  <img
                    src={imageSrc}
                    alt={imageAlt}
                    width={1376}
                    height={768}
                    loading="lazy"
                    decoding="async"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#080B12] via-[#111827] to-[#0D1220]" />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B12]/60 via-transparent to-transparent"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Interactive Expandable Roadmap (01–06) */}
        <div className="relative mt-14">
          {/* Continuous vertical timeline spine */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 bottom-4 left-[19px] hidden w-[1px] bg-gradient-to-b from-[#22D3EE]/55 via-[#8B5CF6]/45 to-white/[0.08] sm:block"
          />

          <ol className="space-y-4">
            {goals.map((goal, idx) => {
              const isOpen = expandedStep === goal.number;
              const panelId = `roadmap-panel-${goal.number}`;
              const headerId = `roadmap-trigger-${goal.number}`;

              return (
                <Reveal key={goal.number} delayMs={idx * 50}>
                  <li className="relative sm:pl-14">
                    {/* Numbered roadmap node on the timeline spine */}
                    <button
                      type="button"
                      onClick={() => toggleStep(goal.number)}
                      aria-label={`Toggle step ${goal.number}: ${goal.title}`}
                      className={`absolute top-5 left-0 hidden h-10 w-10 items-center justify-center rounded-full border font-mono text-xs font-medium tabular-nums transition-all duration-300 sm:flex ${
                        isOpen
                          ? 'border-[#22D3EE]/70 bg-[#0D1928] text-[#22D3EE] shadow-[0_0_20px_-4px_rgba(34,211,238,0.5)]'
                          : 'border-white/[0.12] bg-[#080B12] text-[#9CA3AF] hover:border-[#8B5CF6]/55 hover:text-[#F5F7FA]'
                      }`}
                    >
                      {goal.number}
                    </button>

                    <div
                      className={`overflow-hidden rounded-xl border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? 'border-[#22D3EE]/35 bg-[#111827]/85 shadow-[0_18px_40px_-28px_rgba(34,211,238,0.35)]'
                          : 'border-white/[0.08] bg-[#080B12]/75 hover:border-white/[0.18]'
                      }`}
                    >
                      <button
                        id={headerId}
                        type="button"
                        onClick={() => toggleStep(goal.number)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#22D3EE] sm:px-6"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <span
                            className={`font-mono text-xs font-medium tabular-nums sm:hidden ${
                              isOpen ? 'text-[#22D3EE]' : 'text-[#8B5CF6]'
                            }`}
                          >
                            {goal.number}
                          </span>
                          <div className="min-w-0">
                            <h3 className="font-display text-lg font-semibold tracking-tight text-[#F5F7FA]">
                              {goal.title}
                            </h3>
                            {!isOpen && (
                              <p className="mt-0.5 truncate text-sm text-[#9CA3AF]">
                                {goal.description}
                              </p>
                            )}
                          </div>
                        </div>

                        <span className="flex shrink-0 items-center gap-3">
                          {goal.number === '01' && (
                            <span className="hidden items-center gap-1.5 sm:inline-flex">
                              <TechLogo tech="python" className="h-4 w-4" />
                              <TechLogo tech="java" className="h-4 w-4" />
                            </span>
                          )}
                          <ChevronDown
                            className={`h-4 w-4 text-[#9CA3AF] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                              isOpen ? 'rotate-180 text-[#22D3EE]' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={headerId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-white/[0.07] px-5 pt-4 pb-6 sm:px-6">
                              <p className="max-w-[65ch] text-[15px] leading-[1.72] text-[#D1D5DB]">
                                {goal.description}
                              </p>

                              {goal.focusAreas.length > 0 && (
                                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#9CA3AF]">
                                  {goal.focusAreas.map((area, areaIdx) => {
                                    const techKey = resolveTechKey(area);
                                    return (
                                      <span
                                        key={area}
                                        className="inline-flex items-center gap-2"
                                      >
                                        {techKey && (
                                          <TechLogo tech={techKey} className="h-4 w-4 shrink-0" />
                                        )}
                                        <span className="font-medium text-[#E5E7EB]">{area}</span>
                                        {areaIdx < goal.focusAreas.length - 1 && (
                                          <span aria-hidden="true" className="text-white/25">
                                            ·
                                          </span>
                                        )}
                                      </span>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
