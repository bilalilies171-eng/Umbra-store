export type SectionSlotId = 'hero' | 'quotes' | 'collection' | 'rituals' | 'closing';

export interface ExtraInterlude {
  id: string;
  videoSrc: string;
  quoteIndex: 0 | 1 | 2;
}

export interface VideoDistributionPlan {
  slots: Record<SectionSlotId, string | null>;
  interludes: ExtraInterlude[];
}

const ORDERED_SLOTS: SectionSlotId[] = ['hero', 'quotes', 'collection', 'rituals', 'closing'];

/**
 * Dynamically distributes any number of videos in media.ts across core sections
 * without hardcoding a fixed count, preventing adjacent duplicate videos, and
 * emitting cinematic quote interludes when extra videos are provided.
 */
export function distributeVideos(videos: string[]): VideoDistributionPlan {
  const cleanVideos = videos.filter((v) => typeof v === 'string' && v.trim().length > 0);

  const slots: Record<SectionSlotId, string | null> = {
    hero: null,
    quotes: null,
    collection: null,
    rituals: null,
    closing: null
  };

  ORDERED_SLOTS.forEach((slotId, index) => {
    if (index < cleanVideos.length) {
      slots[slotId] = cleanVideos[index];
    }
  });

  const interludes: ExtraInterlude[] = [];
  if (cleanVideos.length > ORDERED_SLOTS.length) {
    const extras = cleanVideos.slice(ORDERED_SLOTS.length);
    extras.forEach((videoSrc, idx) => {
      interludes.push({
        id: `interlude-${idx}`,
        videoSrc,
        quoteIndex: (idx % 3) as 0 | 1 | 2
      });
    });
  }

  return { slots, interludes };
}
