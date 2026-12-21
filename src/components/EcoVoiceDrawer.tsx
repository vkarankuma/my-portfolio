import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, Layers, Mic, ShieldAlert, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { BrowserMockup } from './BrowserMockup';
import { EcoVoiceActions } from './EcoVoiceActions';
import { LightboxModal, type LightboxItem } from './LightboxModal';
import { TechLogo, resolveTechKey } from './TechLogo';

interface EcoVoiceDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function EcoVoiceDrawer({ open, onClose }: EcoVoiceDrawerProps) {
  const details = portfolioData.ecoVoiceDetails;
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  useEffect(() => {
    if (!open) {
      setLightboxItem(null);
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !lightboxItem) {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, lightboxItem]);

  return (
    <>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={onClose}
              className="fixed inset-0 bg-[#05070D]/80 backdrop-blur-sm"
            />

            {/* Slide-Over Panel */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="ecovoice-drawer-heading"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-full max-w-3xl flex-col border-l border-white/[0.1] bg-[#0B0F1A] shadow-[-24px_0_80px_-20px_rgba(0,0,0,0.9)]"
            >
              {/* Subtle ambient emerald and violet corner illumination */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 12% 8%, rgba(16, 185, 129, 0.08), transparent 40%), radial-gradient(circle at 90% 92%, rgba(139, 92, 246, 0.09), transparent 44%)',
                }}
              />

              {/* Sticky Drawer Header */}
              <div className="relative flex shrink-0 items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0D1220]/90 px-5 py-4 backdrop-blur-md sm:px-7">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono tabular-nums text-[#22D3EE]">Project 01</span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span className="text-[#9CA3AF]">{details.category}</span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span className="font-medium text-emerald-400">{details.label}</span>
                  </div>
                  <h2
                    id="ecovoice-drawer-heading"
                    className="mt-1 truncate font-display text-lg font-semibold tracking-tight text-[#F5F7FA] sm:text-xl"
                  >
                    {details.heading}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close EcoVoice project overview"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] bg-[#080B12]/70 text-[#D1D5DB] transition-colors hover:border-[#22D3EE]/45 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Drawer Content */}
              <div className="relative flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-8">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.34, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  {/* Subtitle & Description */}
                  <div>
                    <p className="text-sm font-medium text-[#22D3EE]">{details.subtitle}</p>
                    <p className="mt-3 text-[15.5px] leading-[1.75] text-[#E5E7EB]">
                      {details.description}
                    </p>
                    <EcoVoiceActions className="mt-5" showOverviewButton={false} />
                  </div>

                  {/* Minimal Device Mockup Frame for EcoVoice Voice Screenshot (Image 2) */}
                  <div className="pt-1">
                    <BrowserMockup
                      src={details.imageSrc}
                      alt={details.imageAlt}
                      label="ecovoice · voice interface"
                      width={1413}
                      height={877}
                      aspectClass="aspect-[1413/877]"
                      stageBg="bg-[#F3FAF6]"
                      caption={`${details.imageCaption} — Click to zoom`}
                      accent="emerald"
                      onInspect={() =>
                        setLightboxItem({
                          title: 'EcoVoice – Voice Interface',
                          subtitle: details.imageCaption,
                          src: details.imageSrc,
                          alt: details.imageAlt,
                          stageBg: 'bg-[#F3FAF6]',
                        })
                      }
                    />
                  </div>

                  {/* Problem */}
                  <div className="rounded-xl border border-white/[0.08] bg-[#111827]/70 p-5 sm:p-6">
                    <div className="flex items-center gap-2.5">
                      <ShieldAlert className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <h3 className="font-display text-base font-semibold text-[#F5F7FA]">
                        Problem
                      </h3>
                    </div>
                    <p className="mt-2.5 text-[14.5px] leading-[1.72] text-[#9CA3AF]">
                      {details.problemStatement}
                    </p>
                  </div>

                  {/* Key Features & My Contribution */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/[0.08] bg-[#111827]/70 p-5">
                      <div className="flex items-center gap-2.5">
                        <Mic className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                        <h3 className="font-display text-base font-semibold text-[#F5F7FA]">
                          Key Features
                        </h3>
                      </div>
                      <ul className="mt-3.5 space-y-2.5 text-[14px] leading-relaxed text-[#9CA3AF]">
                        {details.keyFeatures.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/80"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-white/[0.08] bg-[#111827]/70 p-5">
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                        <h3 className="font-display text-base font-semibold text-[#F5F7FA]">
                          My Contribution
                        </h3>
                      </div>
                      <ul className="mt-3.5 space-y-2.5 text-[14px] leading-relaxed text-[#9CA3AF]">
                        {details.contributions.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5CF6]/85"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Project Technology Stack */}
                  <div className="rounded-xl border border-white/[0.08] bg-[#111827]/70 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <Layers className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                        <h3 className="font-display text-base font-semibold text-[#F5F7FA]">
                          Project Technology Stack
                        </h3>
                      </div>
                      <span className="text-xs text-[#9CA3AF]">
                        Used in the EcoVoice application
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {details.techStack.map((tech) => {
                        const techKey = resolveTechKey(tech);
                        return (
                          <div
                            key={tech}
                            className="group/tech flex items-center gap-3 rounded-lg border border-white/[0.08] bg-[#080B12]/80 px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/[0.2]"
                          >
                            {techKey && (
                              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-[#111827] transition-transform duration-200 group-hover/tech:scale-105">
                                <TechLogo tech={techKey} className="h-6 w-6" />
                              </span>
                            )}
                            <span className="text-[13.5px] font-medium leading-tight text-[#E5E7EB]">
                              {tech}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    <p className="mt-4 text-[12.5px] leading-relaxed text-[#9CA3AF]">
                      {details.stackDisclaimer}
                    </p>
                  </div>

                  {/* Development Approach */}
                  <div className="rounded-xl border border-white/[0.08] bg-[#0D1220]/85 p-5">
                    <div className="flex items-start gap-3">
                      <Info
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/90"
                        aria-hidden="true"
                      />
                      <div>
                        <h3 className="font-display text-sm font-semibold text-[#F5F7FA]">
                          Development Approach
                        </h3>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-[#D1D5DB]">
                          {details.developmentApproach}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Nested Zoomable Lightbox for EcoVoice Voice Interface screenshot */}
      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
