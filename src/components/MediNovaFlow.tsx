import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, Ambulance, ArrowRight, Building2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const STEP_ICONS = [Activity, Building2, Ambulance];
const EASE = [0.16, 1, 0.3, 1] as const;

export function MediNovaFlow() {
  const steps = portfolioData.projects.mediNovaFlow;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex];

  return (
    <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#080B12]/80 p-3.5 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <span className="font-mono text-[11px] tracking-wide text-[#9CA3AF]">
          Concept Flow
        </span>
        <span className="text-[11px] text-[#9CA3AF]/80">
          Hover or click a step
        </span>
      </div>

      {/* 3-step horizontal flow */}
      <div
        role="group"
        aria-label="MediNova emergency coordination concept flow"
        className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center"
      >
        {steps.map((step, idx) => {
          const Icon = STEP_ICONS[idx % STEP_ICONS.length];
          const isActive = idx === activeIndex;

          return (
            <div key={step.id} className="flex flex-1 items-center gap-2">
              <button
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`group/step relative flex min-h-[42px] w-full flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-2.5 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                  isActive
                    ? 'border-[#22D3EE]/55 bg-[#0D1E2E] text-[#F5F7FA] shadow-[0_0_18px_-6px_rgba(34,211,238,0.45)]'
                    : 'border-white/[0.08] bg-[#0D1220]/70 text-[#9CA3AF] hover:border-white/20 hover:text-[#E5E7EB]'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                    isActive ? 'text-[#22D3EE]' : 'text-[#9CA3AF] group-hover/step:text-[#22D3EE]'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{step.label}</span>
              </button>

              {idx < steps.length - 1 && (
                <ArrowRight
                  className={`hidden h-3.5 w-3.5 shrink-0 transition-colors sm:block ${
                    idx === activeIndex ? 'text-[#22D3EE]' : 'text-white/25'
                  }`}
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Smoothly revealed 1-line challenge description */}
      <div className="mt-3 min-h-[42px] border-t border-white/[0.06] pt-3">
        <AnimatePresence mode="wait">
          <motion.p
            key={activeStep.id}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="text-xs leading-relaxed text-[#D1D5DB] sm:text-[13px]"
          >
            <span className="font-semibold text-[#22D3EE]">{activeStep.label}:</span>{' '}
            {activeStep.challenge}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
