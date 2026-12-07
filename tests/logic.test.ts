import test from 'node:test';
import assert from 'node:assert/strict';
import { distributeVideos } from '../src/utils/videoDistribution';
import { buildOrderMessage, validateOrderForm } from '../src/utils/orderValidation';
import { resolveBotReply } from '../src/utils/chatbotEngine';
import { FALLBACK_UNAVAILABLE } from '../src/data/knowledge';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../src/data/products';

test('distributeVideos maps 5 videos cleanly with zero interludes', () => {
  const plan = distributeVideos(['v1.mp4', 'v2.mp4', 'v3.mp4', 'v4.mp4', 'v5.mp4']);
  assert.equal(plan.slots.hero, 'v1.mp4');
  assert.equal(plan.slots.quotes, 'v2.mp4');
  assert.equal(plan.slots.collection, 'v3.mp4');
  assert.equal(plan.slots.rituals, 'v4.mp4');
  assert.equal(plan.slots.closing, 'v5.mp4');
  assert.equal(plan.interludes.length, 0);
});

test('distributeVideos supports fewer than 5 videos with null fallback slots', () => {
  const plan = distributeVideos(['v1.mp4', 'v2.mp4']);
  assert.equal(plan.slots.hero, 'v1.mp4');
  assert.equal(plan.slots.quotes, 'v2.mp4');
  assert.equal(plan.slots.collection, null);
  assert.equal(plan.slots.rituals, null);
  assert.equal(plan.slots.closing, null);
});

test('distributeVideos adds rotating quote interludes for extra videos', () => {
  const plan = distributeVideos([
    'v1.mp4', 'v2.mp4', 'v3.mp4', 'v4.mp4', 'v5.mp4', 'v6.mp4', 'v7.mp4'
  ]);
  assert.equal(plan.interludes.length, 2);
  assert.equal(plan.interludes[0].videoSrc, 'v6.mp4');
  assert.equal(plan.interludes[0].quoteIndex, 0);
  assert.equal(plan.interludes[1].videoSrc, 'v7.mp4');
  assert.equal(plan.interludes[1].quoteIndex, 1);
});

test('validateOrderForm rejects missing fields and invalid phones', () => {
  const res = validateOrderForm({
    tab: 'quick',
    name: '',
    phone: '123',
    city: '',
    occasion: '',
    date: '',
    recipient: '',
    cardNote: '',
    notes: ''
  });
  assert.equal(res.valid, false);
  assert.equal(res.errors.name, 'nameRequired');
  assert.equal(res.errors.phone, 'phoneInvalid');
  assert.equal(res.errors.city, 'cityRequired');
  assert.equal(res.errors.occasion, 'occasionRequired');
  assert.equal(res.errors.date, 'dateRequired');
});

test('validateOrderForm accepts valid input and builds localized message', () => {
  const input = {
    tab: 'preorder' as const,
    name: 'Amira Benali',
    phone: '05 62569381',
    city: 'Batna',
    occasion: 'Sérum hydratation',
    date: '2026-12-10',
    recipient: 'Lina',
    cardNote: 'Prenez soin de vous',
    notes: 'Peau sensible'
  };
  const res = validateOrderForm(input);
  assert.equal(res.valid, true);

  const frMsg = buildOrderMessage(input, 'fr');
  assert.match(frMsg, /Pré-commande/);
  assert.match(frMsg, /Amira Benali/);
  assert.match(frMsg, /Batna/);

  const arMsg = buildOrderMessage(input, 'ar');
  assert.match(arMsg, /طلب مسبق/);
  assert.match(arMsg, /Batna/);
});

test('resolveBotReply answers verified delivery/authenticity/catalog questions and refuses unconfirmed prices/hours', () => {
  const deliveryFr = resolveBotReply('Faites-vous la livraisson vers les 58 wilayas ?', 'fr');
  assert.match(deliveryFr, /58 wilayas/);

  const authAr = resolveBotReply('هل المنتجات أصلية ومضمونة؟', 'ar');
  assert.match(authAr, /مضمون الأصالة/);

  const centellaEn = resolveBotReply('Do you carry SKIN1004 Centella or Medicube?', 'en');
  assert.match(centellaEn, /SKIN1004/);
  assert.match(centellaEn, /medicube/);

  const priceEn = resolveBotReply('What is the price of Centella in DZD?', 'en');
  assert.equal(priceEn, FALLBACK_UNAVAILABLE.en);

  const hoursFr = resolveBotReply('Quels sont vos horaires d ouverture et adresse ?', 'fr');
  assert.equal(hoursFr, FALLBACK_UNAVAILABLE.fr);
});

test('PRODUCTS contains 10 curated skincare products with zero prices across verified categories', () => {
  assert.equal(PRODUCTS.length, 10);
  assert.equal(PRODUCT_CATEGORIES.length, 5);

  const suncare = PRODUCTS.filter((p) => p.category === 'suncare');
  const cleansers = PRODUCTS.filter((p) => p.category === 'cleansers');
  const ampoules = PRODUCTS.filter((p) => p.category === 'ampoules');
  const kits = PRODUCTS.filter((p) => p.category === 'kits');

  assert.equal(suncare.length, 2);
  assert.equal(cleansers.length, 3);
  assert.equal(ampoules.length, 2);
  assert.equal(kits.length, 3);

  for (const item of PRODUCTS) {
    assert.ok(item.name.fr && item.name.ar && item.name.en);
    assert.ok(item.description.fr && item.description.ar && item.description.en);
    assert.equal('priceDzd' in item, false);
  }
});
