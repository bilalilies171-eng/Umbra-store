import { useEffect, useState } from 'react';
import { BUSINESS } from '../data/business';
import { Language } from '../data/knowledge';
import { ProductItem } from '../data/products';
import { TRANSLATIONS } from '../i18n/translations';
import { ProductVisualPlaceholder } from './ProductVisualPlaceholder';
import {
  FacebookIcon,
  InstagramIcon,
  PhoneIcon,
  WhatsAppIcon
} from './SocialIcons';

interface ProductDetailModalProps {
  product: ProductItem | null;
  lang: Language;
  onClose: () => void;
  onPrefillOrder: (productName: string) => void;
}

export function ProductDetailModal({
  product,
  lang,
  onClose,
  onPrefillOrder
}: ProductDetailModalProps) {
  const t = TRANSLATIONS[lang];
  const [showAmbientVideo, setShowAmbientVideo] = useState(false);

  useEffect(() => {
    setShowAmbientVideo(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const localizedName = product.name[lang];
  const whatsappText =
    lang === 'ar'
      ? `مرحبًا UMBRA، أود الاستفسار وطلب هذا المنتج: ${localizedName} (${product.volume})`
      : lang === 'en'
      ? `Hello UMBRA, I would like to inquire about and order: ${localizedName} (${product.volume})`
      : `Bonjour UMBRA, je souhaite me renseigner et commander : ${localizedName} (${product.volume})`;

  const whatsappProductHref = `${BUSINESS.links.whatsappDirectBase}?text=${encodeURIComponent(
    whatsappText
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      data-testid="product-detail-modal"
      className="animate-modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1C050E]/80 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-card relative w-full max-w-4xl max-h-[92dvh] overflow-y-auto rounded-2xl bg-[#FEFEFE] text-[#421525] border border-[#FEFEFE]/40 shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
        {/* Top Close Control */}
        <button
          type="button"
          onClick={onClose}
          data-testid="modal-close-btn"
          aria-label={t.collection.modal.close}
          className="absolute top-3.5 end-3.5 z-30 w-11 h-11 rounded-full bg-[#2C0B17]/85 text-[#FEFEFE] hover:bg-[#421525] flex items-center justify-center transition-colors shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#421525]"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Animated Visual / Ambient Video Stage */}
          <div className="lg:col-span-5 relative bg-[#2A0B16] overflow-hidden flex flex-col items-center justify-center p-4 sm:p-5 pb-16">
            {showAmbientVideo ? (
              <video
                src={product.ambientVideo}
                autoPlay
                muted
                loop
                playsInline
                className="w-full aspect-square lg:aspect-[4/5] object-cover rounded-xl shadow-2xl border border-[#FEFEFE]/15"
              />
            ) : product.image ? (
              <div className="relative w-full aspect-square max-w-[420px] rounded-xl overflow-hidden shadow-2xl border border-[#FEFEFE]/15 bg-[#1D050E] group">
                <img
                  src={product.image}
                  alt={localizedName}
                  className="product-card-img-ambient w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(42,11,22,0.08) 0%, rgba(42,11,22,0) 55%, rgba(42,11,22,0.45) 100%)'
                  }}
                />
              </div>
            ) : (
              <div className="w-full aspect-square max-w-[420px] rounded-xl overflow-hidden shadow-2xl border border-[#FEFEFE]/15">
                <ProductVisualPlaceholder
                  brand={product.brand}
                  title={localizedName}
                  volume={product.volume}
                  badgeText={t.collection.pendingPhotoBadge}
                />
              </div>
            )}

            {/* Visual Stage Bottom Controls: Toggle Ambient Video vs Real Photo */}
            <div className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between gap-2">
              <span
                dir="ltr"
                className="px-2.5 py-1.5 rounded-lg bg-[#1F0710]/90 backdrop-blur-md text-[10.5px] sm:text-[11px] font-semibold tracking-wide text-[#FEFEFE] border border-[#FEFEFE]/20 whitespace-nowrap truncate max-w-[58%]"
              >
                {product.brand} • {product.volume}
              </span>

              <button
                type="button"
                onClick={() => setShowAmbientVideo((prev) => !prev)}
                data-testid="modal-toggle-video"
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#FEFEFE] text-[#421525] hover:bg-[#F4EAEF] text-xs font-semibold flex items-center gap-1.5 shadow-lg border border-[#421525]/15 transition-colors shrink-0"
              >
                <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {showAmbientVideo ? (
                    <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm3 10l3.5-4.5 2.5 3 2-2.5L18 15H7z" />
                  ) : (
                    <path d="M8 5v14l11-7-11-7z" />
                  )}
                </svg>
                <span>
                  {showAmbientVideo
                    ? t.collection.modal.showPhoto
                    : t.collection.modal.toggleVideo}
                </span>
              </button>
            </div>
          </div>

          {/* Product Details & Direct Ordering Channels */}
          <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5 pe-10">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#421525]/70">
                  {t.collection.categories[product.category]}
                </span>
                <span className="text-[#421525]/35" aria-hidden="true">
                  •
                </span>
                <span dir="ltr" className="text-xs font-medium text-[#421525]/75">
                  {product.volume}
                </span>
              </div>

              <h3
                id="product-modal-title"
                className="font-display text-xl sm:text-2xl font-semibold text-[#421525] leading-snug mb-2.5 pe-8"
              >
                {localizedName}
              </h3>

              <p className="text-sm text-[#421525]/85 leading-relaxed mb-4">
                {product.description[lang]}
              </p>

              {product.imagePendingConfirm && (
                <p className="mb-3.5 text-xs px-3 py-2 rounded-lg bg-[#421525]/[0.05] border border-[#421525]/15 text-[#421525]/80">
                  {t.collection.pendingPhotoNote}
                </p>
              )}

              {/* Highlights */}
              <div className="mb-4">
                <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#421525]/70 mb-2">
                  {t.collection.modal.highlightsTitle}
                </h4>
                <ul className="space-y-1.5">
                  {product.highlights[lang].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#421525]/90"
                    >
                      <span
                        className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: product.accentHex }}
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Usage Ritual */}
              <div className="rounded-xl border border-[#421525]/15 bg-[#421525]/[0.03] p-3.5 mb-3.5">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#421525] mb-1">
                  {t.collection.modal.usageTitle}
                </p>
                <p className="text-xs sm:text-sm text-[#421525]/85 leading-relaxed">
                  {product.usage[lang]}
                </p>
              </div>

              {/* Zero-price honest confirmation notice */}
              <div className="rounded-xl border border-[#421525]/15 bg-[#421525]/[0.04] px-3.5 py-2.5">
                <p className="text-xs font-semibold text-[#421525]">
                  {t.collection.modal.priceNoteTitle}
                </p>
                <p className="text-xs text-[#421525]/75 mt-0.5 leading-relaxed">
                  {t.collection.modal.priceNoteBody}
                </p>
              </div>
            </div>

            {/* 4 Primary Order / Contact Channels with Official Icons */}
            <div className="pt-4 border-t border-[#421525]/15">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#421525]/75 mb-3">
                {t.collection.modal.orderTitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={whatsappProductHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="modal-order-whatsapp"
                  className="luxury-btn-dark min-h-[48px] px-4 py-2.5 rounded-xl bg-[#421525] text-[#FEFEFE] hover:bg-[#5A1C32] font-semibold text-sm flex items-center justify-center gap-2.5"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>{t.collection.modal.orderWhatsapp}</span>
                </a>

                {BUSINESS.links.instagram && (
                  <a
                    href={BUSINESS.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="modal-order-instagram"
                    className="min-h-[48px] px-4 py-2.5 rounded-xl border border-[#421525]/25 bg-[#FEFEFE] text-[#421525] hover:bg-[#421525]/5 font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors"
                  >
                    <InstagramIcon className="w-5 h-5 shrink-0" />
                    <span>{t.collection.modal.orderInstagram}</span>
                  </a>
                )}

                {BUSINESS.links.facebook && (
                  <a
                    href={BUSINESS.links.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="modal-order-facebook"
                    className="min-h-[48px] px-4 py-2.5 rounded-xl border border-[#421525]/25 bg-[#FEFEFE] text-[#421525] hover:bg-[#421525]/5 font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors"
                  >
                    <FacebookIcon className="w-5 h-5 shrink-0" />
                    <span>{t.collection.modal.orderFacebook}</span>
                  </a>
                )}

                <a
                  href={BUSINESS.links.phoneHref}
                  data-testid="modal-order-phone"
                  className="min-h-[48px] px-4 py-2.5 rounded-xl border border-[#421525]/25 bg-[#FEFEFE] text-[#421525] hover:bg-[#421525]/5 font-semibold text-sm flex items-center justify-center gap-2.5 tabular-nums transition-colors"
                >
                  <PhoneIcon className="w-5 h-5 shrink-0" />
                  <span>{t.collection.modal.orderPhone}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onPrefillOrder(`${localizedName} (${product.volume})`);
                }}
                data-testid="modal-prefill-order"
                className="mt-3 w-full min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold text-[#421525]/80 hover:text-[#421525] hover:bg-[#421525]/5 transition-colors underline underline-offset-4"
              >
                {t.collection.modal.prefillForm}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
