import { FormEvent, useEffect, useState } from 'react';
import { BUSINESS } from '../data/business';
import { Language } from '../data/knowledge';
import { TRANSLATIONS } from '../i18n/translations';
import {
  buildOrderMessage,
  OrderFormInput,
  OrderTab,
  OrderValidationErrors,
  validateOrderForm
} from '../utils/orderValidation';
import { MailIcon, PhoneIcon, WhatsAppIcon } from './SocialIcons';
import { Reveal } from './Reveal';
import { WordReveal } from './WordReveal';

interface OrderSectionProps {
  lang: Language;
  preselectedProduct?: string | null;
}

const INITIAL_INPUT: Omit<OrderFormInput, 'tab'> = {
  name: '',
  phone: '',
  city: '',
  occasion: '',
  date: '',
  recipient: '',
  cardNote: '',
  notes: ''
};

export function OrderSection({ lang, preselectedProduct }: OrderSectionProps) {
  const t = TRANSLATIONS[lang];
  const [tab, setTab] = useState<OrderTab>('quick');
  const [form, setForm] = useState(INITIAL_INPUT);
  const [errors, setErrors] = useState<OrderValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (!preselectedProduct) return;
    setSubmittedMessage(null);
    setForm((prev) => ({ ...prev, occasion: preselectedProduct }));
    setErrors((prev) => {
      if (!prev.occasion) return prev;
      const next = { ...prev };
      delete next.occasion;
      return next;
    });
  }, [preselectedProduct]);

  const handleFieldChange = (field: keyof typeof INITIAL_INPUT, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof OrderValidationErrors];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    const payload: OrderFormInput = { tab, ...form };
    const result = validateOrderForm(payload);

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setSubmitting(true);
    try {
      const msg = buildOrderMessage(payload, lang);
      window.setTimeout(() => {
        setSubmittedMessage(msg);
        setSubmitting(false);
        setCopied(false);
      }, 180);
    } catch {
      setSubmitting(false);
      setSubmitError(t.order.errors.genericError);
    }
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const whatsappDirectHref = submittedMessage
    ? `${BUSINESS.links.whatsappDirectBase}?text=${encodeURIComponent(submittedMessage)}`
    : BUSINESS.links.whatsappMessageUrl;

  const mailtoHref = submittedMessage
    ? `mailto:?subject=${encodeURIComponent(`UMBRA — ${t.order.tabs[tab]}`)}&body=${encodeURIComponent(
        submittedMessage
      )}`
    : 'mailto:';

  return (
    <section
      id="commander"
      className="relative z-20 bg-[#FEFEFE] text-[#421525] py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="max-w-[880px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#421525]/70 mb-2">
              {t.order.eyebrow}
            </p>
          </Reveal>
          <WordReveal
            as="h2"
            text={t.order.title}
            staggerMs={42}
            className="font-display text-3xl sm:text-4xl font-semibold text-[#421525] mb-3 text-balance"
          />
          <Reveal delayMs={140}>
            <p className="text-sm sm:text-base text-[#421525]/80">
              {t.order.subtitle}
            </p>
          </Reveal>
        </div>

        {/* Order Mode Tabs */}
        <div className="flex justify-center mb-8">
          <div
            role="tablist"
            aria-label={t.order.title}
            className="inline-flex p-1 rounded-xl bg-[#421525]/10 border border-[#421525]/15"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'quick'}
              data-testid="tab-quick"
              onClick={() => {
                setTab('quick');
                setSubmittedMessage(null);
              }}
              className={`min-h-[44px] px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                tab === 'quick'
                  ? 'bg-[#421525] text-[#FEFEFE] shadow-sm'
                  : 'text-[#421525]/80 hover:text-[#421525]'
              }`}
            >
              {t.order.tabs.quick}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'preorder'}
              data-testid="tab-preorder"
              onClick={() => {
                setTab('preorder');
                setSubmittedMessage(null);
              }}
              className={`min-h-[44px] px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                tab === 'preorder'
                  ? 'bg-[#421525] text-[#FEFEFE] shadow-sm'
                  : 'text-[#421525]/80 hover:text-[#421525]'
              }`}
            >
              {t.order.tabs.preorder}
            </button>
          </div>
        </div>

        {submittedMessage ? (
          <div
            data-testid="order-success"
            className="animate-panel-in rounded-2xl border border-[#421525]/20 bg-[#421525]/[0.03] p-6 sm:p-10"
          >
            <h3 className="font-display text-2xl font-semibold text-[#421525] mb-2">
              {t.order.success.title}
            </h3>
            <p className="text-sm text-[#421525]/80 mb-5">
              {t.order.success.body}
            </p>

            <pre className="whitespace-pre-wrap font-body text-sm bg-[#FEFEFE] border border-[#421525]/15 rounded-xl p-4 text-[#421525] mb-6 leading-relaxed">
              {submittedMessage}
            </pre>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS.links.whatsappMessageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-[#421525] text-[#FEFEFE] text-sm font-semibold hover:bg-[#5A1C32] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{t.order.success.openWhatsapp}</span>
              </a>

              <a
                href={whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl border border-[#421525]/30 text-[#421525] text-sm font-semibold hover:bg-[#421525]/5 transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{t.order.success.openWhatsappDirect}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center min-h-[48px] px-5 py-3 rounded-xl border border-[#421525]/25 text-[#421525] text-sm font-semibold hover:bg-[#421525]/5 transition-colors whitespace-nowrap"
              >
                {copied ? t.order.success.copied : t.order.success.copyMessage}
              </button>

              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl border border-[#421525]/25 text-[#421525] text-sm font-semibold hover:bg-[#421525]/5 transition-colors whitespace-nowrap"
              >
                <MailIcon className="w-4 h-4 shrink-0" />
                <span>{t.order.success.openMail}</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setSubmittedMessage(null);
                  setForm(INITIAL_INPUT);
                  setErrors({});
                }}
                className="inline-flex items-center justify-center min-h-[48px] px-4 py-3 text-sm font-medium text-[#421525]/75 hover:text-[#421525] underline"
              >
                {t.order.success.reset}
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#421525]/15 bg-[#FEFEFE] p-6 sm:p-10 shadow-sm"
          >
            {submitError && (
              <div
                role="alert"
                className="mb-6 rounded-xl border border-[#421525] bg-[#421525]/10 px-4 py-3 text-sm text-[#421525] font-medium"
              >
                {submitError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="order-name"
                  className="block text-xs font-semibold text-[#421525] mb-1.5"
                >
                  {t.order.fields.name} *
                </label>
                <input
                  id="order-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  placeholder={t.order.fields.namePlaceholder}
                  aria-invalid={Boolean(errors.name)}
                  className="w-full min-h-[46px] px-4 rounded-xl border border-[#421525]/25 bg-[#FEFEFE] text-[#421525] text-sm placeholder:text-[#421525]/45 focus:outline-none focus:border-[#421525] focus:ring-2 focus:ring-[#421525]/20"
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs font-semibold text-[#421525] border-s-2 border-[#421525] ps-2">
                    {t.order.errors[errors.name]}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="order-phone"
                  className="block text-xs font-semibold text-[#421525] mb-1.5"
                >
                  {t.order.fields.phone} *
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  placeholder={t.order.fields.phonePlaceholder}
                  aria-invalid={Boolean(errors.phone)}
                  className="w-full min-h-[46px] px-4 rounded-xl border border-[#421525]/25 bg-[#FEFEFE] text-[#421525] text-sm tabular-nums placeholder:text-[#421525]/45 focus:outline-none focus:border-[#421525] focus:ring-2 focus:ring-[#421525]/20"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1.5 text-xs font-semibold text-[#421525] border-s-2 border-[#421525] ps-2">
                    {t.order.errors[errors.phone]}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="order-city"
                  className="block text-xs font-semibold text-[#421525] mb-1.5"
                >
                  {t.order.fields.city} *
                </label>
                <input
                  id="order-city"
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => handleFieldChange('city', e.target.value)}
                  placeholder={t.order.fields.cityPlaceholder}
                  aria-invalid={Boolean(errors.city)}
                  className="w-full min-h-[46px] px-4 rounded-xl border border-[#421525]/25 bg-[#FEFEFE] text-[#421525] text-sm placeholder:text-[#421525]/45 focus:outline-none focus:border-[#421525] focus:ring-2 focus:ring-[#421525]/20"
                />
                {errors.city && (
                  <p role="alert" className="mt-1.5 text-xs font-semibold text-[#421525] border-s-2 border-[#421525] ps-2">
                    {t.order.errors[errors.city]}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="order-date"
                  className="block text-xs font-semibold text-[#421525] mb-1.5"
                >
                  {t.order.fields.date} *
                </label>
                <input
                  id="order-date"
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => handleFieldChange('date', e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  className="w-full min-h-[46px] px-4 rounded-xl border border-[#421525]/25 bg-[#FEFEFE] text-[#421525] text-sm tabular-nums focus:outline-none focus:border-[#421525] focus:ring-2 focus:ring-[#421525]/20"
                />
                {errors.date && (
                  <p role="alert" className="mt-1.5 text-xs font-semibold text-[#421525] border-s-2 border-[#421525] ps-2">
                    {t.order.errors[errors.date]}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="order-occasion"
                  className="block text-xs font-semibold text-[#421525] mb-1.5"
                >
                  {t.order.fields.occasion} *
                </label>
                <input
                  id="order-occasion"
                  type="text"
                  required
                  value={form.occasion}
                  onChange={(e) => handleFieldChange('occasion', e.target.value)}
                  placeholder={t.order.fields.occasionPlaceholder}
                  aria-invalid={Boolean(errors.occasion)}
                  className="w-full min-h-[46px] px-4 rounded-xl border border-[#421525]/25 bg-[#FEFEFE] text-[#421525] text-sm placeholder:text-[#421525]/45 focus:outline-none focus:border-[#421525] focus:ring-2 focus:ring-[#421525]/20"
                />
                {errors.occasion && (
                  <p role="alert" className="mt-1.5 text-xs font-semibold text-[#421525] border-s-2 border-[#421525] ps-2">
                    {t.order.errors[errors.occasion]}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="order-recipient"
                  className="block text-xs font-semibold text-[#421525]/85 mb-1.5"
                >
                  {t.order.fields.recipient}
                </label>
                <input
                  id="order-recipient"
                  type="text"
                  value={form.recipient}
                  onChange={(e) => handleFieldChange('recipient', e.target.value)}
                  placeholder={t.order.fields.recipientPlaceholder}
                  className="w-full min-h-[46px] px-4 rounded-xl border border-[#421525]/20 bg-[#FEFEFE] text-[#421525] text-sm placeholder:text-[#421525]/45 focus:outline-none focus:border-[#421525] focus:ring-2 focus:ring-[#421525]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="order-card-note"
                  className="block text-xs font-semibold text-[#421525]/85 mb-1.5"
                >
                  {t.order.fields.cardNote}
                </label>
                <input
                  id="order-card-note"
                  type="text"
                  value={form.cardNote}
                  onChange={(e) => handleFieldChange('cardNote', e.target.value)}
                  placeholder={t.order.fields.cardNotePlaceholder}
                  className="w-full min-h-[46px] px-4 rounded-xl border border-[#421525]/20 bg-[#FEFEFE] text-[#421525] text-sm placeholder:text-[#421525]/45 focus:outline-none focus:border-[#421525] focus:ring-2 focus:ring-[#421525]/20"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="order-notes"
                  className="block text-xs font-semibold text-[#421525]/85 mb-1.5"
                >
                  {t.order.fields.notes}
                </label>
                <textarea
                  id="order-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => handleFieldChange('notes', e.target.value)}
                  placeholder={t.order.fields.notesPlaceholder}
                  className="w-full p-4 rounded-xl border border-[#421525]/20 bg-[#FEFEFE] text-[#421525] text-sm placeholder:text-[#421525]/45 focus:outline-none focus:border-[#421525] focus:ring-2 focus:ring-[#421525]/20"
                />
              </div>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="submit"
                disabled={submitting}
                data-testid="order-submit"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-xl bg-[#421525] text-[#FEFEFE] font-semibold text-sm hover:bg-[#5A1C32] disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{submitting ? t.order.submitting : t.order.submit}</span>
              </button>

              {tab === 'preorder' && (
                <a
                  href={BUSINESS.links.phoneHref}
                  data-testid="preorder-call-btn"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl border border-[#421525]/30 text-[#421525] font-semibold text-sm hover:bg-[#421525]/5 transition-colors whitespace-nowrap tabular-nums"
                >
                  <PhoneIcon className="w-4 h-4 shrink-0" />
                  <span>{t.order.callNow}</span>
                </a>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
