import { Language } from '../data/knowledge';
import { TRANSLATIONS } from '../i18n/translations';
import { Reveal } from './Reveal';
import { LotusDivider } from './SocialIcons';
import { WordReveal } from './WordReveal';

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const t = TRANSLATIONS[lang];

  const pillars = [
    { num: '01', ...t.about.pillars.authenticity },
    { num: '02', ...t.about.pillars.advice },
    { num: '03', ...t.about.pillars.delivery }
  ];

  return (
    <section
      id="apropos"
      className="relative z-20 bg-[#FEFEFE] text-[#421525] py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="max-w-[1140px] mx-auto">
        <div className="max-w-2xl mb-14">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#421525]/70 mb-3">
              {t.about.eyebrow}
            </p>
          </Reveal>
          <WordReveal
            as="h2"
            text={t.about.title}
            staggerMs={42}
            className="font-display text-3xl sm:text-4xl font-semibold text-[#421525] leading-tight text-balance mb-4"
          />
          <Reveal delayMs={180}>
            <p className="text-base text-[#421525]/80 leading-relaxed">
              {t.about.lead}
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#421525]/15 pt-10">
          {pillars.map((pillar, idx) => (
            <Reveal key={pillar.num} delayMs={idx * 120}>
              <article className="group flex flex-col gap-3 p-6 -m-2 rounded-2xl transition-colors duration-300 hover:bg-[#421525]/[0.025]">
                <div className="flex items-center gap-3 text-[#421525]/60">
                  <span className="font-display text-lg font-semibold tabular-nums transition-transform duration-300 group-hover:translate-x-0.5">
                    {pillar.num}.
                  </span>
                  <span
                    className="h-px flex-1 bg-[#421525]/15 transition-colors duration-300 group-hover:bg-[#421525]/40"
                    aria-hidden="true"
                  />
                </div>
                <WordReveal
                  as="h3"
                  text={pillar.title}
                  staggerMs={45}
                  delayBaseMs={idx * 90}
                  className="font-display text-xl font-semibold text-[#421525]"
                />
                <p className="text-sm sm:text-base text-[#421525]/80 leading-relaxed">
                  {pillar.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={240}>
          <div className="mt-14 flex justify-center text-[#421525]/45">
            <LotusDivider />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
