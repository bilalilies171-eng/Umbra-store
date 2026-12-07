import { Language } from '../data/knowledge';

const STORAGE_VERSION = 'umbra_v1_';
const VALID_LANGS: Language[] = ['fr', 'ar', 'en'];
const KNOWN_KEYS = new Set([
  `${STORAGE_VERSION}lang`,
  `${STORAGE_VERSION}music_muted`
]);

export function sanitizeStorage(): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && (key.startsWith('umbra_') || key.startsWith('blossom_')) && !KNOWN_KEYS.has(key)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach((key) => window.localStorage.removeItem(key));

    const savedLang = window.localStorage.getItem(`${STORAGE_VERSION}lang`);
    if (savedLang && !VALID_LANGS.includes(savedLang as Language)) {
      window.localStorage.removeItem(`${STORAGE_VERSION}lang`);
    }

    const savedMute = window.localStorage.getItem(`${STORAGE_VERSION}music_muted`);
    if (savedMute && savedMute !== 'true' && savedMute !== 'false') {
      window.localStorage.removeItem(`${STORAGE_VERSION}music_muted`);
    }
  } catch {
    // Ignore storage access restrictions
  }
}

export function getStoredLanguage(defaultLang: Language = 'fr'): Language {
  if (typeof window === 'undefined' || !window.localStorage) return defaultLang;
  try {
    const value = window.localStorage.getItem(`${STORAGE_VERSION}lang`);
    if (value && VALID_LANGS.includes(value as Language)) {
      return value as Language;
    }
  } catch {
    // Ignore
  }
  return defaultLang;
}

export function saveStoredLanguage(lang: Language): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(`${STORAGE_VERSION}lang`, lang);
  } catch {
    // Ignore
  }
}

export function getStoredMusicMuted(): boolean | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const value = window.localStorage.getItem(`${STORAGE_VERSION}music_muted`);
    if (value === 'true') return true;
    if (value === 'false') return false;
  } catch {
    // Ignore
  }
  return null;
}

export function saveStoredMusicMuted(muted: boolean): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(`${STORAGE_VERSION}music_muted`, muted ? 'true' : 'false');
  } catch {
    // Ignore
  }
}
