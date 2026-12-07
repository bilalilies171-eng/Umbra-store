import { Language } from '../data/knowledge';

export type OrderTab = 'quick' | 'preorder';

export interface OrderFormInput {
  tab: OrderTab;
  name: string;
  phone: string;
  city: string;
  occasion: string;
  date: string;
  recipient: string;
  cardNote: string;
  notes: string;
}

export type OrderFieldErrorKey =
  | 'nameRequired'
  | 'phoneInvalid'
  | 'cityRequired'
  | 'occasionRequired'
  | 'dateRequired';

export type OrderValidationErrors = Partial<Record<'name' | 'phone' | 'city' | 'occasion' | 'date', OrderFieldErrorKey>>;

export function validateOrderForm(input: OrderFormInput): {
  valid: boolean;
  errors: OrderValidationErrors;
} {
  const errors: OrderValidationErrors = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'nameRequired';
  }

  const digits = (input.phone || '').replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 15) {
    errors.phone = 'phoneInvalid';
  }

  if (!input.city || input.city.trim().length < 2) {
    errors.city = 'cityRequired';
  }

  if (!input.occasion || input.occasion.trim().length < 2) {
    errors.occasion = 'occasionRequired';
  }

  if (!input.date || input.date.trim().length < 4) {
    errors.date = 'dateRequired';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function buildOrderMessage(input: OrderFormInput, lang: Language): string {
  const clean = (s: string) => s.trim();

  if (lang === 'ar') {
    const modeLabel = input.tab === 'preorder' ? 'طلب مسبق' : 'طلب سريع';
    const lines = [
      `مرحبًا UMBRA (${modeLabel})`,
      `الاسم: ${clean(input.name)}`,
      `الهاتف: ${clean(input.phone)}`,
      `المدينة / الولاية: ${clean(input.city)}`,
      `العناية المطلوبة / المناسبة: ${clean(input.occasion)}`,
      `التاريخ المفضّل: ${clean(input.date)}`
    ];
    if (clean(input.recipient)) lines.push(`المستلم: ${clean(input.recipient)}`);
    if (clean(input.cardNote)) lines.push(`نص البطاقة: ${clean(input.cardNote)}`);
    if (clean(input.notes)) lines.push(`ملاحظات: ${clean(input.notes)}`);
    return lines.join('\n');
  }

  if (lang === 'en') {
    const modeLabel = input.tab === 'preorder' ? 'Pre-Order' : 'Quick Order';
    const lines = [
      `Hello UMBRA (${modeLabel})`,
      `Name: ${clean(input.name)}`,
      `Phone: ${clean(input.phone)}`,
      `City / Wilaya: ${clean(input.city)}`,
      `Care / Occasion: ${clean(input.occasion)}`,
      `Preferred Date: ${clean(input.date)}`
    ];
    if (clean(input.recipient)) lines.push(`Recipient: ${clean(input.recipient)}`);
    if (clean(input.cardNote)) lines.push(`Card Note: ${clean(input.cardNote)}`);
    if (clean(input.notes)) lines.push(`Notes: ${clean(input.notes)}`);
    return lines.join('\n');
  }

  const modeLabel = input.tab === 'preorder' ? 'Pré-commande' : 'Commande rapide';
  const lines = [
    `Bonjour UMBRA (${modeLabel})`,
    `Nom : ${clean(input.name)}`,
    `Téléphone : ${clean(input.phone)}`,
    `Ville / Wilaya : ${clean(input.city)}`,
    `Soin / Occasion : ${clean(input.occasion)}`,
    `Date souhaitée : ${clean(input.date)}`
  ];
  if (clean(input.recipient)) lines.push(`Destinataire : ${clean(input.recipient)}`);
  if (clean(input.cardNote)) lines.push(`Message carte : ${clean(input.cardNote)}`);
  if (clean(input.notes)) lines.push(`Notes : ${clean(input.notes)}`);
  return lines.join('\n');
}
