import { useEffect, useRef, useState } from 'react';
import { Language } from '../data/knowledge';
import { TRANSLATIONS } from '../i18n/translations';
import { FlagDz, FlagFr, FlagGb } from './SocialIcons';

interface LanguageSwitcherProps {
  lang: Language;
  onChange: (lang: Language) => void;
  compact?: boolean;
  upwards?: boolean;
}

const LANG_OPTIONS: { id: Language; short: string; Flag: typeof FlagFr }[] = [
  { id: 'fr', short: 'FR', Flag: FlagFr },
  { id: 'ar', short: 'AR', Flag: FlagDz },
  { id: 'en', short: 'EN', Flag: FlagGb }
];

export function LanguageSwitcher({
  lang,
  onChange,
  compact = false,
  upwards = false
}: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (!isOpen) return;
    const onOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', onOutsideClick);
    document.addEventListener('touchstart', onOutsideClick);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('mousedown', onOutsideClick);
      document.removeEventListener('touchstart', onOutsideClick);
      document.removeEventListener('keydown', onEscape);
    };
  }, [isOpen]);

  const active = LANG_OPTIONS.find((opt) => opt.id === lang) ?? LANG_OPTIONS[0];
  const ActiveFlag = active.Flag;

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={`${t.language.label}: ${t.language.names[lang]}`}
        data-testid={compact ? 'footer-lang-button' : 'header-lang-button'}
        className={`inline-flex items-center gap-2 min-h-[44px] px-3 rounded-lg border border-[#FEFEFE]/20 bg-[#FEFEFE]/5 hover:bg-[#FEFEFE]/10 text-[#FEFEFE] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEFEFE]/70 ${
          compact ? 'px-2.5' : 'px-3'
        }`}
      >
        <ActiveFlag className="w-5 h-3.5 rounded-[2px] overflow-hidden shrink-0" />
        <span>{active.short}</span>
        <svg
          className={`w-3.5 h-3.5 transition-transform duration-150 ${
            isOpen ? 'rotate-180' : ''
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={t.language.label}
          className={`absolute end-0 ${
            upwards ? 'bottom-full mb-2' : 'top-full mt-2'
          } min-w-[156px] rounded-xl border border-[#FEFEFE]/20 bg-[#2C0B17]/95 backdrop-blur-md shadow-2xl p-1.5 z-50`}
        >
          {LANG_OPTIONS.map((option) => {
            const FlagIcon = option.Flag;
            const selected = option.id === lang;
            return (
              <button
                key={option.id}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => {
                  onChange(option.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-3 min-h-[44px] px-3 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  selected
                    ? 'bg-[#FEFEFE] text-[#421525]'
                    : 'text-[#FEFEFE]/90 hover:bg-[#FEFEFE]/10'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <FlagIcon className="w-5 h-3.5 rounded-[2px] overflow-hidden shrink-0" />
                  <span>{t.language.names[option.id]}</span>
                </span>
                <span className="text-[11px] opacity-75">{option.short}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
