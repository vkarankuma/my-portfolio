import { ArrowRight, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Reveal } from './Reveal';

interface AboutProps {
  onReadMore: () => void;
}

export function About({ onReadMore }: AboutProps) {
  const { heading, subtitle, shortParagraphs, readMoreLabel, education } = portfolioData.about;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] px-5 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs tabular-nums text-[#8B5CF6]">04</p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#9CA3AF] sm:text-base">
              {subtitle}
            </p>
          </div>
        </Reveal>

        {/* Clean text-focused two-column layout — no decorative image */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Side: Concise About Me */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div className="space-y-5">
              {shortParagraphs.map((paragraph, index) => (
                <Reveal key={index} delayMs={index * 60}>
                  <p
                    className={`max-w-[62ch] leading-[1.78] ${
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

            <Reveal delayMs={200}>
              <div className="mt-9">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onReadMore();
                  }}
                  className="group inline-flex min-h-[46px] shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg border border-white/[0.14] bg-[#0D1220]/80 px-6 py-3 text-sm font-medium text-[#F5F7FA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8B5CF6]/55 hover:bg-[#111827] active:scale-[0.98]"
                >
                  <span>{readMoreLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#22D3EE] transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Side: Clean Education Card / Timeline */}
          <div className="lg:col-span-5">
            <Reveal delayMs={120} variant="scale">
              <aside
                aria-label="Education"
                className="rounded-xl border border-white/[0.08] bg-[#111827]/75 p-7 transition-colors duration-300 hover:border-[#8B5CF6]/35 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0D1220] text-[#22D3EE]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#F5F7FA]">
                        Education
                      </h3>
                      <p className="text-xs text-[#9CA3AF]">{education.status}</p>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-xs tabular-nums text-[#22D3EE]">
                    Class of {education.expectedGraduation}
                  </span>
                </div>

                {/* Vertical timeline details */}
                <div className="relative mt-6 pl-6">
                  <span
                    aria-hidden="true"
                    className="absolute left-[5px] top-2 bottom-2 w-[1px] bg-gradient-to-b from-[#8B5CF6] via-[#22D3EE]/50 to-white/10"
                  />

                  <div className="space-y-5">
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
        </div>
      </div>
    </section>
  );
}
