import { MouseEvent, useState } from 'react';
import { BUSINESS } from '../data/business';
import { Language } from '../data/knowledge';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  ProductCategoryId,
  ProductItem
} from '../data/products';
import { TRANSLATIONS } from '../i18n/translations';
import { ProductDetailModal } from './ProductDetailModal';
import { ProductVisualPlaceholder } from './ProductVisualPlaceholder';
import { Reveal } from './Reveal';
import {
  FacebookIcon,
  InstagramIcon,
  PhoneIcon,
  WhatsAppIcon
} from './SocialIcons';
import { VideoSectionBackdrop } from './VideoSectionBackdrop';
import { WordReveal } from './WordReveal';

interface CollectionSectionProps {
  lang: Language;
  collectionVideoSrc: string | null;
  ritualVideoSrc: string | null;
  onPrefillOrder: (productLabel: string) => void;
}

interface ProductCardProps {
  item: ProductItem;
  lang: Language;
  index: number;
  onSelect: (item: ProductItem) => void;
}

function ProductCard({ item, lang, index, onSelect }: ProductCardProps) {
  const t = TRANSLATIONS[lang];
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    const ry = (px - 0.5) * 9;
    const rx = (0.5 - py) * 9;
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      hovered: true
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  return (
    <div style={{ perspective: '1100px' }}>
      <button
        type="button"
        onClick={() => onSelect(item)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        data-testid={`product-card-${item.id}`}
        style={{
          transform: tilt.hovered
            ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(
                2
              )}deg) translateY(-6px)`
            : 'rotateX(0deg) rotateY(0deg) translateY(0px)',
          transition: tilt.hovered
            ? 'transform 0.14s ease-out, box-shadow 0.35s ease'
            : 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease',
          animationDelay: `${Math.min(index * 60, 420)}ms`
        }}
        className="group relative w-full h-full text-start rounded-2xl bg-[#FEFEFE] text-[#421525] overflow-hidden border border-[#FEFEFE]/40 shadow-[0_20px_50px_-18px_rgba(0,0,0,0.5)] hover:shadow-[0_28px_68px_-14px_rgba(24,5,12,0.72)] flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEFEFE]"
      >
        {/* Interactive Pointer Halo */}
        <div
          className="absolute inset-0 pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(254, 254, 254, 0.22), transparent 70%)`
          }}
          aria-hidden="true"
        />

        {/* Animated Product Visual Frame */}
        <div className="relative w-full aspect-square bg-[#2C0B17] overflow-hidden">
          {item.image ? (
            <img
              src={item.image}
              alt={item.name[lang]}
              loading="eager"
              decoding="async"
              className="product-card-img-ambient w-full h-full object-cover"
              style={{ animationDelay: `${(index % 5) * 0.65}s` }}
            />
          ) : (
            <div className="product-card-img-ambient w-full h-full">
              <ProductVisualPlaceholder
                brand={item.brand}
                title={item.name[lang]}
                volume={item.volume}
                badgeText={t.collection.pendingPhotoBadge}
                compact
              />
            </div>
          )}

          {/* Subtle luxury vignette & specular sweep */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(44,11,23,0.1) 0%, rgba(44,11,23,0) 55%, rgba(44,11,23,0.58) 100%)'
            }}
            aria-hidden="true"
          />
          <div className="product-card-sheen" aria-hidden="true" />

          {/* Clean top-corner volume / brand strip */}
          <div className="absolute inset-x-3.5 bottom-3 z-20 flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-md bg-[#1D050E]/75 backdrop-blur-md text-[11px] font-semibold tracking-wider text-[#FEFEFE] border border-[#FEFEFE]/20">
              {item.brand}
            </span>
            <span
              dir="ltr"
              className="px-2.5 py-1 rounded-md bg-[#FEFEFE]/90 text-[11px] font-semibold text-[#421525]"
            >
              {item.volume}
            </span>
          </div>
        </div>

        {/* Product Narrative & Quick Contact Affordance (Zero Prices) */}
        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#421525]/60 mb-1.5">
              {t.collection.categories[item.category]}
            </p>
            <h3 className="font-display text-lg font-semibold text-[#421525] leading-snug mb-2 group-hover:text-[#631B35] transition-colors">
              {item.name[lang]}
            </h3>
            <p className="text-xs sm:text-sm text-[#421525]/80 leading-relaxed line-clamp-2">
              {item.subtitle[lang]}
            </p>
          </div>

          <div className="pt-3 border-t border-[#421525]/10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#421525]">
              <span>{t.collection.viewDetails}</span>
              <span
                className="inline-block transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              >
                {lang === 'ar' ? '←' : '→'}
              </span>
            </span>

            {/* Official direct ordering channels preview icons */}
            <span
              className="inline-flex items-center gap-1.5 text-[#421525]/60 group-hover:text-[#421525] transition-colors"
              aria-hidden="true"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <InstagramIcon className="w-3.5 h-3.5" />
              <FacebookIcon className="w-3.5 h-3.5" />
              <PhoneIcon className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}

