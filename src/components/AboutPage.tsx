import type { ComponentType } from 'react';
import {
  ArrowLeft,
  Bot,
  Brain,
  Code,
  Compass,
  FlaskConical,
  GitPullRequest,
  GraduationCap,
  HeartPulse,
  Network,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal } from './Reveal';
import { TechLogo } from './TechLogo';

interface AboutPageProps {
  onBackHome: () => void;
}

const INTEREST_ICONS: ComponentType<{ className?: string }>[] = [
  Brain,
  Bot,
  Code,
  Network,
  GitPullRequest,
  FlaskConical,
  HeartPulse,
];

export function AboutPage({ onBackHome }: AboutPageProps) {
  const { paragraphs, education } = portfolioData.about;
  const {
    heading,
    eyebrow,
    subtitle,
    interestsHeading,
    interests,
    learningHeading,
    learningItems,
  } = portfolioData.aboutPage;

  return (
    <div className="relative pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pt-32">
      {/* Subtle hero ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 0%, rgba(139, 92, 246, 0.14), transparent 70%), radial-gradient(ellipse 50% 45% at 75% 20%, rgba(34, 211, 238, 0.08), transparent 65%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Back link */}
        <Reveal>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="group inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#9CA3AF] transition-colors duration-200 hover:text-[#F5F7FA]"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Back to Home</span>
          </a>
        </Reveal>

        {/* Hero Heading */}
        <Reveal delayMs={60}>
          <header className="mt-8 max-w-3xl border-b border-white/[0.08] pb-12">
            <p className="font-mono text-xs tracking-[0.14em] text-[#22D3EE]">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.4rem,4.8vw,3.9rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#F5F7FA]">
              {heading}
            </h1>
            <p className="mt-5 max-w-[62ch] text-base leading-[1.72] text-[#9CA3AF] sm:text-[17px]">
              {subtitle}
            </p>
          </header>
        </Reveal>

        {/* Full Biography + Education Card */}
        <section
          aria-label="Biography and education"
          className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14"
        >
          <div className="space-y-5 lg:col-span-7">
            {paragraphs.map((paragraph, index) => (
              <Reveal key={index} delayMs={index * 55}>
                <p
                  className={`max-w-[66ch] leading-[1.82] ${
                    index === 0
                      ? 'text-base text-[#E5E7EB] sm:text-[17.5px]'
                      : 'text-[15.5px] text-[#9CA3AF]'
                  }`}
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-5">
            <Reveal delayMs={120} variant="scale">
              <aside
                aria-labelledby="about-education-heading"
                className="rounded-xl border border-white/[0.08] bg-[#111827]/75 p-7 transition-colors duration-300 hover:border-[#8B5CF6]/35 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0D1220] text-[#22D3EE]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2
                        id="about-education-heading"
                        className="font-display text-lg font-semibold text-[#F5F7FA]"
                      >
                        Education
                      </h2>
                      <p className="text-xs text-[#9CA3AF]">{education.status}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#22D3EE]">
                    Class of {education.expectedGraduation}
                  </span>
                </div>

                <div className="relative mt-6 pl-6">
                  <span
                    aria-hidden="true"
                    className="absolute left-[5px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-[#8B5CF6] via-[#22D3EE]/50 to-white/10"
                  />

                  <div className="space-y-6">
                    <div className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-6 top-1.5 h-[11px] w-[11px] rounded-full border-2 border-[#8B5CF6] bg-[#080B12]"
                      />
                      <p className="text-xs font-medium text-[#9CA3AF]">Institution</p>
                      <p className="mt-1 font-display text-[17px] font-medium leading-snug text-[#F5F7FA]">
                        {education.institution}
                      </p>
                    </div>

                    <div className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[22px] top-2 h-[7px] w-[7px] rounded-full bg-white/30"
                      />
                      <p className="text-xs font-medium text-[#9CA3AF]">Degree</p>
                      <p className="mt-1 text-[15px] text-[#E5E7EB]">{education.degree}</p>
                    </div>

                    <div className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[22px] top-2 h-[7px] w-[7px] rounded-full bg-white/30"
                      />
                      <p className="text-xs font-medium text-[#9CA3AF]">Branch</p>
                      <p className="mt-1 text-[15px] leading-relaxed text-[#E5E7EB]">
                        {education.branch}
                      </p>
                    </div>

                    <div className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[22px] top-2 h-[7px] w-[7px] rounded-full bg-[#22D3EE]"
                      />
                      <p className="text-xs font-medium text-[#9CA3AF]">Expected Graduation</p>
                      <p className="mt-1 font-mono text-sm tabular-nums text-[#F5F7FA]">
                        {education.expectedGraduation}
                      </p>
                    </div>
                  </div>
                </div>
              </aside>
            </Reveal>
          </div>
        </section>

        {/* Areas of Interest */}
        <section
          aria-labelledby="about-interests-heading"
          className="mt-20 border-t border-white/[0.08] pt-16"
        >
          <Reveal>
            <div className="max-w-2xl">
              <p className="font-mono text-xs tabular-nums text-[#8B5CF6]">01</p>
              <h2
                id="about-interests-heading"
                className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F5F7FA] sm:text-3xl"
              >
                {interestsHeading}
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {interests.map((interest, idx) => {
              const Icon = INTEREST_ICONS[idx % INTEREST_ICONS.length];
              const isCyan = idx % 2 === 1;
              return (
                <Reveal key={interest} delayMs={idx * 45}>
                  <div
                    className={`group flex h-full items-start gap-4 rounded-xl border border-white/[0.08] bg-[#111827]/70 p-6 transition-all duration-300 hover:-translate-y-0.5 ${
                      isCyan ? 'hover:border-[#22D3EE]/35' : 'hover:border-[#8B5CF6]/35'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0D1220] text-[#9CA3AF] transition-colors duration-200 ${
                        isCyan ? 'group-hover:text-[#22D3EE]' : 'group-hover:text-[#8B5CF6]'
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <p className="pt-1.5 font-display text-[15.5px] font-medium leading-snug text-[#E5E7EB] transition-colors duration-200 group-hover:text-white">
                      {interest}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Current Learning Journey */}
        <section
          aria-labelledby="about-learning-heading"
          className="mt-20 border-t border-white/[0.08] pt-16"
        >
          <Reveal>
            <div className="flex items-start justify-between gap-6">
              <div className="max-w-2xl">
                <p className="font-mono text-xs tabular-nums text-[#8B5CF6]">02</p>
                <h2
                  id="about-learning-heading"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F5F7FA] sm:text-3xl"
                >
                  {learningHeading}
                </h2>
              </div>
              <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0D1220] text-[#22D3EE] sm:flex">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
          </Reveal>

          <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {learningItems.map((item, idx) => {
              const lower = item.toLowerCase();
              const hasPythonJava = lower.includes('python') && lower.includes('java');
              return (
                <Reveal key={item} delayMs={idx * 50}>
                  <li className="group flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0D1220]/75 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/[0.18]">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-medium tabular-nums text-[#22D3EE]">
                        0{idx + 1}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-[1px] flex-1 bg-white/[0.08] transition-colors duration-300 group-hover:bg-gradient-to-r group-hover:from-[#8B5CF6]/60 group-hover:to-[#22D3EE]/30"
                      />
                      {hasPythonJava && (
                        <span className="inline-flex items-center gap-1.5">
                          <TechLogo tech="python" className="h-4 w-4" />
                          <TechLogo tech="java" className="h-4 w-4" />
                        </span>
                      )}
                    </div>
                    <p className="mt-5 text-[15px] leading-relaxed text-[#E5E7EB]">{item}</p>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </section>

        {/* Bottom navigation action */}
        <Reveal delayMs={100}>
          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-10">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-lg border border-white/[0.14] bg-[#0D1220] px-6 py-3 text-sm font-medium text-[#F5F7FA] transition-all duration-200 hover:border-white/30 hover:bg-[#111827] active:scale-[0.98]"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>Return to Portfolio</span>
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
