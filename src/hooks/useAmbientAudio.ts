import { useCallback, useEffect, useRef, useState } from 'react';
import { MEDIA } from '../data/media';
import { getStoredMusicMuted, saveStoredMusicMuted } from '../utils/storage';

const NORMAL_VOLUME = 0.55;
const DUCKED_VOLUME = 0.085; // ~15% of normal volume

export function useAmbientAudio(isDucked: boolean) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState<boolean>(() => getStoredMusicMuted() === true);
  const [currentTime, setCurrentTime] = useState(0);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const rampRafRef = useRef<number>(0);
  const isPlayingRef = useRef(false);
  const userMutedRef = useRef(userMuted);
  const isDuckedRef = useRef(isDucked);

  useEffect(() => {
    userMutedRef.current = userMuted;
  }, [userMuted]);

  const rampVolumeTo = useCallback((targetVolume: number, durationMs = 420, onDone?: () => void) => {
    const audio = audioElRef.current;
    if (!audio) {
      onDone?.();
      return;
    }
    if (rampRafRef.current) cancelAnimationFrame(rampRafRef.current);

    const startVol = audio.volume;
    const delta = targetVolume - startVol;
    if (Math.abs(delta) < 0.01) {
      audio.volume = Math.max(0, Math.min(1, targetVolume));
      onDone?.();
      return;
    }

    const startTime = performance.now();
    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      audio.volume = Math.max(0, Math.min(1, startVol + delta * eased));
      if (t < 1) {
        rampRafRef.current = requestAnimationFrame(step);
      } else {
        rampRafRef.current = 0;
        onDone?.();
      }
    };
    rampRafRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    isDuckedRef.current = isDucked;
    if (audioElRef.current && isPlayingRef.current) {
      rampVolumeTo(isDucked ? DUCKED_VOLUME : NORMAL_VOLUME, 450);
    }
  }, [isDucked, rampVolumeTo]);

  const ensureAudioElement = useCallback((): HTMLAudioElement | null => {
    if (!MEDIA.audio) return null;
    if (!audioElRef.current) {
      const audio = new Audio(MEDIA.audio);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0;
      audio.addEventListener('timeupdate', () => {
        setCurrentTime(audio.currentTime);
      });
      audioElRef.current = audio;
    }
    return audioElRef.current;
  }, []);

  const attemptStart = useCallback(async (): Promise<boolean> => {
    if (userMutedRef.current) return false;
    const audio = ensureAudioElement();
    if (!audio) return false;

    try {
      audio.volume = 0;
      await audio.play();
      isPlayingRef.current = true;
      setIsPlaying(true);
      rampVolumeTo(isDuckedRef.current ? DUCKED_VOLUME : NORMAL_VOLUME, 650);
      return true;
    } catch {
      return false;
    }
  }, [ensureAudioElement, rampVolumeTo]);

  const togglePlay = useCallback(async () => {
    const audio = ensureAudioElement();
    if (!audio) return;

    if (isPlayingRef.current) {
      setUserMuted(true);
      userMutedRef.current = true;
      saveStoredMusicMuted(true);
      isPlayingRef.current = false;
      setIsPlaying(false);
      rampVolumeTo(0, 260, () => {
        if (!isPlayingRef.current) {
          audio.pause();
        }
      });
    } else {
      setUserMuted(false);
      userMutedRef.current = false;
      saveStoredMusicMuted(false);
      await attemptStart();
    }
  }, [attemptStart, ensureAudioElement, rampVolumeTo]);

  useEffect(() => {
    if (userMuted) return;

    let started = false;
    const cleanup = () => {
      window.removeEventListener('pointerdown', onFirstInteraction);
      window.removeEventListener('touchstart', onFirstInteraction);
      window.removeEventListener('keydown', onFirstInteraction);
      window.removeEventListener('scroll', onFirstInteraction);
    };

    const onFirstInteraction = async () => {
      if (started || userMutedRef.current || isPlayingRef.current) return;
      const ok = await attemptStart();
      if (ok) {
        started = true;
        cleanup();
      }
    };

    void attemptStart().then((ok) => {
      if (ok) {
        started = true;
      } else {
        window.addEventListener('pointerdown', onFirstInteraction, { passive: true });
        window.addEventListener('touchstart', onFirstInteraction, { passive: true });
        window.addEventListener('keydown', onFirstInteraction, { passive: true });
        window.addEventListener('scroll', onFirstInteraction, { passive: true });
      }
    });

    return cleanup;
  }, [attemptStart, userMuted]);

  useEffect(() => {
    return () => {
      if (rampRafRef.current) cancelAnimationFrame(rampRafRef.current);
      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current.src = '';
        audioElRef.current = null;
      }
    };
  }, []);

  return { isPlaying, togglePlay, currentTime };
}
