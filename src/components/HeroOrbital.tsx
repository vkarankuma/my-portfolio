import { useEffect, useRef } from 'react';

export function HeroOrbital() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const outerLayerRef = useRef<HTMLDivElement | null>(null);
  const midLayerRef = useRef<HTMLDivElement | null>(null);
  const coreLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !isFinePointer) return;

    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetX = nx;
      targetY = ny;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.06;
      curY += (targetY - curY) * 0.06;

      if (outerLayerRef.current) {
        outerLayerRef.current.style.transform = `translate3d(${curX * -10}px, ${curY * -10}px, 0)`;
      }
      if (midLayerRef.current) {
        midLayerRef.current.style.transform = `translate3d(${curX * 14}px, ${curY * 14}px, 0)`;
      }
      if (coreLayerRef.current) {
        coreLayerRef.current.style.transform = `translate3d(${curX * 22}px, ${curY * 22}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Abstract geometric and orbital technical illustration representing computing, exploration, and artificial intelligence"
      className="relative mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center select-none lg:max-w-[500px]"
    >
      {/* Soft ambient purple and cyan lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full blur-[72px]"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, rgba(139, 92, 246, 0.28), transparent 58%), radial-gradient(circle at 68% 65%, rgba(34, 211, 238, 0.2), transparent 58%)',
        }}
      />

      {/* Outer orbital ring & coordinate ticks */}
      <div
        ref={outerLayerRef}
        aria-hidden="true"
        className="absolute inset-0 will-change-transform"
      >
        <svg viewBox="0 0 500 500" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id="orbitGradA" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#F5F7FA" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="orbitGradB" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.5" />
              <stop offset="60%" stopColor="#8B5CF6" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          {/* Outer slow-rotating circle */}
          <g className="animate-orbit-slow origin-center" style={{ transformOrigin: '250px 250px' }}>
            <circle
              cx="250"
              cy="250"
              r="214"
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
              strokeDasharray="3 11"
            />
            <circle cx="250" cy="36" r="3" fill="#22D3EE" fillOpacity="0.85" />
            <circle cx="250" cy="464" r="2.2" fill="#8B5CF6" fillOpacity="0.7" />
          </g>

          {/* Static precision degree ticks */}
          <g stroke="rgba(255,255,255,0.12)" strokeWidth="1">
            <line x1="250" y1="14" x2="250" y2="24" />
            <line x1="250" y1="476" x2="250" y2="486" />
            <line x1="14" y1="250" x2="24" y2="250" />
            <line x1="476" y1="250" x2="486" y2="250" />
          </g>

          {/* Primary tilted ellipses */}
          <g className="animate-orbit-cw" style={{ transformOrigin: '250px 250px' }}>
            <ellipse
              cx="250"
              cy="250"
              rx="186"
              ry="78"
              transform="rotate(-28 250 250)"
              fill="none"
              stroke="url(#orbitGradA)"
              strokeWidth="1.2"
            />
            <circle cx="414" cy="162" r="3.5" fill="#8B5CF6" />
          </g>

          <g className="animate-orbit-ccw" style={{ transformOrigin: '250px 250px' }}>
            <ellipse
              cx="250"
              cy="250"
              rx="176"
              ry="72"
              transform="rotate(34 250 250)"
              fill="none"
              stroke="url(#orbitGradB)"
              strokeWidth="1.1"
            />
            <circle cx="104" cy="151" r="3" fill="#22D3EE" />
          </g>
        </svg>
      </div>

      {/* Mid ring & subtle geometric frame */}
      <div
        ref={midLayerRef}
        aria-hidden="true"
        className="absolute inset-0 will-change-transform"
      >
        <svg viewBox="0 0 500 500" className="h-full w-full overflow-visible">
          <circle
            cx="250"
            cy="250"
            r="142"
            fill="none"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="1"
          />
          <circle
            cx="250"
            cy="250"
            r="102"
            fill="none"
            stroke="rgba(139, 92, 246, 0.22)"
            strokeWidth="1"
            strokeDasharray="48 18 8 18"
            className="animate-orbit-ccw"
            style={{ transformOrigin: '250px 250px' }}
          />
          {/* Subtle neural/graph interconnection points */}
          <g stroke="rgba(255,255,255,0.08)" strokeWidth="0.9">
            <line x1="250" y1="108" x2="373" y2="179" />
            <line x1="373" y1="179" x2="373" y2="321" />
            <line x1="373" y1="321" x2="250" y2="392" />
            <line x1="250" y1="392" x2="127" y2="321" />
            <line x1="127" y1="321" x2="127" y2="179" />
            <line x1="127" y1="179" x2="250" y2="108" />
          </g>
          <g fill="#F5F7FA" fillOpacity="0.45">
            <circle cx="250" cy="108" r="2" />
            <circle cx="373" cy="179" r="2" />
            <circle cx="373" cy="321" r="2" />
            <circle cx="250" cy="392" r="2" />
            <circle cx="127" cy="321" r="2" />
            <circle cx="127" cy="179" r="2" />
          </g>
        </svg>
      </div>

      {/* Central wireframe polyhedron core */}
      <div
        ref={coreLayerRef}
        aria-hidden="true"
        className="relative flex h-44 w-44 items-center justify-center will-change-transform"
      >
        <div className="animate-float-gentle flex h-full w-full items-center justify-center">
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <defs>
              <linearGradient id="coreStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
              <radialGradient id="coreFill" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.24" />
                <stop offset="60%" stopColor="#0D1220" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#080B12" stopOpacity="0" />
              </radialGradient>
            </defs>

            <circle cx="100" cy="100" r="68" fill="url(#coreFill)" />

            {/* Outer hexagon of isometric cube / icosahedron */}
            <polygon
              points="100,26 164,63 164,137 100,174 36,137 36,63"
              fill="rgba(13, 18, 32, 0.55)"
              stroke="url(#coreStroke)"
              strokeWidth="1.25"
            />
            {/* Inner triangulated wireframe */}
            <polygon
              points="100,52 142,124 58,124"
              fill="none"
              stroke="rgba(34, 211, 238, 0.45)"
              strokeWidth="1"
            />
            <polygon
              points="100,148 142,76 58,76"
              fill="none"
              stroke="rgba(139, 92, 246, 0.45)"
              strokeWidth="1"
            />
            {/* Internal vertex spokes */}
            <g stroke="rgba(255,255,255,0.18)" strokeWidth="0.9">
              <line x1="100" y1="26" x2="100" y2="52" />
              <line x1="164" y1="63" x2="142" y2="76" />
              <line x1="164" y1="137" x2="142" y2="124" />
              <line x1="100" y1="174" x2="100" y2="148" />
              <line x1="36" y1="137" x2="58" y2="124" />
              <line x1="36" y1="63" x2="58" y2="76" />
              <line x1="100" y1="100" x2="100" y2="52" />
              <line x1="100" y1="100" x2="142" y2="124" />
              <line x1="100" y1="100" x2="58" y2="124" />
            </g>

            {/* Vertex nodes */}
            <circle cx="100" cy="100" r="4" fill="#F5F7FA" />
            <circle cx="100" cy="100" r="8" fill="none" stroke="#22D3EE" strokeOpacity="0.45" />
            <circle cx="100" cy="26" r="2.2" fill="#8B5CF6" />
            <circle cx="164" cy="137" r="2.2" fill="#22D3EE" />
            <circle cx="36" cy="137" r="2.2" fill="#22D3EE" />
          </svg>
        </div>
      </div>

      {/* Restrained floating programming symbols */}
      <span
        aria-hidden="true"
        className="animate-float-gentle absolute left-[9%] top-[20%] rounded-md border border-white/[0.08] bg-[#0D1220]/80 px-2.5 py-1 font-mono text-xs text-[#9CA3AF] backdrop-blur-sm"
      >
        {'{ }'}
      </span>
      <span
        aria-hidden="true"
        className="animate-float-gentle absolute right-[8%] top-[24%] rounded-md border border-white/[0.08] bg-[#0D1220]/80 px-2.5 py-1 font-mono text-xs text-[#22D3EE]/85 backdrop-blur-sm"
        style={{ animationDelay: '1.4s' }}
      >
        {'</>'}
      </span>
      <span
        aria-hidden="true"
        className="animate-float-gentle absolute bottom-[21%] left-[12%] rounded-md border border-white/[0.08] bg-[#0D1220]/80 px-2.5 py-1 font-mono text-xs text-[#8B5CF6]/90 backdrop-blur-sm"
        style={{ animationDelay: '2.6s' }}
      >
        λ
      </span>
      <span
        aria-hidden="true"
        className="animate-float-gentle absolute bottom-[17%] right-[12%] rounded-md border border-white/[0.08] bg-[#0D1220]/80 px-2.5 py-1 font-mono text-xs text-[#9CA3AF] backdrop-blur-sm"
        style={{ animationDelay: '3.5s' }}
      >
        Σ
      </span>
    </div>
  );
}
