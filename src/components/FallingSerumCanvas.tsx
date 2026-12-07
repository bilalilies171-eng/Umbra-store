import { useEffect, useRef } from 'react';

interface SerumParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  swayPhase: number;
  swayFreq: number;
  tilt: number;
  alpha: number;
  kind: 'drop' | 'pearl';
  tone: string;
  soft: boolean;
}

// Strictly UMBRA logo palette only (#FEFEFE pure snow-ivory & #421525 burgundy tones)
const SERUM_TONES = ['#FEFEFE', '#F4EAEF', 'rgba(254, 254, 254, 0.85)', '#FEFEFE'];

export function FallingSerumCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 768 ? 14 : 26;
    const particles: SerumParticle[] = Array.from({ length: count }, (_, i) => {
      const depth = (i % 10) / 10 + Math.random() * 0.1;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: 3.4 + depth * 5.2,
        speedY: 0.45 + depth * 0.9,
        speedX: (Math.random() - 0.5) * 0.12,
        swayPhase: Math.random() * Math.PI * 2,
        swayFreq: 0.01 + Math.random() * 0.012,
        tilt: (Math.random() - 0.5) * 0.1,
        alpha: 0.18 + depth * 0.34,
        kind: i % 3 === 0 ? 'pearl' : 'drop',
        tone: SERUM_TONES[i % SERUM_TONES.length],
        soft: depth < 0.28
      };
    });

    let rafId = 0;
    let paused = document.hidden;

    const drawDroplet = (p: SerumParticle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.globalAlpha = p.alpha;

      if (p.soft) {
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 1.4);
        grad.addColorStop(0, '#FEFEFE');
        grad.addColorStop(1, 'rgba(254, 254, 254, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 1.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      if (p.kind === 'pearl') {
        const pearlGrad = ctx.createRadialGradient(
          -p.size * 0.25,
          -p.size * 0.25,
          p.size * 0.1,
          0,
          0,
          p.size * 0.72
        );
        pearlGrad.addColorStop(0, '#FEFEFE');
        pearlGrad.addColorStop(0.55, 'rgba(254, 254, 254, 0.72)');
        pearlGrad.addColorStop(1, 'rgba(66, 21, 37, 0.12)');
        ctx.fillStyle = pearlGrad;
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.72, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.rotate(p.tilt);

        const trailGrad = ctx.createLinearGradient(0, -p.size * 2.3, 0, -p.size * 0.65);
        trailGrad.addColorStop(0, 'rgba(254, 254, 254, 0)');
        trailGrad.addColorStop(1, 'rgba(254, 254, 254, 0.78)');
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = Math.max(0.8, p.size * 0.14);
        ctx.beginPath();
        ctx.moveTo(0, -p.size * 2.3);
        ctx.lineTo(0, -p.size * 0.65);
        ctx.stroke();

        const dropGrad = ctx.createLinearGradient(0, -p.size, 0, p.size);
        dropGrad.addColorStop(0, 'rgba(254, 254, 254, 0.92)');
        dropGrad.addColorStop(0.65, p.tone);
        dropGrad.addColorStop(1, 'rgba(244, 234, 239, 0.9)');
        ctx.fillStyle = dropGrad;

        ctx.beginPath();
        ctx.moveTo(0, -p.size * 1.05);
        ctx.bezierCurveTo(
          p.size * 0.62,
          -p.size * 0.12,
          p.size * 0.64,
          p.size * 0.82,
          0,
          p.size * 0.92
        );
        ctx.bezierCurveTo(
          -p.size * 0.64,
          p.size * 0.82,
          -p.size * 0.62,
          -p.size * 0.12,
          0,
          -p.size * 1.05
        );
        ctx.fill();

        ctx.globalAlpha = Math.min(0.95, p.alpha * 1.65);
        ctx.fillStyle = '#FEFEFE';
        ctx.beginPath();
        ctx.ellipse(
          -p.size * 0.18,
          p.size * 0.16,
          p.size * 0.12,
          p.size * 0.28,
          -0.2,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      ctx.restore();
    };

    const tick = () => {
      if (paused) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.swayPhase += p.swayFreq;
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.swayPhase) * 0.24;

        if (p.y > height + 24) {
          p.y = -24;
          p.x = Math.random() * width;
        }
        if (p.x > width + 24) p.x = -24;
        if (p.x < -24) p.x = width + 24;

        drawDroplet(p);
      }

      rafId = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    if (!paused) rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="serum-canvas"
      className="fixed inset-0 w-full h-full pointer-events-none z-10"
      aria-hidden="true"
    />
  );
}
