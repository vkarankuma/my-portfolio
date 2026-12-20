import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, X, ZoomIn, ZoomOut } from 'lucide-react';

export interface LightboxItem {
  title: string;
  subtitle?: string;
  src: string;
  alt: string;
  stageBg?: string;
  closeLabel?: string;
  footerActions?: ReactNode;
}

interface LightboxModalProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [item?.src]);

  useEffect(() => {
    if (!item) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown, true);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [item, onClose]);

  if (typeof document === 'undefined') return null;

  const closeAriaLabel = item?.closeLabel ?? `Close ${item?.title?.toLowerCase() ?? 'image'} preview`;

  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title} preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#04060B]/94 p-3 backdrop-blur-md sm:p-6"
        >
          {/* Always-visible, high-contrast fixed close button independent of image height */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            aria-label={closeAriaLabel}
            className="fixed top-4 right-4 z-[110] inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-[#111827]/95 px-3.5 text-sm font-semibold text-[#F5F7FA] shadow-[0_10px_30px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:border-[#22D3EE]/70 hover:bg-[#1E293B] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] sm:px-4"
          >
            <X className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Close</span>
          </button>

          {/* Modal Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[min(92vw,70rem)] flex-col overflow-hidden rounded-xl border border-white/[0.14] bg-[#0D1220] shadow-[0_32px_90px_-18px_rgba(0,0,0,0.95)]"
          >
            {/* Compact Header */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0B0F1A] px-4 py-3 sm:px-5 sm:py-3.5">
              <div className="min-w-0 pr-2">
                <p className="truncate font-display text-sm font-semibold text-[#F5F7FA] sm:text-[15px]">
                  {item.title}
                </p>
                {item.subtitle && (
                  <p className="truncate text-xs text-[#9CA3AF]">{item.subtitle}</p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setZoomed((prev) => !prev)}
                  aria-label={zoomed ? 'Fit image to screen' : 'Zoom in image'}
                  aria-pressed={zoomed}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-white/[0.14] bg-[#080B12]/80 px-3 text-xs font-medium text-[#E5E7EB] transition-colors hover:border-[#22D3EE]/60 hover:text-white"
                >
                  {zoomed ? (
                    <>
                      <ZoomOut className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                      <span>Fit</span>
                    </>
                  ) : (
                    <>
                      <ZoomIn className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                      <span>Zoom</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Viewport-constrained Image Area with click-to-zoom */}
            <div
              onClick={() => {
                if (!zoomed) onClose();
              }}
              className={`flex flex-1 items-center justify-center overflow-auto ${
                item.stageBg ?? 'bg-[#080B12]'
              } p-2 sm:p-4`}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className={
                  zoomed
                    ? 'mx-auto w-[160%] max-w-none'
                    : 'mx-auto flex items-center justify-center'
                }
              >
                <motion.img
                  src={item.src}
                  alt={item.alt}
                  layout
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setZoomed((prev) => !prev)}
                  className={
                    zoomed
                      ? 'w-full cursor-zoom-out rounded object-contain'
                      : 'max-h-[80vh] max-w-[90vw] cursor-zoom-in rounded object-contain'
                  }
                />
              </div>
            </div>

            {/* Always-present Bottom Toolbar with Back to Portfolio / Close */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0B0F1A] px-4 py-3 sm:px-5">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-white/[0.16] bg-[#111827] px-3.5 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#22D3EE]/55 hover:bg-[#1E293B] hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                <span>Back to Portfolio</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                {item.footerActions ?? (
                  <p className="hidden text-xs text-[#9CA3AF] sm:inline">
                    Click image to toggle zoom · Press Esc to close
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
