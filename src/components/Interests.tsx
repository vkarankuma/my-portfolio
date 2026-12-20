import type { ComponentType } from 'react';
import {
  ArrowUpRight,
  Bot,
  Brain,
  Code,
  FlaskConical,
  GitPullRequest,
  HeartPulse,
  Leaf,
  Network,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal } from './Reveal';

const INTEREST_ICONS: ComponentType<{ className?: string }>[] = [
  Brain,
  Bot,
  Code,
  Network,
  GitPullRequest,
  FlaskConical,
  HeartPulse,
  Leaf,
];

export function Interests() {
  const { heading, items } = portfolioData.interests;

  const handleScrollToTarget = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="interests"
      aria-labelledby="interests-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] px-5 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs tabular-nums text-[#8B5CF6]">06</p>
            <h2
              id="interests-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-3 text-[15px] text-[#9CA3AF]">
              Select a topic to jump directly to the related section or project.
            </p>
          </div>
        </Reveal>

        {/* Sleek interactive glowing pill chips */}
        <Reveal delayMs={90}>
          <div className="mt-10 flex flex-wrap items-center gap-3.5 sm:gap-4">
            {items.map((interest, idx) => {
              const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
              const isCyan = idx % 2 === 1;

              return (
                <a
                  key={interest.label}
                  href={`#${interest.targetId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollToTarget(interest.targetId);
                  }}
                  title={interest.targetHint}
                  aria-label={`${interest.label} — ${interest.targetHint}`}
                  className={`group relative inline-flex min-h-[48px] items-center gap-3 rounded-full border border-white/[0.1] bg-[#111827]/75 px-5 py-2.5 text-[14px] font-medium text-[#E5E7EB] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:text-[14.5px] ${
                    isCyan
                      ? 'hover:border-[#22D3EE]/50 hover:bg-[#0D1F2D]/90 hover:shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)]'
                      : 'hover:border-[#8B5CF6]/55 hover:bg-[#19132E]/90 hover:shadow-[0_0_24px_-6px_rgba(139,92,246,0.48)]'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-[#080B12]/90 transition-colors duration-200 ${
                      isCyan
                        ? 'text-[#22D3EE]/85 group-hover:border-[#22D3EE]/35 group-hover:text-[#22D3EE]'
                        : 'text-[#A78BFA]/90 group-hover:border-[#8B5CF6]/40 group-hover:text-[#C4B5FD]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>

                  <span>{interest.label}</span>

                  <ArrowUpRight
                    className={`h-3.5 w-3.5 shrink-0 text-[#9CA3AF]/70 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isCyan ? 'group-hover:text-[#22D3EE]' : 'group-hover:text-[#C4B5FD]'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
