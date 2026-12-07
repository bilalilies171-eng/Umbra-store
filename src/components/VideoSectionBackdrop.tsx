import { useEffect, useRef, useState } from 'react';
import { useVideoCoordinator } from '../hooks/useVideoCoordinator';

interface VideoSectionBackdropProps {
  id: string;
  videoSrc: string | null;
  isHero?: boolean;
  parallax?: boolean;
}

const BURGUNDY_POSTER =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='9'%3E%3Crect width='16' height='9' fill='%23421525'/%3E%3C/svg%3E";

export function VideoSectionBackdrop({
  id,
  videoSrc,
  isHero = false,
  parallax = true
}: VideoSectionBackdropProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [nearViewport, setNearViewport] = useState(isHero);
  const [videoReady, setVideoReady] = useState(false);
  const { registerVideo, unregisterVideo, reportVisibility } = useVideoCoordinator();

  useEffect(() => {
    if (isHero || nearViewport) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setNearViewport(true);
      return;
    }

    const prefetchObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNearViewport(true);
          prefetchObserver.disconnect();
        }
      },
      { rootMargin: '1100px 0px' }
    );

    prefetchObserver.observe(el);
    return () => prefetchObserver.disconnect();
  }, [isHero, nearViewport]);

  useEffect(() => {
    const videoEl = videoRef.current;
    const containerEl = containerRef.current;
    if (!videoSrc || !nearViewport || !videoEl || !containerEl) return;

    setVideoReady(videoEl.readyState >= 2);
    registerVideo(id, videoEl);

    if (isHero && videoEl.paused) {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          reportVisibility(id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
      },
      { threshold: [0, 0.08, 0.25, 0.5, 0.75, 1] }
    );

    observer.observe(containerEl);

    return () => {
      observer.disconnect();
      unregisterVideo(id);
    };
  }, [id, videoSrc, nearViewport, isHero, registerVideo, unregisterVideo, reportVisibility]);

  useEffect(() => {
    if (!parallax || !videoRef.current || !containerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const updateParallax = () => {
      const container = containerRef.current;
      const vid = videoRef.current;
      if (!container || !vid) return;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const centerProgress = (rect.top + rect.height / 2 - vh / 2) / vh;
      const offset = Math.max(-24, Math.min(24, centerProgress * -20));
      vid.style.transform = `scale(1.06) translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [parallax, nearViewport]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden bg-[#421525] pointer-events-none z-0"
      aria-hidden="true"
    >
      <div className="absolute inset-0 burgundy-ambient-bg" />

      {videoSrc && nearViewport && (
        <video
          key={videoSrc}
          ref={videoRef}
          src={videoSrc}
          muted
          loop
          playsInline
          autoPlay={isHero}
          preload={isHero ? 'auto' : 'metadata'}
          poster={BURGUNDY_POSTER}
          onCanPlay={() => setVideoReady(true)}
          onLoadedData={() => setVideoReady(true)}
          data-testid={isHero ? 'hero-bg-video' : undefined}
          className={`relative w-full h-full object-cover transition-opacity duration-500 ease-out will-change-transform ${
            videoReady ? 'opacity-95' : 'opacity-0'
          }`}
          style={{ transform: parallax ? 'scale(1.06)' : 'scale(1.02)' }}
        />
      )}

      {/* Balanced burgundy veil strictly matching logo palette: vivid video cover + crisp text contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(66,21,37,0.24) 0%, rgba(44,11,23,0.48) 72%, rgba(34,8,18,0.68) 100%), linear-gradient(180deg, rgba(44,11,23,0.5) 0%, rgba(66,21,37,0.22) 50%, rgba(34,8,18,0.62) 100%)'
        }}
      />
    </div>
  );
}
