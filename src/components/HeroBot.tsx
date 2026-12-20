import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Interactive minimalist AI Robot crafted in layered SVG + Framer Motion.
 * Matches the dark navy (#080B12) palette with matte slate armor, glowing cyan
 * visor/eyes, violet joints, orbiting rings, floating tech badges, eye tracking,
 * blinking, pulsing core, and subtle mouse-parallax tilt.
 */
export function HeroBot() {
  const [interactive, setInteractive] = useState(false);

  // Subtle tilt toward cursor on desktop
  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const tiltX = useSpring(tiltXRaw, { stiffness: 120, damping: 18, mass: 0.6 });
  const tiltY = useSpring(tiltYRaw, { stiffness: 120, damping: 18, mass: 0.6 });

  // Subtle eye tracking inside the visor
  const eyeXRaw = useMotionValue(0);
  const eyeYRaw = useMotionValue(0);
  const eyeX = useSpring(eyeXRaw, { stiffness: 180, damping: 20 });
  const eyeY = useSpring(eyeYRaw, { stiffness: 180, damping: 20 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setInteractive(finePointer.matches && !reducedMotion.matches);
    update();
    finePointer.addEventListener('change', update);
    reducedMotion.addEventListener('change', update);
    return () => {
      finePointer.removeEventListener('change', update);
      reducedMotion.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!interactive) return;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1; // -1 .. 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1; // -1 .. 1
      tiltYRaw.set(nx * 9);
      tiltXRaw.set(-ny * 6.5);
      eyeXRaw.set(nx * 7);
      eyeYRaw.set(ny * 4);
    };

    const handleLeave = () => {
      tiltXRaw.set(0);
      tiltYRaw.set(0);
      eyeXRaw.set(0);
      eyeYRaw.set(0);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
    };
  }, [interactive, tiltXRaw, tiltYRaw, eyeXRaw, eyeYRaw]);

  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center sm:max-w-[420px] lg:max-w-[470px]"
      aria-label="Animated minimalist AI robot illustration"
      role="img"
    >
      {/* Soft ambient cyan & violet radial halo behind robot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full opacity-75 blur-[68px]"
        style={{
          background:
            'radial-gradient(circle at 38% 38%, rgba(34, 211, 238, 0.28), transparent 58%), radial-gradient(circle at 66% 62%, rgba(139, 92, 246, 0.32), transparent 60%)',
        }}
      />

      {/* Orbiting geometric rings behind robot */}
      <motion.svg
        viewBox="0 0 460 460"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="bot-ring-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.38" />
          </linearGradient>
          <linearGradient id="bot-ring-violet" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.46" />
            <stop offset="55%" stopColor="#22D3EE" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* Outer tilted dashed ring slowly rotating */}
        <motion.g
          style={{ originX: '230px', originY: '230px' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
        >
          <ellipse
            cx="230"
            cy="230"
            rx="192"
            ry="82"
            transform="rotate(-18 230 230)"
            stroke="url(#bot-ring-cyan)"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />
          <circle cx="408" cy="172" r="4.5" fill="#22D3EE" />
          <circle cx="52" cy="288" r="3" fill="#8B5CF6" />
        </motion.g>

        {/* Secondary counter-rotating ring */}
        <motion.g
          style={{ originX: '230px', originY: '230px' }}
          animate={{ rotate: -360 }}
          transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
        >
          <ellipse
            cx="230"
            cy="230"
            rx="170"
            ry="118"
            transform="rotate(24 230 230)"
            stroke="url(#bot-ring-violet)"
            strokeWidth="1"
          />
          <circle cx="88" cy="158" r="3.5" fill="#A78BFA" />
        </motion.g>
      </motion.svg>

      {/* Floating Minimal Tech Badges */}
      <motion.span
        aria-hidden="true"
        animate={{ y: [-6, 8, -6] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[14%] right-[8%] z-20 inline-flex items-center justify-center rounded-lg border border-[#22D3EE]/35 bg-[#0D1626]/85 px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-[#67E8F9] shadow-[0_8px_24px_-8px_rgba(34,211,238,0.5)] backdrop-blur-md"
      >
        AI
      </motion.span>

      <motion.span
        aria-hidden="true"
        animate={{ y: [7, -7, 7] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="pointer-events-none absolute bottom-[22%] left-[5%] z-20 inline-flex items-center justify-center rounded-lg border border-[#8B5CF6]/40 bg-[#131029]/85 px-2.5 py-1 font-mono text-xs font-semibold text-[#C4B5FD] shadow-[0_8px_24px_-8px_rgba(139,92,246,0.5)] backdrop-blur-md"
      >
        &lt;/&gt;
      </motion.span>

      <motion.span
        aria-hidden="true"
        animate={{ y: [-5, 9, -5] }}
        transition={{ duration: 6.1, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
        className="pointer-events-none absolute right-[10%] bottom-[16%] z-20 inline-flex items-center justify-center rounded-lg border border-blue-400/35 bg-[#0D1528]/85 px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-[#93C5FD] shadow-[0_8px_24px_-8px_rgba(59,130,246,0.45)] backdrop-blur-md"
      >
        ML
      </motion.span>

      {/* Main Tilt + Floating Robot Container */}
      <motion.div
        style={{
          transformPerspective: 1000,
          rotateX: interactive ? tiltX : 0,
          rotateY: interactive ? tiltY : 0,
        }}
        className="relative z-10 flex h-full w-full flex-col items-center justify-center will-change-transform"
      >
        <motion.div
          animate={{ y: [-12, 12, -12] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-[72%] max-w-[330px] will-change-transform"
        >
          <svg
            viewBox="0 0 320 340"
            className="h-auto w-full drop-shadow-[0_28px_42px_rgba(0,0,0,0.65)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Matte slate armor gradients */}
              <linearGradient id="armor-head" x1="65" y1="60" x2="255" y2="210" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="48%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>

              <linearGradient id="armor-body" x1="92" y1="210" x2="232" y2="310" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2B384C" />
                <stop offset="55%" stopColor="#182234" />
                <stop offset="100%" stopColor="#0B1120" />
              </linearGradient>

              <linearGradient id="visor-glass" x1="90" y1="98" x2="230" y2="180" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0C172A" />
                <stop offset="50%" stopColor="#050811" />
                <stop offset="100%" stopColor="#0A1222" />
              </linearGradient>

              <linearGradient id="violet-accent" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#A78BFA" />
                <stop offset="100%" stopColor="#6D28D9" />
              </linearGradient>

              <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#67E8F9" />
                <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
              </radialGradient>

              <radialGradient id="thruster-glow" cx="50%" cy="20%" r="75%">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.7" />
                <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#080B12" stopOpacity="0" />
              </radialGradient>

              <filter id="cyan-eye-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <filter id="soft-violet-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Bottom hover thruster plume */}
            <motion.ellipse
              cx="160"
              cy="308"
              rx="42"
              ry="14"
              fill="url(#thruster-glow)"
              animate={{ opacity: [0.55, 0.95, 0.55], scaleX: [0.9, 1.12, 0.9] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '160px', originY: '308px' }}
            />

            {/* Floating Left Arm / Hand */}
            <motion.g
              animate={{ y: [3, -5, 3], rotate: [-2, 3, -2] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '76px', originY: '250px' }}
            >
              <circle cx="84" cy="236" r="10" fill="url(#violet-accent)" filter="url(#soft-violet-glow)" opacity="0.85" />
              <rect
                x="58"
                y="246"
                width="24"
                height="44"
                rx="12"
                transform="rotate(14 58 246)"
                fill="url(#armor-body)"
                stroke="#475569"
                strokeWidth="1.2"
              />
              <circle cx="64" cy="282" r="4" fill="#22D3EE" opacity="0.65" />
            </motion.g>

            {/* Floating Right Arm / Hand (gentle friendly wave tilt) */}
            <motion.g
              animate={{ y: [-4, 4, -4], rotate: [2, -6, 2] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              style={{ originX: '244px', originY: '250px' }}
            >
              <circle cx="236" cy="236" r="10" fill="url(#violet-accent)" filter="url(#soft-violet-glow)" opacity="0.85" />
              <rect
                x="238"
                y="246"
                width="24"
                height="44"
                rx="12"
                transform="rotate(-14 238 246)"
                fill="url(#armor-body)"
                stroke="#475569"
                strokeWidth="1.2"
              />
              <circle cx="256" cy="282" r="4" fill="#22D3EE" opacity="0.65" />
            </motion.g>

            {/* Sleek Torso Chassis */}
            <rect
              x="100"
              y="214"
              width="120"
              height="86"
              rx="38"
              fill="url(#armor-body)"
              stroke="#475569"
              strokeWidth="1.4"
            />
            {/* Top shoulder highlight plate */}
            <path
              d="M 118 228 C 134 218, 186 218, 202 228"
              stroke="rgba(148,163,184,0.35)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Bottom trim ring */}
            <rect
              x="130"
              y="292"
              width="60"
              height="8"
              rx="4"
              fill="#0F172A"
              stroke="#22D3EE"
              strokeOpacity="0.45"
              strokeWidth="1"
            />

            {/* Pulsing Chest Energy Core */}
            <circle cx="160" cy="256" r="24" fill="#060B16" stroke="rgba(148,163,184,0.2)" strokeWidth="1.2" />
            <motion.circle
              cx="160"
              cy="256"
              r="22"
              fill="url(#core-glow)"
              animate={{ opacity: [0.45, 0.95, 0.45], scale: [0.92, 1.08, 0.92] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '160px', originY: '256px' }}
            />
            <circle cx="160" cy="256" r="10.5" fill="#081322" stroke="#22D3EE" strokeWidth="1.6" />
            <motion.circle
              cx="160"
              cy="256"
              r="5"
              fill="#67E8F9"
              filter="url(#cyan-eye-glow)"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Floating Violet Neck Collar Ring */}
            <rect
              x="132"
              y="200"
              width="56"
              height="9"
              rx="4.5"
              fill="url(#violet-accent)"
              opacity="0.82"
              filter="url(#soft-violet-glow)"
            />

            {/* Antenna Stem & Pulsing Glowing Tip */}
            <rect x="157" y="42" width="6" height="24" rx="3" fill="#334155" />
            <motion.circle
              cx="160"
              cy="37"
              r="13"
              fill="#22D3EE"
              animate={{ opacity: [0.12, 0.36, 0.12], scale: [0.85, 1.25, 0.85] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ originX: '160px', originY: '37px' }}
            />
            <circle cx="160" cy="37" r="7" fill="#67E8F9" filter="url(#cyan-eye-glow)" />
            <circle cx="158" cy="34.5" r="2.2" fill="#ECFEFF" opacity="0.9" />

            {/* Side Ear / Audio Sensor Pods with Violet Rings */}
            <rect x="53" y="114" width="16" height="44" rx="8" fill="#1E293B" stroke="#475569" strokeWidth="1.2" />
            <rect x="56" y="124" width="4" height="24" rx="2" fill="#8B5CF6" filter="url(#soft-violet-glow)" />

            <rect x="251" y="114" width="16" height="44" rx="8" fill="#1E293B" stroke="#475569" strokeWidth="1.2" />
            <rect x="260" y="124" width="4" height="24" rx="2" fill="#8B5CF6" filter="url(#soft-violet-glow)" />

            {/* Minimalist Matte-Slate Helmet / Head */}
            <rect
              x="66"
              y="62"
              width="188"
              height="136"
              rx="56"
              fill="url(#armor-head)"
              stroke="#64748B"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            {/* Top helmet glossy rim highlight */}
            <path
              d="M 110 74 C 138 66, 182 66, 210 74"
              stroke="rgba(226, 232, 240, 0.35)"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Recessed Dark Glass Visor */}
            <rect
              x="86"
              y="88"
              width="148"
              height="86"
              rx="34"
              fill="url(#visor-glass)"
              stroke="#22D3EE"
              strokeOpacity="0.35"
              strokeWidth="1.4"
            />
            {/* Subtle diagonal glass reflection across visor */}
            <path
              d="M 104 106 L 132 94 H 148 L 100 128 Z"
              fill="rgba(255, 255, 255, 0.06)"
            />

            {/* Eyes + Friendly LED Smile (cursor-tracking + natural blinking) */}
            <motion.g style={{ x: interactive ? eyeX : 0, y: interactive ? eyeY : 0 }}>
              {/* Left Eye */}
              <motion.g
                style={{ originX: '130px', originY: '128px' }}
                animate={{ scaleY: [1, 1, 1, 0.08, 1, 1] }}
                transition={{
                  duration: 4.6,
                  times: [0, 0.46, 0.88, 0.92, 0.96, 1],
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <rect
                  x="118"
                  y="112"
                  width="24"
                  height="32"
                  rx="12"
                  fill="#22D3EE"
                  filter="url(#cyan-eye-glow)"
                />
                <circle cx="126" cy="121" r="4" fill="#ECFEFF" opacity="0.9" />
              </motion.g>

              {/* Right Eye */}
              <motion.g
                style={{ originX: '190px', originY: '128px' }}
                animate={{ scaleY: [1, 1, 1, 0.08, 1, 1] }}
                transition={{
                  duration: 4.6,
                  times: [0, 0.46, 0.88, 0.92, 0.96, 1],
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <rect
                  x="178"
                  y="112"
                  width="24"
                  height="32"
                  rx="12"
                  fill="#22D3EE"
                  filter="url(#cyan-eye-glow)"
                />
                <circle cx="186" cy="121" r="4" fill="#ECFEFF" opacity="0.9" />
              </motion.g>

              {/* Friendly Subtle LED Smile */}
              <path
                d="M 149 152 Q 160 159 171 152"
                stroke="#22D3EE"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.72"
                filter="url(#cyan-eye-glow)"
              />
            </motion.g>
          </svg>
        </motion.div>

        {/* Ground Shadow Scaling Inversely With Float */}
        <motion.div
          aria-hidden="true"
          animate={{ scaleX: [1.06, 0.84, 1.06], opacity: [0.55, 0.3, 0.55] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-1 h-4 w-44 rounded-full bg-gradient-to-r from-transparent via-[#22D3EE]/30 to-transparent blur-md"
        />
      </motion.div>
    </div>
  );
}
