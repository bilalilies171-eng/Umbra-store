import React, { createContext, useCallback, useContext, useRef } from 'react';

interface VideoEntry {
  id: string;
  el: HTMLVideoElement;
  ratio: number;
}

interface VideoCoordinatorContextValue {
  registerVideo: (id: string, el: HTMLVideoElement) => void;
  unregisterVideo: (id: string) => void;
  reportVisibility: (id: string, ratio: number) => void;
}

const VideoCoordinatorContext = createContext<VideoCoordinatorContextValue | null>(null);

export function VideoCoordinatorProvider({ children }: { children: React.ReactNode }) {
  const videosRef = useRef<Map<string, VideoEntry>>(new Map());
  const activeIdRef = useRef<string | null>(null);

  const syncPlayback = useCallback(() => {
    let bestId: string | null = null;
    let bestRatio = 0.05;

    videosRef.current.forEach((entry, id) => {
      if (entry.ratio > bestRatio) {
        bestRatio = entry.ratio;
        bestId = id;
      }
    });

    if (activeIdRef.current !== bestId) {
      activeIdRef.current = bestId;
    }

    videosRef.current.forEach((entry, id) => {
      if (id === bestId && !document.hidden) {
        if (entry.el.paused) {
          const playPromise = entry.el.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {
              // Ignore browser autoplay rejection before interaction
            });
          }
        }
      } else if (!entry.el.paused) {
        entry.el.pause();
      }
    });
  }, []);

  const registerVideo = useCallback(
    (id: string, el: HTMLVideoElement) => {
      videosRef.current.set(id, { id, el, ratio: 0 });
      syncPlayback();
    },
    [syncPlayback]
  );

  const unregisterVideo = useCallback(
    (id: string) => {
      videosRef.current.delete(id);
      syncPlayback();
    },
    [syncPlayback]
  );

  const reportVisibility = useCallback(
    (id: string, ratio: number) => {
      const entry = videosRef.current.get(id);
      if (entry) {
        entry.ratio = ratio;
        syncPlayback();
      }
    },
    [syncPlayback]
  );

  return (
    <VideoCoordinatorContext.Provider
      value={{ registerVideo, unregisterVideo, reportVisibility }}
    >
      {children}
    </VideoCoordinatorContext.Provider>
  );
}

export function useVideoCoordinator() {
  const ctx = useContext(VideoCoordinatorContext);
  if (!ctx) {
    throw new Error('useVideoCoordinator must be used within VideoCoordinatorProvider');
  }
  return ctx;
}
