import { useEffect, useRef } from 'react';
import { MEDIA } from '../data/media';

interface Logo3DProps {
  alt: string;
}

export function Logo3D({ alt }: Logo3DProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let hasUserInput = false;
    let permissionRequested = false;
    let rafId = 0;

    const clamp = (val: number, min: number, max: number) =>
      Math.max(min, Math.min(max, val));

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      hasUserInput = true;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      targetY = clamp(nx * 15, -15, 15);
      targetX = clamp(-ny * 15, -15, 15);
    };

    const onOrientation = (e: DeviceOrientationEvent) => {
      if (typeof e.gamma === 'number' && typeof e.beta === 'number') {
        hasUserInput = true;
        targetY = clamp((e.gamma / 45) * 15, -15, 15);
        targetX = clamp(((e.beta - 40) / 45) * 15, -15, 15);
      }
    };

    const attachOrientation = () => {
      window.addEventListener('deviceorientation', onOrientation, { passive: true });
    };

    const requestIOSPermissionOnTouch = () => {
      if (permissionRequested) return;
      permissionRequested = true;
      const DOE = window.DeviceOrientationEvent as unknown as {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      };
      if (DOE && typeof DOE.requestPermission === 'function') {
        DOE.requestPermission()
          .then((res) => {
            if (res === 'granted') attachOrientation();
          })
          .catch(() => {
            // Keep smooth fallback idle motion
          });
      }
    };

    attachOrientation();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('touchstart', requestIOSPermissionOnTouch, {
      once: true,
      passive: true
    });

    let t = 0;
    const animate = () => {
      t += 0.02;
      if (!hasUserInput) {
        targetY = Math.sin(t) * 5;
        targetX = Math.cos(t * 0.8) * 4;
      }
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      card.style.transform = `perspective(900px) rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg)`;
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('deviceorientation', onOrientation);
      window.removeEventListener('touchstart', requestIOSPermissionOnTouch);
    };
  }, []);

  return (
    <div className="relative inline-flex items-center justify-center">
      <div
        ref={cardRef}
        className="umbra-logo-glow relative w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#FEFEFE] p-1.5 border border-[#FEFEFE]/70 overflow-hidden will-change-transform"
      >
        <img
          src={MEDIA.logo}
          alt={alt}
          width={144}
          height={144}
          className="w-full h-full object-cover rounded-full"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
}
