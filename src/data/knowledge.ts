export type Language = 'fr' | 'ar' | 'en';

export interface KnowledgeEntry {
  id: string;
  keywords: string[];
  answer: Record<Language, string>;
}

export const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  {
    id: 'about',
    keywords: [
      'umbra', 'qui', 'about', 'brand', 'marque', 'cosmetique', 'cosmétique', 'soin', 'soins', 'beaute', 'beauté', 'precision', 'précision',
      'من انتم', 'ما هي', 'امبرا', 'عناية', 'تجميل', 'مستحضرات', 'دقة', 'منتجات',
      'who', 'cosmetics', 'skincare', 'care', 'beauty', 'about'
    ],
    answer: {
      fr: 'UMBRA propose une sélection rigoureuse de produits cosmétiques et de soins quotidiens sous la signature « Soins • Beauté • Précision », avec authenticité garantie et accompagnement ciblé.',
      ar: 'تقدّم UMBRA اختيارًا دقيقًا لمنتجات التجميل والعناية اليومية تحت شعار «عناية • جمال • دقة»، مع أصالة مضمونة ومرافقة ونصائح مخصّصة.',
      en: 'UMBRA offers a rigorous selection of cosmetics and daily care essentials under the signature "Soins • Beauté • Précision", with guaranteed authenticity and targeted guidance.'
    }
  },
  {
    id: 'authenticity',
    keywords: [
      'authentique', 'authenticité', 'original', 'garantie', 'vrai', 'qualite', 'qualité',
      'اصلي', 'أصلي', 'أصلية', 'اصالة', 'أصالة', 'ضمان', 'مضمون', 'جودة',
      'authentic', 'authenticity', 'genuine', 'original', 'guarantee', 'quality'
    ],
    answer: {
      fr: 'Chaque produit sélectionné par UMBRA bénéficie d’une authenticité garantie, accompagnée de conseils ciblés adaptés à votre routine quotidienne.',
      ar: 'كل منتج تختاره UMBRA مضمون الأصالة، مع نصائح موجّهة ومرافقة دقيقة لروتينك اليومي.',
      en: 'Every product curated by UMBRA comes with guaranteed authenticity and targeted advice tailored to your daily routine.'
    }
  },
  {
    id: 'advice',
    keywords: [
      'conseil', 'conseils', 'accompagnement', 'aide', 'routine', 'peau', 'cheveux', 'dm',
      'نصيحة', 'نصائح', 'استشارة', 'روتين', 'مرافقة', 'بشرة', 'شعر', 'مساعدة',
      'advice', 'consult', 'guidance', 'routine', 'skin', 'hair', 'help'
    ],
    answer: {
      fr: 'Nous offrons des conseils ciblés et un accompagnement personnalisé. Écrivez-nous directement sur WhatsApp ou en message privé Instagram (@umbra.falcon) pour être guidé(e).',
      ar: 'نوفّر نصائح مخصّصة ومرافقة دقيقة لاختيار ما يناسبك. راسلنا مباشرة عبر واتساب أو عبر رسائل إنستغرام (@umbra.falcon).',
      en: 'We provide targeted advice and personalized guidance. Message us directly on WhatsApp or Instagram DM (@umbra.falcon) for tailored recommendations.'
    }
  },
  {
    id: 'delivery',
    keywords: [
      'livraison', 'livrer', 'wilaya', 'wilayas', '58', 'algerie', 'algérie', 'expedition', 'expédition',
      'توصيل', 'شحن', 'ولاية', '58', 'الجزائر', 'توصلون', 'ديليفري',
      'delivery', 'shipping', 'wilayas', 'algeria', 'deliver'
    ],
    answer: {
      fr: 'La livraison est assurée vers les 58 wilayas d’Algérie. Les tarifs et délais exacts sont confirmés directement lors de votre échange sur WhatsApp ou par téléphone.',
      ar: 'التوصيل متوفّر إلى 58 ولاية عبر الجزائر. يتم تأكيد تفاصيل الرسوم والآجال مباشرة عند تواصلك معنا عبر واتساب أو الهاتف.',
      en: 'Delivery is available across all 58 wilayas of Algeria. Exact shipping fees and timelines are confirmed directly via WhatsApp or phone.'
    }
  },
  {
    id: 'order',
    keywords: [
      'commander', 'commande', 'achat', 'acheter', 'rapide', 'precommande', 'pré-commande', 'reserver', 'réserver',
      'طلب', 'اطلب', 'شراء', 'حجز', 'سريع', 'مسبق',
      'order', 'buy', 'quick', 'preorder', 'pre-order', 'book'
    ],
    answer: {
      fr: 'Vous pouvez passer une commande rapide ou une pré-commande via le formulaire sur cette page, ou commander directement sur WhatsApp ou au 05 62569381.',
      ar: 'يمكنك إرسال طلب سريع أو طلب مسبق عبر النموذج في هذه الصفحة، أو الطلب مباشرة عبر واتساب أو الاتصال على 05 62569381.',
      en: 'You can place a quick order or pre-order using the form on this page, or order directly on WhatsApp or by calling 05 62569381.'
    }
  },
  {
    id: 'categories',
    keywords: [
      'categorie', 'catégories', 'collection', 'produit', 'produits', 'catalogue', 'gamme',
      'centella', 'skin1004', 'arencia', 'medicube', 'suncream', 'sunscreen', 'ampoule', 'cleansing', 'mask', 'masque', 'travel kit',
      'فئة', 'فئات', 'مجموعة', 'مجموعات', 'كتالوج', 'تشكيلة', 'سنتيلا', 'ارنسيا', 'ميديكيوب', 'واقي', 'امبولة', 'ماسك', 'غسول', 'سفر',
      'category', 'categories', 'collection', 'catalog', 'products', 'range', 'suncream', 'serum', 'kit'
    ],
    answer: {
      fr: 'Notre catalogue en ligne réunit 10 soins authentiques : protection solaire SKIN1004 Centella (Air-Fit SPF30 & Hyalu-Cica SPF50+), Light Cleansing Oil, Ampoule 100ml, Ampoule Foam, les coffrets Travel Kit (Classique, Tea-Trica, Poremizing), Arencia Vitamin C Booster Shot et medicube Zero Pore Mud Mask. Cliquez sur n’importe quel produit pour afficher sa fiche et commander.',
      ar: 'يضم كتالوج UMBRA حاليًا 10 منتجات عناية أصلية: واقيات شمس SKIN1004 Centella، زيت التنظيف Light Cleansing Oil، أمبولة 100مل، غسول Ampoule Foam، أطقم السفر الثلاثة (الكلاسيكية، Tea-Trica، Poremizing)، كريم Arencia Vitamin C Booster Shot وماسك medicube Zero Pore Mud Mask. اضغط على أي منتج لعرض التفاصيل والطلب مباشرة.',
      en: 'Our online showcase features 10 authentic skincare essentials: SKIN1004 Madagascar Centella sunscreens (Air-Fit SPF30 & Hyalu-Cica SPF50+), Light Cleansing Oil, Ampoule 100ml, Ampoule Foam 125ml, three Travel Kits (Classic, Tea-Trica, Poremizing), Arencia Vitamin C Booster Shot, and medicube Zero Pore Mud Mask. Click any product to view details and order.'
    }
  },
  {
    id: 'payment',
    keywords: [
      'paiement', 'payer', 'visa', 'baridi', 'baridimob', 'ccp', 'carte',
      'دفع', 'الدفع', 'فيزا', 'بريدي', 'موب', 'سي سي بي', 'بطاقة',
      'payment', 'pay', 'visa', 'baridimob', 'ccp', 'card'
    ],
    answer: {
      fr: 'Les modalités de règlement (Visa Card, BaridiMob, CCP ou confirmation à la commande) sont précisées directement avec notre équipe lors de la validation sur WhatsApp.',
      ar: 'يتم توضيح وتأكيد خيارات الدفع المتاحة (Visa Card أو BaridiMob أو CCP) مباشرة مع فريقنا عند تأكيد طلبك عبر واتساب.',
      en: 'Accepted payment options (Visa Card, BaridiMob, CCP) and final confirmation details are arranged directly with our team when validating your order on WhatsApp.'
    }
  },
  {
    id: 'contact',
    keywords: [
      'contact', 'telephone', 'téléphone', 'numero', 'numéro', 'whatsapp', 'instagram', 'facebook', 'appeler',
      'تواصل', 'اتصال', 'هاتف', 'رقم', 'واتساب', 'انستغرام', 'فيسبوك',
      'contact', 'phone', 'number', 'call', 'whatsapp', 'instagram', 'facebook'
    ],
    answer: {
      fr: 'Contactez-nous par téléphone au 05 62569381, sur WhatsApp via le lien dédié, ou sur Instagram (@umbra.falcon) et Facebook.',
      ar: 'تواصل معنا هاتفيًا على 05 62569381، أو عبر رابط واتساب المباشر، أو على إنستغرام (@umbra.falcon) وفيسبوك.',
      en: 'Reach us by phone at 05 62569381, via our WhatsApp link, or on Instagram (@umbra.falcon) and Facebook.'
    }
  }
];

export const UNAVAILABLE_KEYWORDS = [
  'prix', 'tarif', 'combien', 'coute', 'coûte', 'dzd', 'da',
  'سعر', 'اسعار', 'أسعار', 'بكم', 'شحال', 'دينار',
  'price', 'cost', 'how much',
  'adresse', 'localisation', 'rue', 'quartier', 'magasin', 'boutique physique', 'ouvert', 'horaire', 'heure',
  'عنوان', 'موقع', 'مكان', 'ساعات', 'متى', 'يفتح', 'مفتوح', 'محل',
  'address', 'location', 'street', 'hours', 'open', 'schedule'
];

export const FALLBACK_UNAVAILABLE: Record<Language, string> = {
  fr: 'Cette information précise n’est pas disponible sur le site pour le moment. Pour un renseignement exact, contactez-nous directement sur WhatsApp ou au 05 62569381.',
  ar: 'هذه المعلومة غير متوفرة لدي حاليًا. للحصول على التفاصيل الدقيقة والمحدّثة، يُرجى التواصل معنا مباشرة عبر واتساب أو الاتصال على 05 62569381.',
  en: 'This specific information is not available here at the moment. For accurate details, please contact us directly on WhatsApp or call 05 62569381.'
};
