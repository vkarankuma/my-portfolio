import { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolio';

interface PageLoaderProps {
  skip?: boolean;
}

export function PageLoader({ skip = false }: PageLoaderProps) {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'done'>(skip ? 'done' : 'visible');

  useEffect(() => {
    if (skip) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setPhase('done');
      return;
    }

    const fadeTimer = window.setTimeout(() => setPhase('fading'), 480);
    const doneTimer = window.setTimeout(() => setPhase('done'), 880);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080B12] transition-opacity duration-400 ease-out ${
        phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-white/10 bg-[#0D1220] font-display text-lg font-semibold tracking-tight text-[#F5F7FA]">
          {portfolioData.monogram}
        </div>
        <div className="h-[2px] w-24 overflow-hidden rounded-full bg-white/10">
          <div className="animate-loader-bar h-full w-full origin-left bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]" />
        </div>
      </div>
    </div>
  );
}
