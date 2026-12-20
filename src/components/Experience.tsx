import { useState } from 'react';
import { Calendar, Download, ExternalLink, FileCheck2, Maximize2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { InteractiveCard } from './InteractiveCard';
import { LightboxModal, type LightboxItem } from './LightboxModal';
import { Reveal } from './Reveal';

export function Experience() {
  const { heading, subtitle, event } = portfolioData.experience;
  const [imgError, setImgError] = useState(false);
  const [certThumbError, setCertThumbError] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  const openEventVisual = () =>
    setLightboxItem({
      title: event.title,
      subtitle: event.eventImageCaption,
      src: event.eventImageSrc,
      alt: event.eventImageAlt,
      stageBg: 'bg-[#061310]',
    });

  const openCertificateLightbox = () =>
    setLightboxItem({
      title: 'Certificate of Participation',
      subtitle: `${event.title} · ${event.date}`,
      src: event.certificatePreviewSrc,
      alt: event.certificatePreviewAlt,
      stageBg: 'bg-[#0B0F1A]',
      closeLabel: 'Close certificate preview',
      footerActions: (
        <>
          <a
            href={event.certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] px-3.5 text-xs font-semibold text-white transition-colors hover:from-[#9D75FA] hover:to-[#7C3AED]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Full PDF</span>
          </a>
          <a
            href={event.certificateUrl}
            download={event.certificateFileName}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-white/[0.16] bg-[#111827] px-3.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-white/35"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download PDF</span>
          </a>
        </>
      ),
    });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] px-5 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs tabular-nums text-[#8B5CF6]">02</p>
            <h2
              id="experience-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#9CA3AF] sm:text-base">
              {subtitle}
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={100} variant="scale">
          <InteractiveCard
            accent="violet"
            className="card-glow-violet mt-12 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1"
          >
            <div className="grid grid-cols-1 items-center lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
              {/* Left: Event Banner + Interactive Certificate Thumbnail */}
              <div className="space-y-4 border-b border-white/[0.08] bg-[#07110F] p-4 sm:p-6 lg:border-b-0 lg:border-r">
                <button
                  type="button"
                  onClick={openEventVisual}
                  aria-label="Inspect Wispr Flow × Scaler hackathon visual in lightbox"
                  className="group/img relative block w-full overflow-hidden rounded-lg border border-white/[0.1] bg-[#061310] text-left transition-colors duration-200 hover:border-[#22D3EE]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  {!imgError ? (
                    <div className="aspect-[1885/852] w-full overflow-hidden">
                      <img
                        src={event.eventImageSrc}
                        alt={event.eventImageAlt}
                        width={1885}
                        height={852}
                        loading="lazy"
                        decoding="async"
                        onError={() => setImgError(true)}
                        className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/img:scale-[1.02]"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[1885/852] w-full flex-col items-center justify-center gap-2 p-6 text-center">
                      <FileCheck2 className="h-8 w-8 text-[#22D3EE]" aria-hidden="true" />
                      <span className="font-display text-sm font-medium text-[#F5F7FA]">
                        {event.title}
                      </span>
                    </div>
                  )}

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-md border border-white/20 bg-[#080B12]/75 text-[#F5F7FA] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover/img:opacity-100"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>
                <p className="text-center text-xs text-[#9CA3AF]">{event.eventImageCaption}</p>

                {/* Click-to-zoom Participation Certificate Strip */}
                {!certThumbError && (
                  <button
                    type="button"
                    onClick={openCertificateLightbox}
                    aria-label="Inspect Wispr Flow × Scaler participation certificate in lightbox"
                    className="group/cert flex w-full items-center gap-3.5 rounded-lg border border-white/[0.1] bg-[#0B0F1A]/90 p-2.5 text-left transition-all duration-200 hover:border-[#8B5CF6]/55 hover:bg-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                  >
                    <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded border border-white/[0.1] bg-[#080B12]">
                      <img
                        src={event.certificatePreviewSrc}
                        alt={event.certificatePreviewAlt}
                        width={1200}
                        height={848}
                        loading="lazy"
                        decoding="async"
                        onError={() => setCertThumbError(true)}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover/cert:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm font-medium text-[#F5F7FA]">
                        Participation Certificate
                      </p>
                      <p className="truncate text-xs text-[#9CA3AF]">
                        Click to preview &amp; zoom
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/[0.1] bg-[#080B12]/70 text-[#9CA3AF] transition-colors group-hover/cert:border-[#8B5CF6]/45 group-hover/cert:text-[#22D3EE]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>
                )}
              </div>

              {/* Right: Event Details & Certificate Actions */}
              <div className="flex flex-col justify-between p-7 sm:p-9 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs">
                    <span className="font-medium tracking-wide text-[#22D3EE]">
                      {event.participation}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#9CA3AF]">
                      <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                      {event.date}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F5F7FA] sm:text-[26px]">
                    {event.title}
                  </h3>

                  <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-white/[0.07] pt-5 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-medium text-[#9CA3AF]">Participation</dt>
                      <dd className="mt-1 flex items-center gap-2 text-[15px] font-medium text-[#E5E7EB]">
                        <FileCheck2 className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                        <span>{event.participation}</span>
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-[#9CA3AF]">Date</dt>
                      <dd className="mt-1 text-[15px] font-medium text-[#E5E7EB]">{event.date}</dd>
                    </div>
                  </dl>

                  <p className="mt-6 max-w-[60ch] text-[15px] leading-[1.75] text-[#9CA3AF]">
                    {event.description}
                  </p>
                </div>

                {/* Certificate Actions */}
                <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.07] pt-6 sm:flex-row sm:flex-wrap sm:items-center">
                  <button
                    type="button"
                    onClick={openCertificateLightbox}
                    className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:from-[#9D75FA] hover:to-[#7C3AED] hover:shadow-[0_10px_28px_-10px_rgba(139,92,246,0.65)] active:scale-[0.98] sm:w-auto"
                  >
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    <span>View Participation Certificate</span>
                  </button>
                  <a
                    href={event.certificateUrl}
                    download={event.certificateFileName}
                    className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/[0.16] bg-[#0D1220]/85 px-5 py-2.5 text-sm font-medium text-[#F5F7FA] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-[#161F33] active:scale-[0.98] sm:w-auto"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </InteractiveCard>
        </Reveal>
      </div>

      {/* Shared Zoomable Lightbox Modal for Event Banner & Certificate */}
      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </section>
  );
}
