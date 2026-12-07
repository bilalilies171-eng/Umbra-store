import { BUSINESS } from '../data/business';
import { Language } from '../data/knowledge';
import { TRANSLATIONS } from '../i18n/translations';
import { PhoneIcon, WhatsAppIcon } from './SocialIcons';
import { VideoSectionBackdrop } from './VideoSectionBackdrop';
import { WordReveal } from './WordReveal';

interface ClosingSectionProps {
  lang: Language;
  videoSrc: string | null;
}

export function ClosingSection({ lang, videoSrc }: ClosingSectionProps) {
  const t = TRANSLATIONS[lang];

  return (
    <section
      id="contact"
      className="relative min-h-[75dvh] flex items-center justify-center px-4 sm:px-6 py-24 overflow-hidden"
    >
      <VideoSectionBackdrop id="closing-video" videoSrc={videoSrc} />

      <div className="relative z-20 max-w-3xl mx-auto text-center">
        <WordReveal
          as="h2"
          text={t.closing.quote}
          staggerMs={50}
          className="font-display text-3xl sm:text-5xl font-semibold text-[#FEFEFE] leading-[1.25] text-balance mb-5"
        />

        <p className="text-sm sm:text-base text-[#FEFEFE]/85 mb-8">
          {t.closing.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
          <a
            href={BUSINESS.links.whatsappMessageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-btn-light inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-xl bg-[#FEFEFE] text-[#421525] font-semibold text-sm hover:bg-[#F4EAEF] whitespace-nowrap"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>{t.closing.ctaWhatsapp}</span>
          </a>

          <a
            href={BUSINESS.links.phoneHref}
            className="luxury-btn-dark inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-xl border border-[#FEFEFE]/35 bg-[#421525]/55 backdrop-blur-sm text-[#FEFEFE] font-semibold text-sm hover:bg-[#FEFEFE]/15 hover:border-[#FEFEFE]/65 whitespace-nowrap tabular-nums"
          >
            <PhoneIcon className="w-4 h-4 shrink-0" />
            <span>{t.closing.ctaCall}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
