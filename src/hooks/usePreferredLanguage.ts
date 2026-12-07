import { useCallback, useEffect, useState } from 'react';
import { Language } from '../data/knowledge';
import { TRANSLATIONS } from '../i18n/translations';
import { getStoredLanguage, sanitizeStorage, saveStoredLanguage } from '../utils/storage';

export function usePreferredLanguage() {
  const [lang, setLangState] = useState<Language>(() => {
    sanitizeStorage();
    return getStoredLanguage('fr');
  });

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    saveStoredLanguage(next);
  }, []);

  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;

    const copy = TRANSLATIONS[lang].meta;
    document.title = copy.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', copy.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', copy.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', copy.description);

    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', copy.title);

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', copy.description);
  }, [lang]);

  return { lang, setLang, dir: lang === 'ar' ? ('rtl' as const) : ('ltr' as const) };
}
