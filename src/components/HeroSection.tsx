import { BUSINESS } from '../data/business';
import { Language } from '../data/knowledge';
import { TRANSLATIONS } from '../i18n/translations';
import { Logo3D } from './Logo3D';
import { WhatsAppIcon } from './SocialIcons';
import { VideoSectionBackdrop } from './VideoSectionBackdrop';
import { WordReveal } from './WordReveal';

interface HeroSectionProps {
  lang: Language;
  videoSrc: string | null;
}

export function HeroSection({ lang, videoSrc }: HeroSectionProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="top"
      className="relative min-h-[100dvh] flex flex-col items-center justify-center px-4 sm:px-6 pt-24 pb-12 overflow-hidden"
    >
      {/* Full-bleed Background Video Layer */}
      <VideoSectionBackdrop
        id="hero-video"
        videoSrc={videoSrc}
        isHero
        parallax={false}
      />

      {/* Subtle architectural hairline frame strictly in logo snow-white above the video */}
      <div
        className="pointer-events-none hidden lg:block absolute inset-x-10 top-24 bottom-10 border border-[#FEFEFE]/15 rounded-3xl z-10"
        aria-hidden="true"
      />

      {/* Foreground Content Floating Above Background Video */}
      <div className="relative z-20 max-w-3xl mx-auto text-center flex flex-col items-center">
        <div className="mb-7 animate-medallion-enter">
          <Logo3D alt={`${BUSINESS.brandName} — ${BUSINESS.tagline}`} />
        </div>

        <div
          className="animate-fade-up flex items-center gap-3 mb-4"
          style={{ animationDelay: '120ms' }}
        >
          <span className="h-px w-6 sm:w-10 bg-[#FEFEFE]/45" aria-hidden="true" />
          <p className="text-xs sm:text-sm tracking-[0.22em] text-[#FEFEFE]/95 font-medium">
            {t.hero.eyebrow}
          </p>
          <span className="h-px w-6 sm:w-10 bg-[#FEFEFE]/45" aria-hidden="true" />
        </div>

        <WordReveal
          as="h1"
          text={t.hero.headline}
          immediate
          staggerMs={55}
          className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold text-[#FEFEFE] leading-[1.2] text-balance mb-5 drop-shadow-[0_4px_24px_rgba(31,7,16,0.65)]"
        />

        <p
          className="animate-fade-up max-w-xl text-sm sm:text-base text-[#FEFEFE]/90 leading-relaxed mb-8 drop-shadow-[0_2px_12px_rgba(31,7,16,0.55)]"
          style={{ animationDelay: '280ms' }}
        >
          {t.hero.subline}
        </p>

        <div
          className="animate-fade-up flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full sm:w-auto"
          style={{ animationDelay: '380ms' }}
        >
          <a
            href="#collection"
            className="luxury-btn-light inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-xl bg-[#FEFEFE] text-[#421525] font-semibold text-sm hover:bg-[#F4EAEF] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEFEFE]"
          >
            {t.nav.collection}
          </a>

          <a
            href={BUSINESS.links.whatsappMessageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-btn-dark inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-xl border border-[#FEFEFE]/45 bg-[#421525]/60 backdrop-blur-sm text-[#FEFEFE] font-semibold text-sm hover:bg-[#FEFEFE]/15 hover:border-[#FEFEFE]/75 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEFEFE]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>{t.hero.ctaWhatsapp}</span>
          </a>
        </div>
      </div>

      {/* Breathing scroll cue floating above background video */}
      <a
        href="#philosophie"
        aria-label={t.hero.scrollCue}
        className="animate-fade-up relative z-20 mt-9 sm:mt-11 inline-flex flex-col items-center gap-2 text-xs text-[#FEFEFE]/85 hover:text-[#FEFEFE] transition-colors min-h-[44px] px-4 justify-center"
        style={{ animationDelay: '580ms' }}
      >
        <span>{t.hero.scrollCue}</span>
        <span
          className="scroll-line-pulse w-px h-6 bg-gradient-to-b from-[#FEFEFE]/95 to-transparent"
          aria-hidden="true"
        />
      </a>
    </section>
  );
}
