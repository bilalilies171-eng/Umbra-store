import { Language } from './knowledge';
import { MEDIA } from './media';

export type ProductCategoryId = 'all' | 'suncare' | 'cleansers' | 'ampoules' | 'kits';

export interface ProductItem {
  id: string;
  brand: string;
  category: Exclude<ProductCategoryId, 'all'>;
  volume: string;
  accentHex: string;
  name: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  highlights: Record<Language, string[]>;
  usage: Record<Language, string>;
  image: string | null;
  ambientVideo: string;
  imagePendingConfirm?: boolean;
}

export interface ProductCategory {
  id: ProductCategoryId;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { id: 'all' },
  { id: 'suncare' },
  { id: 'cleansers' },
  { id: 'ampoules' },
  { id: 'kits' }
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'centella-air-fit-suncream-light',
    brand: 'SKIN1004',
    category: 'suncare',
    volume: '50 ml / 1.69 fl.oz',
    accentHex: '#421525',
    image: MEDIA.productImages.suncreamLight,
    ambientVideo: MEDIA.videos[0],
    name: {
      fr: 'Madagascar Centella Air-Fit Suncream Light SPF30 PA++++',
      ar: 'واقي الشمس \u2066Madagascar Centella Air-Fit Suncream Light SPF30 PA++++\u2069',
      en: 'Madagascar Centella Air-Fit Suncream Light SPF30 PA++++'
    },
    subtitle: {
      fr: 'Protection solaire légère à la Centella pure de Madagascar — 50ml',
      ar: 'حماية شمسية خفيفة بمستخلص السنتيلا النقي من مدغشقر — 50 مل',
      en: 'Featherlight daily sunscreen with pure Centella from Madagascar — 50ml'
    },
    description: {
      fr: 'Formulé à base de Centella Asiatica pure de Madagascar, ce soin solaire quotidien SPF30 PA++++ offre une texture fluide et respirante qui protège la peau tout en préservant son confort naturel sans sensation lourde.',
      ar: 'تركيبة يومية غنية بالسنتيلا النقية من مدغشقر مع عامل حماية \u2066SPF30 PA++++\u2069. يتميّز بقوام خفيف ومنعش يمنح البشرة حماية موثوقة وإحساسًا مريحًا طوال اليوم دون ثقل.',
      en: 'Made with pure Centella from Madagascar, this SPF30 PA++++ daily suncream delivers breathable, lightweight UV protection designed for smooth everyday comfort.'
    },
    highlights: {
      fr: [
        'Protection SPF30 PA++++ adaptée au quotidien',
        'Enrichi en Centella Asiatica pure de Madagascar',
        'Fini léger et confortable sous la routine de jour'
      ],
      ar: [
        'حماية يومية بدرجة \u2066SPF30 PA++++\u2069',
        'غني بخلاصة السنتيلا النقية من مدغشقر',
        'قوام خفيف ومريح للاستخدام اليومي'
      ],
      en: [
        'SPF30 PA++++ broad daily UV protection',
        'Pure Madagascar Centella soothing base',
        'Weightless breathable finish for daily wear'
      ]
    },
    usage: {
      fr: 'Appliquer généreusement sur le visage et le cou en dernière étape de la routine matinale.',
      ar: 'يُوضع بكمية مناسبة على الوجه والرقبة كخطوة أخيرة في روتين العناية الصباحي.',
      en: 'Apply evenly to face and neck as the final step of your morning skincare routine.'
    }
  },
  {
    id: 'centella-hyalu-cica-sun-serum',
    brand: 'SKIN1004',
    category: 'suncare',
    volume: '50 ml / 1.69 fl.oz',
    accentHex: '#421525',
    image: MEDIA.productImages.hyaluCicaSunSerum,
    ambientVideo: MEDIA.videos[1],
    name: {
      fr: 'Madagascar Centella Hyalu-Cica Water-Fit Sun Serum SPF50+ PA++++',
      ar: 'سيروم الحماية من الشمس \u2066Madagascar Centella Hyalu-Cica Water-Fit Sun Serum SPF50+ PA++++\u2069',
      en: 'Madagascar Centella Hyalu-Cica Water-Fit Sun Serum SPF50+ PA++++'
    },
    subtitle: {
      fr: 'Sérum solaire hydratant haute protection — Centella Skin 50ml',
      ar: 'سيروم واقٍ مرطّب بحماية عالية — 50 مل',
      en: 'Hydrating serum-like sun protection with Hyalu-Cica — 50ml'
    },
    description: {
      fr: 'Alliant haute protection SPF50+ PA++++ et texture sérum aqueuse, ce soin Hyalu-Cica associe la Centella de Madagascar à une hydratation fraîche qui fond instantanément sur la peau sans traces blanches.',
      ar: 'يجمع بين حماية شمسية عالية \u2066SPF50+ PA++++\u2069 وملمس السيروم المائي المرطّب. تركيبة \u2066Hyalu-Cica\u2069 مع السنتيلا تمنح ترطيبًا فوريًا وامتصاصًا سريعًا دون أي أثر أبيض.',
      en: 'Combining SPF50+ PA++++ protection with a refreshing water-fit serum texture, this Hyalu-Cica formula pairs pure Madagascar Centella with weightless daily hydration.'
    },
    highlights: {
      fr: [
        'Haute protection solaire SPF50+ PA++++',
        'Texture sérum aqueuse non collante, fini invisible',
        'Formule Hyalu-Cica apaisante et hydratante'
      ],
      ar: [
        'حماية عالية من الشمس \u2066SPF50+ PA++++\u2069',
        'قوام سيروم مائي سريع الامتصاص بدون أثر أبيض',
        'مركب \u2066Hyalu-Cica\u2069 المهدئ والمرطّب للبشرة'
      ],
      en: [
        'High SPF50+ PA++++ UV defense',
        'Moisture-rich serum texture with zero white cast',
        'Pure Madagascar Centella & Hyalu-Cica comfort'
      ]
    },
    usage: {
      fr: 'Étaler uniformément le matin avant toute exposition solaire ; renouveler au fil de la journée si nécessaire.',
      ar: 'يُوزع بالتساوي صباحًا قبل التعرض للشمس ويُجدد عند الحاجة خلال اليوم.',
      en: 'Smooth evenly over skin 15 minutes before sun exposure and reapply as needed.'
    }
  },
  {
    id: 'centella-light-cleansing-oil',
    brand: 'SKIN1004',
    category: 'cleansers',
    volume: '200 ml / 6.76 fl.oz',
    accentHex: '#421525',
    image: MEDIA.productImages.cleansingOil,
    ambientVideo: MEDIA.videos[2],
    name: {
      fr: 'Madagascar Centella Light Cleansing Oil',
      ar: 'زيت التنظيف الخفيف Madagascar Centella Light Cleansing Oil',
      en: 'Madagascar Centella Light Cleansing Oil'
    },
    subtitle: {
      fr: 'Huile démaquillante douce à la Centella pure — 200ml',
      ar: 'زيت منظّف لطيف لإزالة المكياج والشوائب — 200 مل',
      en: 'Silky botanical oil cleanser for effortless makeup & SPF removal — 200ml'
    },
    description: {
      fr: 'Une huile nettoyante fine et légère enrichie à la Centella de Madagascar. Elle dissout maquillage, filtres solaires et excès de sébum tout en s’émulsionnant facilement à l’eau pour laisser la peau nette et souple.',
      ar: 'زيت تنظيف خفيف غني بسنتيلا مدغشقر النقية، يذيب المكياج وواقي الشمس والشوائب بلطف، ويتحول عند ملامسة الماء إلى مستحلب حليبي يترك البشرة نظيفة وناعمة دون شدّ.',
      en: 'A light, non-greasy cleansing oil infused with Madagascar Centella that effortlessly dissolves makeup, sunscreen, and daily impurities without stripping moisture.'
    },
    highlights: {
      fr: [
        'Dissout maquillage, filtres solaires et impuretés',
        'S’émulsionne rapidement sans film gras résiduel',
        'Format généreux 200ml avec flacon pompe pratique'
      ],
      ar: [
        'يزيل المكياج وواقي الشمس بفعالية ولطف',
        'ينساب ويشطف بسهولة دون ترك طبقة دهنية',
        'عبوة عملية بحجم 200 مل مع مضخة مريحة'
      ],
      en: [
        'Melts away sunscreen, makeup, and excess sebum',
        'Rinses cleanly with water with zero oily residue',
        'Generous 200ml pump bottle for double cleansing'
      ]
    },
    usage: {
      fr: 'Masser sur peau sèche, émulsionner avec un peu d’eau tiède puis rincer avant le nettoyant moussant.',
      ar: 'يُدلّك على بشرة جافة ثم يُضاف القليل من الماء الدافئ للاستحلاب ويُشطف جيدًا.',
      en: 'Massage onto dry skin, add lukewarm water to emulsify into a milk, then rinse clean.'
    }
  },
  {
    id: 'centella-ampoule-100ml',
    brand: 'SKIN1004',
    category: 'ampoules',
    volume: '100 ml / 3.38 fl.oz',
    accentHex: '#421525',
    image: MEDIA.productImages.centellaAmpoule,
    ambientVideo: MEDIA.videos[0],
    name: {
      fr: 'Madagascar Centella Ampoule',
      ar: 'أمبولة السنتيلا النقية Madagascar Centella Ampoule',
      en: 'Madagascar Centella Ampoule'
    },
    subtitle: {
      fr: 'Soin apaisant emblématique à la Centella pure de Madagascar — 100ml',
      ar: 'الأمبولة الكلاسيكية المهدّئة بسنتيلا مدغشقر النقية — 100 مل',
      en: 'Signature soothing concentrated ampoule with pure Madagascar Centella — 100ml'
    },
    description: {
      fr: 'L’ampoule signature SKIN1004 formulée avec de la Centella pure de Madagascar pour calmer les rougeurs, renforcer la barrière cutanée et apporter une hydratation légère adaptée même aux peaux sensibles.',
      ar: 'أمبولة SKIN1004 الشهيرة المصنوعة من خلاصة السنتيلا النقية من مدغشقر، مثالية لتهدئة البشرة الحساسة، دعم الحاجز الواقي ومنح ترطيب نقي ومتوازن يوميًا.',
      en: 'The iconic soothing ampoule crafted with pure Centella from Madagascar to calm visible irritation, replenish hydration, and support a resilient skin barrier.'
    },
    highlights: {
      fr: [
        'Extrait pur de Centella Asiatica de Madagascar',
        'Apaise et rééquilibre les peaux sensibilisées',
        'Grand format 100ml avec pipette de précision'
      ],
      ar: [
        'خلاصة السنتيلا النقية من مدغشقر',
        'يهدئ التهيّج ويعزّز توازن البشرة الحساسة',
        'حجم كبير 100 مل مع قطّارة دقيقة'
      ],
      en: [
        'Pure Madagascar Centella calming concentrate',
        'Balances and comforts delicate or reactive skin',
        'Full 100ml glass dropper bottle'
      ]
    },
    usage: {
      fr: 'Déposer quelques gouttes après le toner, matin et soir, puis tapoter doucement jusqu’à absorption.',
      ar: 'تُوضع بضع قطرات بعد التونر صباحًا ومساءً مع التربيت اللطيف حتى الامتصاص.',
      en: 'Apply a few drops after toning morning and evening, pressing gently into the skin.'
    }
  },
  {
    id: 'centella-tea-trica-travel-kit',
    brand: 'SKIN1004',
    category: 'kits',
    volume: '30ml × 3 + 20ml',
    accentHex: '#421525',
    image: MEDIA.productImages.teaTricaKit,
    ambientVideo: MEDIA.videos[3],
    name: {
      fr: 'Madagascar Centella Tea-Trica Travel Kit',
      ar: 'مجموعة السفر Tea-Trica — SKIN1004 Madagascar Centella',
      en: 'Madagascar Centella Tea-Trica Travel Kit'
    },
    subtitle: {
      fr: 'Coffret purifiant Tea-Trica : Ampoule 30ml, Crème B5 30ml, Toner 30ml & Mousse BHA 20ml',
      ar: 'طقم متكامل لتهدئة وتنقية البشرة: أمبولة 30مل، كريم B5 30مل، تونر 30مل وغسول BHA 20مل',
      en: '4-piece calming & purifying travel routine: Relief Ampoule, B5 Cream, Toner & BHA Foam'
    },
    description: {
      fr: 'Un coffret complet en 4 étapes conçu pour les peaux sujettes aux imperfections et excès de sébum : Tea-Trica BHA Foam (20ml), Tea-Trica Purifying Toner (30ml), Tea-Trica Relief Ampoule (30ml) et Tea-Trica B5 Cream (30ml).',
      ar: 'مجموعة متكاملة من 4 خطوات مصممة للبشرة المعرّضة للشوائب والإفرازات الدهنية: غسول BHA (20مل)، تونر منقّي (30مل)، أمبولة مهدئة (30مل) وكريم B5 (30مل).',
      en: 'A curated 4-step travel routine for blemish-prone skin featuring Tea-Trica BHA Foam (20ml), Purifying Toner (30ml), Relief Ampoule (30ml), and soothing B5 Cream (30ml).'
    },
    highlights: {
      fr: [
        'Tea-Trica Relief Ampoule 30ml & Purifying Toner 30ml',
        'Tea-Trica B5 Cream 30ml & BHA Foam 20ml inclus',
        'Routine complète 4 étapes prête à emporter'
      ],
      ar: [
        'أمبولة التهدئة 30مل + تونر التنقية 30مل',
        'كريم B5 بحجم 30مل + غسول BHA بحجم 20مل',
        'روتين كامل من 4 خطوات بحجم مثالي للسفر أو التجربة'
      ],
      en: [
        'Includes Relief Ampoule 30ml & Purifying Toner 30ml',
        'Includes B5 Cream 30ml & BHA Foam 20ml',
        'Balanced clarifying & soothing 4-step system'
      ]
    },
    usage: {
      fr: 'Nettoyer avec la BHA Foam, tonifier avec le Purifying Toner, apaiser avec la Relief Ampoule et sceller avec la B5 Cream.',
      ar: 'تُنظف البشرة بالغسول، يليها التونر المنقّي، ثم الأمبولة المهدئة وأخيرًا كريم B5.',
      en: 'Cleanse with BHA Foam, prep with Purifying Toner, calm with Relief Ampoule, and lock in moisture with B5 Cream.'
    }
  },
  {
    id: 'centella-classic-travel-kit',
    brand: 'SKIN1004',
    category: 'kits',
    volume: '30ml × 4 + 20ml',
    accentHex: '#421525',
    image: MEDIA.productImages.centellaClassicKit,
    ambientVideo: MEDIA.videos[4],
    name: {
      fr: 'Madagascar Centella Travel Kit (Édition Classique)',
      ar: 'مجموعة السفر الكلاسيكية Madagascar Centella Travel Kit',
      en: 'Madagascar Centella Classic Travel Kit'
    },
    subtitle: {
      fr: 'Coffret 5 pièces Centella : Ampoule 30ml, 2× Toning Toner 30ml, Ampoule Foam 20ml & Soothing Cream 30ml',
      ar: 'طقم سفر من 5 قطع: أمبولة 30مل، 2× تونر 30مل، غسول رغوي 20مل وكريم مهدئ 30مل',
      en: 'Signature Madagascar Centella 5-piece skincare travel collection'
    },
    description: {
      fr: 'L’essentiel de la gamme classique Madagascar Centella réuni en coffret voyage 5 pièces : nettoyage doux (Ampoule Foam 20ml), double préparation (2× Toning Toner 30ml), soin concentré (Ampoule 30ml) et hydratation apaisante (Soothing Cream 30ml).',
      ar: 'روتين السنتيلا الكلاسيكي في طقم سفر متكامل من 5 قطع: الغسول الرغوي اللطيف (\u2066Ampoule Foam 20ml\u2069)، زجاجتان من التونر المنعّم (\u20662× Toning Toner 30ml\u2069)، الأمبولة المركزة (\u2066Ampoule 30ml\u2069) والكريم المهدئ (\u2066Soothing Cream 30ml\u2069).',
      en: 'Discover the classic Madagascar Centella ritual in one 5-piece travel set: Ampoule Foam (20ml), 2× Toning Toner (30ml), Centella Ampoule (30ml), and Soothing Cream (30ml).'
    },
    highlights: {
      fr: [
        'Inclut Ampoule 30ml, 2× Toning Toner 30ml, Ampoule Foam 20ml & Soothing Cream 30ml',
        'Idéal pour tester la gamme complète ou voyager léger',
        'Convient aux peaux sensibles en quête d’apaisement'
      ],
      ar: [
        'يضم أمبولة 30مل، 2× تونر 30مل، غسول 20مل وكريم مهدئ 30مل',
        'خيار مثالي للسفر أو لتجربة المجموعة الأساسية كاملة',
        'مناسب للبشرة الحساسة الباحثة عن ترطيب وتهدئة لطيفة'
      ],
      en: [
        'Features Ampoule 30ml, 2× Toning Toner 30ml, Ampoule Foam 20ml & Soothing Cream 30ml',
        'Designed for travel convenience or first-time discovery',
        'Gentle soothing care tailored for delicate skin'
      ]
    },
    usage: {
      fr: 'Enchaîner nettoyant moussant, toner apaisant, ampoule pure et crème hydratante matin et soir.',
      ar: 'تُستخدم بالترتيب: الغسول الرغوي، التونر، الأمبولة، ثم الكريم المهدئ صباحًا ومساءً.',
      en: 'Follow sequentially from Ampoule Foam to Toner, Centella Ampoule, and Soothing Cream.'
    }
  },
  {
    id: 'centella-poremizing-travel-kit',
    brand: 'SKIN1004',
    category: 'kits',
    volume: '30ml × 3 + 20ml',
    accentHex: '#421525',
    image: MEDIA.productImages.poremizingKit,
    ambientVideo: MEDIA.videos[2],
    name: {
      fr: 'Madagascar Centella Poremizing Travel Kit',
      ar: 'مجموعة السفر Poremizing لتقليص المسام — SKIN1004 Centella',
      en: 'Madagascar Centella Poremizing Travel Kit'
    },
    subtitle: {
      fr: 'Coffret soin des pores : Deep Cleansing Foam 20ml, Clear Toner 30ml, Light Gel Cream 30ml & Fresh Ampoule 30ml',
      ar: 'طقم العناية بالمسام: غسول 20مل، تونر مصفّي 30مل، كريم جل خفيف 30مل وأمبولة 30مل',
      en: '4-step pore-refining kit: Deep Cleansing Foam, Clear Toner, Gel Cream & Fresh Ampoule'
    },
    description: {
      fr: 'Une routine ciblée pour affiner le grain de peau et purifier les pores en douceur : Poremizing Deep Cleansing Foam (20ml), Clear Toner (30ml), Fresh Ampoule (30ml) et Light Gel Cream (30ml).',
      ar: 'روتين متكامل من 4 خطوات للعناية بالمسام الواسعة وتوحيد ملمس البشرة: غسول التنظيف العميق (20مل)، تونر التنقية (30مل)، الأمبولة المنعشة (30مل) وكريم الجل الخفيف (30مل).',
      en: 'A pore-refining 4-step travel set uniting Deep Cleansing Foam (20ml), Clear Toner (30ml), Fresh Ampoule (30ml), and Light Gel Cream (30ml) with pure Madagascar Centella.'
    },
    highlights: {
      fr: [
        'Deep Cleansing Foam 20ml & Clear Toner 30ml',
        'Fresh Ampoule 30ml & Light Gel Cream 30ml',
        'Textures fraîches pensées pour le confort des pores'
      ],
      ar: [
        'غسول التنظيف العميق 20مل + تونر التنقية 30مل',
        'الأمبولة المنعشة 30مل + كريم جل خفيف 30مل',
        'تركيبات خفيفة ومنعشة لتنقية المسام دون جفاف'
      ],
      en: [
        'Deep Cleansing Foam 20ml & Clear Toner 30ml',
        'Fresh Ampoule 30ml & Light Gel Cream 30ml',
        'Refreshing non-heavy textures for balanced pores'
      ]
    },
    usage: {
      fr: 'Nettoyer, clarifier au toner, appliquer la Fresh Ampoule puis hydrater avec le Light Gel Cream.',
      ar: 'يُستخدم الغسول ثم التونر المصفّي، تليه الأمبولة المنعشة وكريم الجل الخفيف.',
      en: 'Cleanse with foam, swipe Clear Toner, layer Fresh Ampoule, and finish with Light Gel Cream.'
    }
  },
  {
    id: 'centella-ampoule-foam-125ml',
    brand: 'SKIN1004',
    category: 'cleansers',
    volume: '125 ml / 4.22 fl.oz',
    accentHex: '#421525',
    image: null,
    imagePendingConfirm: true,
    ambientVideo: MEDIA.videos[3],
    name: {
      fr: 'Madagascar Centella Ampoule Foam 125ml',
      ar: 'غسول الوجه الرغوي Madagascar Centella Ampoule Foam 125ml',
      en: 'Madagascar Centella Ampoule Foam 125ml'
    },
    subtitle: {
      fr: 'Nettoyant mousse doux à la Centella pure de Madagascar — 125ml',
      ar: 'غسول رغوي لطيف ومتوازن بخلاصة السنتيلا النقية — 125 مل',
      en: 'Gentle foaming facial cleanser enriched with Madagascar Centella — 125ml'
    },
    description: {
      fr: 'Mousse nettoyante onctueuse et respectueuse de la barrière cutanée, enrichie en Centella de Madagascar. Elle débarrasse la peau des impuretés du quotidien tout en préservant une sensation de douceur sans tiraillements.',
      ar: 'غسول رغوي غني بخلاصة السنتيلا النقية من مدغشقر، ينظّف البشرة بعمق ولطف ويزيل الشوائب اليومية مع الحفاظ على رطوبة البشرة وراحتها دون جفاف أو شدّ.',
      en: 'A rich, gentle foaming cleanser powered by Madagascar Centella that lifts daily impurities while leaving the skin barrier calm, soft, and balanced.'
    },
    highlights: {
      fr: [
        'Mousse fine et crémeuse respectueuse de l’épiderme',
        'Convient en deuxième étape après l’huile démaquillante',
        'Format tube 125ml longue durée'
      ],
      ar: [
        'رغوة ناعمة ولطيفة تحافظ على توازن البشرة',
        'مثالي كخطوة ثانية بعد زيت التنظيف',
        'حجم عملي 125 مل للاستخدام اليومي'
      ],
      en: [
        'Fine cushioning foam gentle on sensitive skin',
        'Ideal second step after Light Cleansing Oil',
        'Generous 125ml full-size cleanser tube'
      ]
    },
    usage: {
      fr: 'Faire mousser une noisette avec de l’eau entre les mains, masser délicatement sur visage humide puis rincer.',
      ar: 'تُرغى كمية صغيرة مع الماء بين اليدين ثم تُدلّك بلطف على بشرة مبللة وتُشطف بالماء.',
      en: 'Lather a pea-sized amount with water, gently massage onto damp skin, and rinse thoroughly.'
    }
  },
  {
    id: 'arencia-vitamin-c-booster-shot',
    brand: 'Arencia',
    category: 'ampoules',
    volume: '30 ml / 1.01 fl.oz',
    accentHex: '#421525',
    image: MEDIA.productImages.arenciaVitaminC,
    ambientVideo: MEDIA.videos[4],
    name: {
      fr: 'Arencia Vitamin C Booster Shot — Face & Eye Moisturizer',
      ar: 'كريم Arencia Vitamin C Booster Shot للوجه ومحيط العينين',
      en: 'Arencia Vitamin C Booster Shot — Face & Eye Moisturizer'
    },
    subtitle: {
      fr: 'Complexe Vitamine C (5%) + Glutathion — Éclat & hydratation visage et contour des yeux (30ml)',
      ar: 'تركيبة فيتامين C (5%) مع الجلوتاثيون لإشراقة ونضارة الوجه ومحيط العين — 30 مل',
      en: 'Vitamin C Complex (5%) + Glutathione radiance moisturizer for face & eyes — 30ml'
    },
    description: {
      fr: 'Soin hydratant visage et contour des yeux formulé avec un complexe de Vitamine C (5%) et du Glutathion pour raviver l’éclat du teint, cibler la fatigue cutanée et illuminer le regard en un seul geste.',
      ar: 'مرطّب مزدوج للوجه ومحيط العينين بمركب فيتامين C بنسبة 5% والجلوتاثيون، يمنح إشراقة واضحة ويساعد على توحيد مظهر البشرة وتعزيز نضارتها.',
      en: 'A dual face-and-eye radiance moisturizer formulated with 5% Vitamin C Complex and Glutathione to visibly brighten, hydrate, and boost luminous skin vitality.'
    },
    highlights: {
      fr: [
        'Complexe Vitamine C (5%) associé au Glutathion',
        'Double usage : visage et contour des yeux',
        'Tube précis 30ml axé éclat & vitalité'
      ],
      ar: [
        'مركب فيتامين C بنسبة 5% مدعّم بالجلوتاثيون',
        'مخصّص للوجه ومحيط العينين معًا',
        'أنبوب دقيق بحجم 30 مل لتعزيز الإشراقة والنضارة'
      ],
      en: [
        '5% Vitamin C Complex + Glutathione synergy',
        'Formulated for both face and eye contour',
        'Targeted 30ml radiance & boosting care'
      ]
    },
    usage: {
      fr: 'Appliquer matin ou soir sur le visage et tapoter délicatement autour des yeux ; compléter par un SPF le matin.',
      ar: 'يُطبّق صباحًا أو مساءً على الوجه وبالتربيت اللطيف حول العينين، مع واقي شمس صباحًا.',
      en: 'Apply to face and gently tap around eye area; pair with sunscreen during morning use.'
    }
  },
  {
    id: 'medicube-zero-pore-blackhead-mud-mask',
    brand: 'medicube',
    category: 'cleansers',
    volume: '100 g / 3.52 oz',
    accentHex: '#421525',
    image: MEDIA.productImages.medicubeMudMask,
    ambientVideo: MEDIA.videos[1],
    name: {
      fr: 'medicube Zero Pore Blackhead Mud Mask',
      ar: 'ماسك الطين medicube Zero Pore Blackhead Mud Mask',
      en: 'medicube Zero Pore Blackhead Mud Mask'
    },
    subtitle: {
      fr: 'Masque purifiant pores & points noirs — AHA + BHA + PHA & argile purifiante 30% (100g)',
      ar: 'ماسك طيني منقّي للمسام والرؤوس السوداء — \u2066AHA+BHA+PHA\u2069 وطين منقّي 30% (100 غ)',
      en: 'AHA+BHA+PHA & 30% purifying clay mask for enlarged pores & blackheads — 100g'
    },
    description: {
      fr: 'Soin ciblé associant les acides exfoliants doux AHA, BHA et PHA à 30% d’argile purifiante afin de désincruster les pores dilatés, absorber l’excès de sébum et réduire l’apparence des points noirs.',
      ar: 'ماسك عناية متخصّص يجمع بين أحماض \u2066AHA وBHA وPHA\u2069 مع 30% من الطين المنقّي لتنظيف المسام الواسعة بعمق، امتصاص الدهون الزائدة ومقاومة الرؤوس السوداء.',
      en: 'A targeted pore-purifying mud mask combining AHA+BHA+PHA with 30% purifying clay to decongest enlarged pores, refine skin texture, and address blackheads.'
    },
    highlights: {
      fr: [
        'Trio exfoliant AHA + BHA + PHA pour lisser le grain de peau',
        '30% d’argile purifiante ciblant pores dilatés et points noirs',
        'Formule ciblée dédiée aux pores obstrués et à la zone T (100g)'
      ],
      ar: [
        'مزيج الأحماض \u2066AHA + BHA + PHA\u2069 لتنقية ملمس البشرة',
        'يحتوي على 30% طين منقّي للمسام الواسعة والرؤوس السوداء',
        'مثالي لمنطقة الـ T والمناطق المعرّضة لانسداد المسام'
      ],
      en: [
        'AHA + BHA + PHA complex for refined pore clarity',
        '30% pore-purifying clay blackhead care formula',
        '100g targeted rinse-off treatment'
      ]
    },
    usage: {
      fr: 'Appliquer une couche uniforme sur peau sèche et propre en ciblant la zone T, laisser poser puis rincer à l’eau tiède.',
      ar: 'تُوضع طبقة متساوية على بشرة نظيفة وجافة خاصة على منطقة الـ T، يُترك قليلًا ثم يُشطف بماء دافئ.',
      en: 'Apply evenly to clean dry skin focusing on pores/T-zone, let sit briefly, then rinse thoroughly with lukewarm water.'
    }
  }
];