export function CollectionSection({
  lang,
  collectionVideoSrc,
  ritualVideoSrc,
  onPrefillOrder
}: CollectionSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId>('all');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const t = TRANSLATIONS[lang];

  const visibleProducts =
    selectedCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      {/* Curated Collection & Category Filter */}
      <section
        id="collection"
        className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-x-clip"
      >
        {/* Full-screen sticky cover video behind the product cards */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
            <VideoSectionBackdrop
              id="collection-video"
              videoSrc={collectionVideoSrc}
              parallax={false}
            />
          </div>
        </div>

        <div className="relative z-20 max-w-[1160px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-11">
            <div>
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#FEFEFE]/75 mb-2">
                  {t.collection.eyebrow}
                </p>
              </Reveal>
              <WordReveal
                as="h2"
                text={t.collection.title}
                staggerMs={42}
                className="font-display text-3xl sm:text-4xl font-semibold text-[#FEFEFE] text-balance"
              />
              <Reveal delayMs={140}>
                <p className="mt-2 text-sm sm:text-base text-[#FEFEFE]/85 max-w-xl">
                  {t.collection.subtitle}
                </p>
              </Reveal>
            </div>

            {/* Interactive filter tabs via explicit onClick */}
            <Reveal delayMs={180}>
              <div
                role="tablist"
                aria-label={t.collection.title}
                className="flex flex-wrap items-center gap-2"
              >
                {PRODUCT_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(cat.id)}
                      data-testid={`filter-${cat.id}`}
                      className={`min-h-[44px] px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEFEFE] ${
                        active
                          ? 'bg-[#FEFEFE] text-[#421525] shadow-md'
                          : 'border border-[#FEFEFE]/25 bg-[#421525]/60 text-[#FEFEFE]/90 hover:bg-[#FEFEFE]/15 hover:border-[#FEFEFE]/45'
                      }`}
                    >
                      {t.collection.categories[cat.id]}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {visibleProducts.length > 0 ? (
            <div
              key={selectedCategory}
              data-testid="products-grid"
              className="animate-panel-in grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
            >
              {visibleProducts.map((item, idx) => (
                <Reveal key={item.id} delayMs={(idx % 3) * 95} className="h-full">
                  <ProductCard
                    item={item}
                    lang={lang}
                    index={idx}
                    onSelect={setActiveProduct}
                  />
                </Reveal>
              ))}
            </div>
          ) : (
              <div
                key={selectedCategory}
                data-testid="collection-empty-state"
                className="animate-panel-in rounded-2xl border border-[#FEFEFE]/20 bg-[#2C0B17]/75 backdrop-blur-md p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-2xl"
              >
                <p className="text-xs font-medium tracking-[0.18em] text-[#FEFEFE]/65 mb-2">
                  {t.collection.categories[selectedCategory]}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#FEFEFE] mb-3">
                  {t.collection.emptyTitle}
                </h3>
                <p className="text-sm sm:text-base text-[#FEFEFE]/85 leading-relaxed mb-7">
                  {t.collection.emptyBody}
                </p>
                <a
                  href={BUSINESS.links.whatsappMessageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="luxury-btn-light inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-xl bg-[#FEFEFE] text-[#421525] font-semibold text-sm hover:bg-[#F4EAEF] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEFEFE]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{t.collection.emptyCta}</span>
                </a>
              </div>
            )}
        </div>
      </section>

      {/* Bespoke Care & Payment Options Band */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden border-t border-[#FEFEFE]/10">
        <VideoSectionBackdrop id="rituals-video" videoSrc={ritualVideoSrc} />

        <div className="relative z-20 max-w-[1160px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <Reveal className="lg:col-span-7 flex">
            <div className="w-full rounded-2xl border border-[#FEFEFE]/25 bg-[#2C0B17]/65 backdrop-blur-md p-7 sm:p-10 flex flex-col justify-between shadow-xl">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#FEFEFE]/75 mb-2">
                  {t.collection.ritualEyebrow}
                </p>
                <WordReveal
                  as="h3"
                  text={t.collection.ritualTitle}
                  staggerMs={38}
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#FEFEFE] mb-4 text-balance"
                />
                <p className="text-sm sm:text-base text-[#FEFEFE]/85 leading-relaxed mb-7">
                  {t.collection.ritualBody}
                </p>
              </div>
              <div>
                <a
                  href="#commander"
                  className="luxury-btn-light inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-xl bg-[#FEFEFE] text-[#421525] font-semibold text-sm hover:bg-[#F4EAEF] whitespace-nowrap"
                >
                  {t.collection.ritualCta}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={140} className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl border border-[#FEFEFE]/20 bg-[#FEFEFE] text-[#421525] p-7 sm:p-10 flex flex-col justify-between shadow-xl">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#421525]/70 mb-4">
                  {t.collection.paymentEyebrow}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 mb-5">
                  {BUSINESS.paymentBadges.map((badge) => (
                    <div
                      key={badge.id}
                      className="flex items-center justify-between px-4 py-3 rounded-xl border border-[#421525]/15 bg-[#421525]/[0.03] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#421525]/35"
                    >
                      <span className="font-semibold text-sm text-[#421525]">
                        {badge.label}
                      </span>
                      <span className="text-[11px] font-bold tracking-wider uppercase text-[#421525]/75 px-2.5 py-1 rounded border border-[#421525]/20">
                        {badge.id === 'visa'
                          ? 'VISA'
                          : badge.id === 'baridimob'
                          ? 'BM'
                          : 'CCP'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#421525]/75 leading-relaxed">
                {t.collection.paymentNote}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <ProductDetailModal
        product={activeProduct}
        lang={lang}
        onClose={() => setActiveProduct(null)}
        onPrefillOrder={onPrefillOrder}
      />
    </>
  );
}
