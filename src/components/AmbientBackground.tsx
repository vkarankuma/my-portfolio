import { useEffect, useRef } from 'react';
import { CircuitBackground } from './CircuitBackground';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: 'purple' | 'cyan' | 'white';
}

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Slow-moving subtle ambient particles
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    let particleRaf = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles: Particle[] = [];

    const initParticles = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(30, Math.max(12, Math.floor((width * height) / 54000)));
      const hues: Particle['hue'][] = ['white', 'white', 'purple', 'cyan'];
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16 - 0.04,
        radius: Math.random() * 1.2 + 0.55,
        alpha: Math.random() * 0.22 + 0.06,
        hue: hues[i % hues.length],
      }));
    };

    const drawParticles = (animate: boolean) => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        if (animate) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        if (p.hue === 'purple') {
          ctx.fillStyle = `rgba(139, 92, 246, ${p.alpha})`;
        } else if (p.hue === 'cyan') {
          ctx.fillStyle = `rgba(34, 211, 238, ${p.alpha})`;
        } else {
          ctx.fillStyle = `rgba(245, 247, 250, ${p.alpha * 0.65})`;
        }
        ctx.fill();
      }
      if (animate) {
        particleRaf = window.requestAnimationFrame(() => drawParticles(true));
      }
    };

    if (canvas && ctx) {
      initParticles();
      drawParticles(!prefersReducedMotion);
      window.addEventListener('resize', initParticles, { passive: true });
    }

    return () => {
      window.removeEventListener('resize', initParticles);
      window.cancelAnimationFrame(particleRaf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Faint technical grid */}
      <div className="bg-tech-grid absolute inset-0" />

      {/* Etched outer-margin PCB circuit traces, micro dot-grid & slow signal pulses */}
      <CircuitBackground />

      {/* Restrained ambient hero radial lighting */}
      <div
        className="animate-ambient-drift absolute -top-48 left-1/2 h-[640px] w-[880px] -translate-x-1/2 rounded-full opacity-35 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle at 38% 45%, rgba(139, 92, 246, 0.2), transparent 58%), radial-gradient(circle at 68% 55%, rgba(34, 211, 238, 0.14), transparent 55%)',
        }}
      />

      {/* Secondary quiet lower glow */}
      <div
        className="absolute bottom-[-220px] right-[-160px] h-[520px] w-[520px] rounded-full opacity-20 blur-[140px]"
        style={{
          background: 'radial-gradient(circle, rgba(34, 211, 238, 0.16), transparent 65%)',
        }}
      />

      {/* Slow ambient particles */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-75" />
    </div>
  );
}
