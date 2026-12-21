import { useState, type ReactNode } from 'react';
import { Maximize2 } from 'lucide-react';

interface BrowserMockupProps {
  src: string;
  alt: string;
  label: string;
  width?: number;
  height?: number;
  aspectClass?: string;
  stageBg?: string;
  caption?: string;
  onInspect: () => void;
  fallback?: ReactNode;
  accent?: 'emerald' | 'cyan' | 'violet';
}

export function BrowserMockup({
  src,
  alt,
  label,
  width,
  height,
  aspectClass = 'aspect-[1501/886]',
  stageBg = 'bg-[#F3FAF6]',
  caption,
  onInspect,
  fallback,
  accent = 'emerald',
}: BrowserMockupProps) {
  const [imgError, setImgError] = useState(false);

  const hoverBorder =
    accent === 'emerald'
      ? 'hover:border-emerald-400/45'
      : accent === 'cyan'
        ? 'hover:border-[#22D3EE]/45'
        : 'hover:border-[#8B5CF6]/45';

  return (
    <div className="flex h-full flex-col justify-center">
      <button
        type="button"
        onClick={onInspect}
        aria-label={`Inspect ${label} screenshot in lightbox`}
        className={`group/device relative block w-full overflow-hidden rounded-xl border border-white/[0.12] bg-[#0B0F1A] text-left shadow-[0_18px_40px_-24px_rgba(0,0,0,0.9)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 ${hoverBorder} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]`}
      >
        {/* Minimal sleek browser/app window chrome */}
        <div className="flex h-8 items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0E1424] px-3.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14] transition-colors duration-200 group-hover/device:bg-rose-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14] transition-colors duration-200 group-hover/device:bg-amber-300/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14] transition-colors duration-200 group-hover/device:bg-emerald-400/70" />
          </div>
          <span className="truncate font-mono text-[11px] tracking-wide text-[#9CA3AF]/90">
            {label}
          </span>
          <span className="w-10" aria-hidden="true" />
        </div>

        {/* Screen viewport preserving natural aspect ratio */}
        <div className={`relative ${aspectClass} w-full overflow-hidden ${stageBg}`}>
          {!imgError ? (
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              className="h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/device:scale-[1.02]"
            />
          ) : (
            fallback ?? (
              <div className="flex h-full w-full items-center justify-center bg-[#080B12] text-sm text-[#9CA3AF]">
                {label}
              </div>
            )
          )}

          {/* Subtle inspect affordance */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-md border border-white/20 bg-[#080B12]/80 text-[#F5F7FA] opacity-0 backdrop-blur-sm transition-all duration-200 group-hover/device:opacity-100"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>

      {caption && (
        <p className="mt-3 text-center text-xs text-[#9CA3AF]">{caption}</p>
      )}
    </div>
  );
}
