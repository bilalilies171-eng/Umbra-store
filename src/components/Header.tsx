import { useEffect, useState } from 'react';
import { BUSINESS } from '../data/business';
import { Language } from '../data/knowledge';
import { MEDIA } from '../data/media';
import { TRANSLATIONS } from '../i18n/translations';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export function Header({
  lang,
  onChangeLang,
  isMusicPlaying,
  onToggleMusic
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(y > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#philosophie', label: t.nav.philosophy },
    { href: '#apropos', label: t.nav.about },
    { href: '#collection', label: t.nav.collection },
    { href: '#commander', label: t.nav.order }
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 backdrop-blur-md ${
        scrolled
          ? 'bg-[#2C0B17]/95 border-b border-[#FEFEFE]/15 shadow-lg'
          : 'bg-[#2C0B17]/65 border-b border-[#FEFEFE]/10'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEFEFE]/70 rounded-lg"
        >
          <span className="w-8 h-8 rounded-full bg-[#FEFEFE] p-0.5 overflow-hidden shrink-0 border border-[#FEFEFE]/50">
            <img
              src={MEDIA.logo}
              alt={BUSINESS.brandName}
              width={32}
              height={32}
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </span>
          <span className="font-display text-lg font-bold tracking-wider text-[#FEFEFE]">
            {BUSINESS.brandName}
          </span>
        </a>

        {/* Zone 2: Clean single-line anchor links */}
        <nav
          aria-label="Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#FEFEFE]/85"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-2 whitespace-nowrap shrink-0 hover:text-[#FEFEFE] border-b border-transparent hover:border-[#FEFEFE]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEFEFE]/70 rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Controls (Language + Music + Mobile Menu Toggle) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={isMusicPlaying ? t.music.pause : t.music.play}
            aria-pressed={isMusicPlaying}
            data-testid="header-music-button"
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#FEFEFE]/20 bg-[#FEFEFE]/5 hover:bg-[#FEFEFE]/15 text-[#FEFEFE] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEFEFE]/70"
          >
            {isMusicPlaying ? (
              <span className="flex items-end gap-[3px] h-4" aria-hidden="true">
                <span className="w-[2.5px] h-full bg-[#FEFEFE] rounded-full eq-bar" />
                <span
                  className="w-[2.5px] h-full bg-[#FEFEFE] rounded-full eq-bar"
                  style={{ animationDelay: '0.2s' }}
                />
                <span
                  className="w-[2.5px] h-full bg-[#FEFEFE] rounded-full eq-bar"
                  style={{ animationDelay: '0.4s' }}
                />
              </span>
            ) : (
              <svg
                className="w-4 h-4 opacity-80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M11 5 6 9H2v6h4l5 4V5z" strokeLinejoin="round" />
                <path d="m22 9-6 6M16 9l6 6" strokeLinecap="round" />
              </svg>
            )}
          </button>

          <LanguageSwitcher lang={lang} onChange={onChangeLang} />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            data-testid="mobile-menu-toggle"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#FEFEFE]/20 bg-[#FEFEFE]/5 hover:bg-[#FEFEFE]/15 text-[#FEFEFE] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEFEFE]/70"
          >
            {mobileMenuOpen ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden bg-[#2C0B17]/95 backdrop-blur-md border-b border-[#FEFEFE]/15 px-4 py-3 flex flex-col gap-1"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-[44px] flex items-center px-3 rounded-lg text-sm font-medium text-[#FEFEFE]/90 hover:bg-[#FEFEFE]/10 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
