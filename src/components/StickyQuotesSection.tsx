import { useEffect, useRef, useState } from 'react';
import { Language } from '../data/knowledge';
import { TRANSLATIONS } from '../i18n/translations';
import { ExtraInterlude } from '../utils/videoDistribution';
import { LotusDivider } from './SocialIcons';
import { VideoSectionBackdrop } from './VideoSectionBackdrop';
import { WordReveal } from './WordReveal';

interface StickyQuotesSectionProps {
  lang: Language;
  videoSrc: string | null;
  interludes?: ExtraInterlude[];
}

export function StickyQuotesSection({
  lang,
  videoSrc,
  interludes = []
}: StickyQuotesSectionProps) {
  const t = TRANSLATIONS[lang];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let rafId = 0;

    const updateIndex = () => {
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(scrollable, Math.max(0, -rect.top));
      const ratio = passed / scrollable;
      setScrollRatio(ratio);
      const idx = ratio < 0.34 ? 0 : ratio < 0.68 ? 1 : 2;
      setActiveIndex(idx);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateIndex);
    };

    updateIndex();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <section
        id="philosophie"
        ref={containerRef}
        aria-label={t.quotes.sectionLabel}
        className="relative min-h-[160dvh] md:min-h-[210dvh]"
      >
        <div className="sticky top-0 h-[100dvh] flex items-center justify-center px-4 sm:px-6 overflow-hidden">
          {/* Full-bleed background video underneath the quotes */}
          <VideoSectionBackdrop id="quotes-sticky-video" videoSrc={videoSrc} />

          <div className="relative z-20 max-w-4xl mx-auto text-center w-full">
            <div className="flex items-center justify-center gap-4 text-[#FEFEFE]/85 mb-7">
              <span className="text-xs font-medium tracking-[0.2em] tabular-nums">
                0{activeIndex + 1} / 03
              </span>
              <LotusDivider className="w-11 h-5" />
            </div>

            <div className="relative min-h-[170px] sm:min-h-[210px] flex items-center justify-center px-2">
              <div key={`${lang}-${activeIndex}`} className="w-full">
                <WordReveal
                  as="blockquote"
                  text={t.quotes.items[activeIndex]}
                  immediate
                  staggerMs={38}
                  className="font-display text-2xl sm:text-4xl lg:text-5xl font-medium text-[#FEFEFE] leading-[1.35] text-balance drop-shadow-[0_4px_24px_rgba(31,7,16,0.65)]"
                />
              </div>
            </div>

            {/* Smooth scroll-linked chapter progress bar */}
            <div className="mt-10 flex flex-col items-center gap-3" aria-hidden="true">
              <div className="flex items-center justify-center gap-2.5">
                {t.quotes.items.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-[2px] rounded-full transition-all duration-500 ${
                      activeIndex === idx ? 'w-12 bg-[#FEFEFE]' : 'w-4 bg-[#FEFEFE]/35'
                    }`}
                  />
                ))}
              </div>
              <div className="w-36 h-px bg-[#FEFEFE]/20 overflow-hidden">
                <div
                  className="h-full bg-[#FEFEFE]/80 origin-left transition-transform duration-75"
                  style={{ transform: `scaleX(${Math.max(0.08, scrollRatio)})` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {interludes.map((item) => (
        <section
          key={item.id}
          className="relative min-h-[75dvh] flex items-center justify-center px-4 sm:px-6 overflow-hidden border-t border-[#FEFEFE]/10"
        >
          <VideoSectionBackdrop id={item.id} videoSrc={item.videoSrc} />
          <div className="relative z-20 max-w-4xl mx-auto text-center">
            <WordReveal
              as="blockquote"
              text={t.quotes.items[item.quoteIndex]}
              staggerMs={42}
              className="font-display text-2xl sm:text-4xl font-medium text-[#FEFEFE] leading-[1.35] text-balance drop-shadow-[0_4px_24px_rgba(31,7,16,0.65)]"
            />
          </div>
        </section>
      ))}
    </>
  );
}
