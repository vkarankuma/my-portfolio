import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface InteractiveCardProps {
  id?: string;
  children: ReactNode;
  className?: string;
  accent?: 'emerald' | 'cyan' | 'violet';
  enableTilt?: boolean;
  maxTiltDeg?: number;
  ariaLabelledBy?: string;
}

const ACCENT_RGBA: Record<'emerald' | 'cyan' | 'violet', { border: string; inner: string }> = {
  emerald: {
    border: 'rgba(52, 211, 153, 0.55)',
    inner: 'rgba(52, 211, 153, 0.08)',
  },
  cyan: {
    border: 'rgba(34, 211, 238, 0.55)',
    inner: 'rgba(34, 211, 238, 0.085)',
  },
  violet: {
    border: 'rgba(139, 92, 246, 0.58)',
    inner: 'rgba(139, 92, 246, 0.09)',
  },
};

export function InteractiveCard({
  id,
  children,
  className = '',
  accent = 'cyan',
  enableTilt = false,
  maxTiltDeg = 3.5,
  ariaLabelledBy,
}: InteractiveCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [canTrackPointer, setCanTrackPointer] = useState(false);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setCanTrackPointer(finePointer.matches && !reducedMotion.matches);
    update();
    finePointer.addEventListener('change', update);
    reducedMotion.addEventListener('change', update);
    return () => {
      finePointer.removeEventListener('change', update);
      reducedMotion.removeEventListener('change', update);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!canTrackPointer || e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardRef.current.style.setProperty('--mx', `${x}px`);
    cardRef.current.style.setProperty('--my', `${y}px`);
    cardRef.current.style.setProperty('--spot-opacity', '1');

    if (enableTilt) {
      const px = x / rect.width - 0.5; // -0.5 .. 0.5
      const py = y / rect.height - 0.5;
      rotateYRaw.set(px * maxTiltDeg * 2);
      rotateXRaw.set(-py * maxTiltDeg * 2);
    }
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.setProperty('--spot-opacity', '0');
    }
    if (enableTilt) {
      rotateXRaw.set(0);
      rotateYRaw.set(0);
    }
  };

  const colors = ACCENT_RGBA[accent];

  return (
    <motion.article
      id={id}
      ref={cardRef}
      aria-labelledby={ariaLabelledBy}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transformPerspective: 1100,
        rotateX: canTrackPointer && enableTilt ? rotateX : 0,
        rotateY: canTrackPointer && enableTilt ? rotateY : 0,
        ['--spot-border' as string]: colors.border,
        ['--spot-inner' as string]: colors.inner,
      }}
      className={`spotlight-card group relative scroll-mt-24 overflow-hidden rounded-xl border border-white/[0.08] bg-[#111827]/75 transition-[border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${className}`}
    >
      {/* Subtle mouse-tracking radial surface sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: 'var(--spot-opacity, 0)',
          background:
            'radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), var(--spot-inner), transparent 60%)',
        }}
      />

      {/* Crisp mouse-tracking border highlight using CSS mask */}
      <div
        aria-hidden="true"
        className="spotlight-card-border pointer-events-none absolute inset-0 z-[3] rounded-[inherit] transition-opacity duration-300"
      />

      <div className="relative z-[1] h-full">{children}</div>
    </motion.article>
  );
}
