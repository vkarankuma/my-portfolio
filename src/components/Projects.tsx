import { useState } from 'react';
import {
  Activity,
  Download,
  ExternalLink,
  FileText,
  Info,
  Leaf,
  Maximize2,
} from 'lucide-react';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import { BrowserMockup } from './BrowserMockup';
import { EcoVoiceActions } from './EcoVoiceActions';
import { InteractiveCard } from './InteractiveCard';
import { LightboxModal, type LightboxItem } from './LightboxModal';
import { MediNovaFlow } from './MediNovaFlow';
import { Reveal } from './Reveal';
import { TechLogo, resolveTechKey } from './TechLogo';

interface ProjectsProps {
  onOpenEcoVoice: () => void;
}

function ProjectVisual({
  project,
  onInspect,
}: {
  project: ProjectItem;
  onInspect: (item: LightboxItem) => void;
}) {
  const [imgError, setImgError] = useState(false);
  const isEmerald = project.accent === 'emerald';
  const aspectClass = project.imageAspectClass ?? 'aspect-[16/10]';
  const stageBg = project.imageStageBg ?? 'bg-[#080B12]';

  const handleInspect = () =>
    onInspect({
      title: project.title,
      subtitle: project.imageCaption ?? project.subtitle,
      src: project.imageSrc,
      alt: project.imageAlt,
      stageBg,
    });

  // Wrap EcoVoice screenshot inside sleek minimal browser/device mockup frame
  if (project.id === 'ecovoice') {
    return (
      <div className="flex h-full flex-col justify-center bg-[#0B0F1A] p-4 sm:p-6 lg:p-7">
        <BrowserMockup
          src={project.imageSrc}
          alt={project.imageAlt}
          label="ecovoice · collection centres"
          width={project.imageWidth}
          height={project.imageHeight}
          aspectClass={aspectClass}
          stageBg={stageBg}
          caption={project.imageCaption}
          accent="emerald"
          onInspect={handleInspect}
          fallback={
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#080B12] via-[#0B1F1A] to-[#080B12] p-8">
              <Leaf className="h-10 w-10 text-emerald-400/80" aria-hidden="true" />
              <span className="font-display text-lg font-medium text-[#F5F7FA]">
                {project.title}
              </span>
            </div>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-center bg-[#0B0F1A] p-4 sm:p-6 lg:p-7">
      <button
        type="button"
        onClick={handleInspect}
        aria-label={`Inspect ${project.title} visual in lightbox`}
        className={`group/img relative block w-full overflow-hidden rounded-xl border border-white/[0.1] ${stageBg} text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#22D3EE]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]`}
      >
        {!imgError ? (
          <div className={`${aspectClass} w-full overflow-hidden`}>
            <img
              src={project.imageSrc}
              alt={project.imageAlt}
              width={project.imageWidth}
              height={project.imageHeight}
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-[1.02]"
            />
          </div>
        ) : (
          <div
            className={`flex ${aspectClass} w-full flex-col items-center justify-center gap-3 p-8 ${
              isEmerald
                ? 'bg-gradient-to-br from-[#080B12] via-[#0B1F1A] to-[#080B12]'
                : 'bg-gradient-to-br from-[#080B12] via-[#0A1E2B] to-[#080B12]'
            }`}
          >
            {isEmerald ? (
              <Leaf className="h-10 w-10 text-emerald-400/80" aria-hidden="true" />
            ) : (
              <Activity className="h-10 w-10 text-[#22D3EE]/80" aria-hidden="true" />
            )}
            <span className="font-display text-lg font-medium text-[#F5F7FA]">{project.title}</span>
          </div>
        )}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-md border border-white/20 bg-[#080B12]/75 text-[#F5F7FA] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/img:opacity-100"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </button>

      {project.imageCaption && (
        <p className="mt-3 text-center text-xs text-[#9CA3AF]">{project.imageCaption}</p>
      )}

      {project.id === 'medinova' && <MediNovaFlow />}
    </div>
  );
}

export function Projects({ onOpenEcoVoice }: ProjectsProps) {
  const { heading, subtitle, items } = portfolioData.projects;
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] px-5 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs tabular-nums text-[#8B5CF6]">01</p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#9CA3AF] sm:text-base">
              {subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-10">
          {items.map((project, idx) => {
            const isEmerald = project.accent === 'emerald';
            const reverseDesktop = idx % 2 === 1;

            return (
              <Reveal key={project.id} delayMs={idx * 90} variant="scale">
                <InteractiveCard
                  id={`project-${project.id}`}
                  ariaLabelledBy={`project-${project.id}-title`}
                  accent={isEmerald ? 'emerald' : 'cyan'}
                  enableTilt
                  maxTiltDeg={3.5}
                  className={isEmerald ? 'card-glow-emerald' : 'card-glow-cyan'}
                >
                  <div
                    className={`grid grid-cols-1 items-stretch ${
                      reverseDesktop
                        ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,0.94fr)]'
                        : 'lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1fr)]'
                    }`}
                  >
                    {/* Visual Pane */}
                    <div
                      className={`${
                        reverseDesktop
                          ? 'lg:order-2 lg:border-l lg:border-white/[0.08]'
                          : 'lg:border-r lg:border-white/[0.08]'
                      } border-b border-white/[0.08] lg:border-b-0`}
                    >
                      <ProjectVisual project={project} onInspect={setLightboxItem} />
                    </div>

                    {/* Content Pane */}
                    <div
                      className={`flex flex-col justify-between p-7 sm:p-9 lg:p-10 ${
                        reverseDesktop ? 'lg:order-1' : ''
                      }`}
                    >
                      <div>
                        {/* Quiet unboxed metadata line */}
                        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs">
                          <div className="flex items-center gap-2 text-[#9CA3AF]">
                            <span className="font-mono tabular-nums text-[#F5F7FA]">
                              Project {project.index}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{project.category}</span>
                          </div>
                          <span
                            className={`font-medium tracking-wide ${
                              isEmerald ? 'text-emerald-400' : 'text-[#22D3EE]'
                            }`}
                          >
                            {project.label}
                          </span>
                        </div>

                        <h3
                          id={`project-${project.id}-title`}
                          className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F5F7FA] sm:text-3xl"
                        >
                          {`${project.title} – ${project.subtitle}`}
                        </h3>

                        <p className="mt-5 max-w-[65ch] text-[15px] leading-[1.72] text-[#9CA3AF]">
                          {project.description}
                        </p>

                        {/* Three distinct action buttons directly below EcoVoice project description */}
                        {project.id === 'ecovoice' && (
                          <EcoVoiceActions className="mt-6" onOpenOverview={onOpenEcoVoice} />
                        )}

                        {/* MediNova Research Contribution & Report Buttons */}
                        {project.id === 'medinova' && (
                          <div className="mt-6 space-y-4">
                            <p className="text-sm text-[#D1D5DB]">
                              <span className="font-semibold text-[#F5F7FA]">My Contribution:</span>{' '}
                              Idea development and research.
                            </p>

                            {project.researchReportUrl && project.researchReportUrl.trim().length > 0 ? (
                              <div className="space-y-2.5">
                                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                                  <a
                                    href={project.researchReportUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="View MediNova 7-page PDF research report (opens in a new tab)"
                                    className="group/btn inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#0891B2] to-[#0E7490] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:from-[#06B6D4] hover:to-[#0891B2] active:scale-[0.98] sm:w-auto"
                                  >
                                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                                    <span>View Research Report</span>
                                  </a>
                                  <a
                                    href={project.researchReportUrl}
                                    download={project.researchReportFileName}
                                    aria-label="Download MediNova 7-page PDF research report"
                                    className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.16] bg-[#0D1220]/85 px-5 py-2.5 text-sm font-medium text-[#F5F7FA] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-[#161F33] active:scale-[0.98] sm:w-auto"
                                  >
                                    <Download className="h-4 w-4" aria-hidden="true" />
                                    <span>Download Research Report</span>
                                  </a>
                                </div>
                                <p className="text-xs text-[#9CA3AF]">
                                  Opens or downloads the original 7-page PDF research report (August 2026).
                                </p>
                              </div>
                            ) : (
                              <div className="space-y-2.5">
                                <button
                                  type="button"
                                  disabled
                                  aria-disabled="true"
                                  className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.12] bg-[#0D1220]/60 px-5 py-2.5 text-sm font-medium text-[#9CA3AF] sm:w-auto"
                                >
                                  <FileText className="h-4 w-4" aria-hidden="true" />
                                  <span>View Research Report</span>
                                </button>
                                {project.researchReportPendingNote && (
                                  <p className="flex items-start gap-2 text-xs leading-relaxed text-[#9CA3AF]">
                                    <Info
                                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#22D3EE]"
                                      aria-hidden="true"
                                    />
                                    <span>{project.researchReportPendingNote}</span>
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        )}

                        {/* Problem */}
                        <div className="mt-6 border-t border-white/[0.07] pt-5">
                          <h4 className="font-display text-sm font-semibold text-[#F5F7FA]">
                            {project.problemHeading}
                          </h4>
                          <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#9CA3AF]">
                            {project.problem}
                          </p>
                        </div>

                        {/* Project Tech Stack OR Focus Areas */}
                        {project.techStack && (
                          <div className="mt-6 border-t border-white/[0.07] pt-5">
                            <h4 className="font-display text-xs font-semibold text-[#D1D5DB]">
                              Project Technology Stack
                            </h4>
                            <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-3">
                              {project.techStack.map((tech) => {
                                const techKey = resolveTechKey(tech);
                                return (
                                  <span
                                    key={tech}
                                    className="inline-flex items-center gap-2.5 text-[13.5px] font-medium text-[#E5E7EB]"
                                  >
                                    {techKey && (
                                      <TechLogo tech={techKey} className="h-6 w-6 shrink-0" />
                                    )}
                                    <span>{tech}</span>
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {project.focusAreas && (
                          <div className="mt-6 border-t border-white/[0.07] pt-5">
                            <h4 className="font-display text-xs font-semibold text-[#D1D5DB]">
                              Focus Areas
                            </h4>
                            <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] text-[#9CA3AF]">
                              {project.focusAreas.map((area, areaIdx) => (
                                <span key={area} className="inline-flex items-center gap-2.5">
                                  <span className="text-[#E5E7EB]">{area}</span>
                                  {areaIdx < project.focusAreas!.length - 1 && (
                                    <span aria-hidden="true" className="text-white/25">
                                      ·
                                    </span>
                                  )}
                                </span>
                              ))}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Transparency Note */}
                      <div className="mt-7 border-t border-white/[0.07] pt-5">
                        <p className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-[#9CA3AF]">
                          <Info
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#9CA3AF]/80"
                            aria-hidden="true"
                          />
                          <span>{project.transparencyNote}</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </InteractiveCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Reusable Zoomable Lightbox Modal */}
      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </section>
  );
}
