import { Language } from '../data/knowledge';
import { ProductCategoryId } from '../data/products';

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    philosophy: string;
    about: string;
    collection: string;
    order: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
  };
  language: {
    label: string;
    names: Record<Language, string>;
  };
  music: {
    play: string;
    pause: string;
    playing: string;
    muted: string;
    lyricsTitle: string;
    lyricsEmpty: string;
    openLyrics: string;
    closeLyrics: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subline: string;
    ctaOrder: string;
    ctaWhatsapp: string;
    scrollCue: string;
    reelTag: string;
    reelTitle: string;
    pauseReel: string;
    playReel: string;
  };
  quotes: {
    sectionLabel: string;
    items: [string, string, string];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    pillars: {
      authenticity: { title: string; body: string };
      advice: { title: string; body: string };
      delivery: { title: string; body: string };
    };
  };
  collection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: Record<ProductCategoryId, string>;
    viewDetails: string;
    noPriceLabel: string;
    pendingPhotoBadge: string;
    pendingPhotoNote: string;
    modal: {
      close: string;
      highlightsTitle: string;
      usageTitle: string;
      priceNoteTitle: string;
      priceNoteBody: string;
      orderTitle: string;
      orderWhatsapp: string;
      orderInstagram: string;
      orderFacebook: string;
      orderPhone: string;
      prefillForm: string;
      toggleVideo: string;
      showPhoto: string;
    };
    emptyTitle: string;
    emptyBody: string;
    emptyCta: string;
    ritualEyebrow: string;
    ritualTitle: string;
    ritualBody: string;
    ritualCta: string;
    paymentEyebrow: string;
    paymentNote: string;
  };
  order: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      quick: string;
      preorder: string;
    };
    fields: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      city: string;
      cityPlaceholder: string;
      occasion: string;
      occasionPlaceholder: string;
      date: string;
      recipient: string;
      recipientPlaceholder: string;
      cardNote: string;
      cardNotePlaceholder: string;
      notes: string;
      notesPlaceholder: string;
    };
    submit: string;
    submitting: string;
    callNow: string;
    errors: {
      nameRequired: string;
      phoneInvalid: string;
      cityRequired: string;
      occasionRequired: string;
      dateRequired: string;
      genericError: string;
    };
    success: {
      title: string;
      body: string;
      openWhatsapp: string;
      openWhatsappDirect: string;
      openMail: string;
      copied: string;
      copyMessage: string;
      reset: string;
    };
  };
  closing: {
    quote: string;
    subtitle: string;
    ctaWhatsapp: string;
    ctaCall: string;
  };
  footer: {
    tagline: string;
    rights: string;
    deliveryTag: string;
  };
  chatbot: {
    openLabel: string;
    closeLabel: string;
    title: string;
    subtitle: string;
    typing: string;
    welcome: string;
    placeholder: string;
    send: string;
    suggestions: {
      quickOrder: string;
      preorder: string;
      payment: string;
      categories: string;
      contact: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  fr: {
    meta: {
      title: 'UMBRA — Soins • Beauté • Précision | Cosmétiques & Soins Quotidiens',
      description:
        'Sélection rigoureuse de produits cosmétiques et soins quotidiens. Authenticité garantie, conseils ciblés et livraison 58 wilayas en Algérie.'
    },
    nav: {
      philosophy: 'Philosophie',
      about: 'À propos',
      collection: 'Sélection',
      order: 'Commander',
      contact: 'Contact',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu'
    },
    language: {
      label: 'Langue',
      names: { fr: 'Français', ar: 'العربية', en: 'English' }
    },
    music: {
      play: 'Activer l’ambiance sonore',
      pause: 'Couper l’ambiance sonore',
      playing: 'Son actif',
      muted: 'Muet',
      lyricsTitle: 'Paroles synchronisées',
      lyricsEmpty: 'Aucune piste de paroles n’est chargée pour le moment. L’ambiance instrumentale reste active.',
      openLyrics: 'Afficher les paroles',
      closeLyrics: 'Fermer les paroles'
    },
    hero: {
      eyebrow: 'Soins • Beauté • Précision',
      headline: 'La pureté du geste, l’exigence du soin authentique.',
      subline: 'Sélection rigoureuse de produits cosmétiques et soins quotidiens. Livraison 58 wilayas.',
      ctaOrder: 'Commander',
      ctaWhatsapp: 'Discuter sur WhatsApp',
      scrollCue: 'Découvrir',
      reelTag: 'Atelier Visuel',
      reelTitle: 'Rituels & Textures',
      pauseReel: 'Mettre la vidéo en pause',
      playReel: 'Lire la vidéo'
    },
    quotes: {
      sectionLabel: 'Manifeste sensoriel',
      items: [
        'Chaque goutte choisie avec précision révèle l’éclat calme d’une peau respectée.',
        'L’authenticité d’un soin ne se devine pas : elle se ressent dès le premier rituel.',
        'La beauté durable naît de gestes justes, guidés par l’écoute et l’exigence.'
      ]
    },
    about: {
      eyebrow: 'Notre exigence',
      title: 'Une maison dédiée aux soins quotidiens d’exception',
      lead: 'UMBRA réunit une sélection rigoureuse de produits cosmétiques pensés pour accompagner chaque rituel avec justesse, transparence et sérénité.',
      pillars: {
        authenticity: {
          title: 'Authenticité garantie',
          body: 'Chaque formule proposée fait l’objet d’une sélection rigoureuse afin de préserver la confiance et l’intégrité de vos soins.'
        },
        advice: {
          title: 'Conseils ciblés & accompagnement',
          body: 'Un échange direct pour orienter votre choix selon vos besoins quotidiens, en DM ou sur WhatsApp.'
        },
        delivery: {
          title: 'Livraison 58 wilayas',
          body: 'Expédition suivie vers l’ensemble des 58 wilayas d’Algérie pour recevoir vos soins où que vous soyez.'
        }
      }
    },
    collection: {
      eyebrow: 'Catalogue curaté',
      title: 'Sélection & Rituels',
      subtitle: 'Cliquez sur n’importe quel soin pour découvrir ses actifs, son rituel d’application et commander directement.',
      categories: {
        all: 'Tout voir (10)',
        suncare: 'Protection Solaire',
        cleansers: 'Nettoyage & Masques',
        ampoules: 'Ampoules & Soins',
        kits: 'Coffrets Voyage'
      },
      viewDetails: 'Découvrir le soin',
      noPriceLabel: 'Tarif sur demande',
      pendingPhotoBadge: 'Édition Atelier • Nettoyant Mousse',
      pendingPhotoNote: 'Présentation studio UMBRA — Contactez-nous sur WhatsApp pour recevoir une photo réelle en boutique.',
      modal: {
        close: 'Fermer la fiche produit',
        highlightsTitle: 'Points clés de la formule',
        usageTitle: 'Rituel d’application',
        priceNoteTitle: 'Disponibilité & tarif sur demande',
        priceNoteBody: 'Aucun prix n’est figé ici : contactez UMBRA directement via WhatsApp, Instagram, Facebook ou par téléphone pour confirmer le tarif du jour et la livraison.',
        orderTitle: 'Commander ou demander conseil',
        orderWhatsapp: 'Commander sur WhatsApp',
        orderInstagram: 'Message Instagram',
        orderFacebook: 'Message Facebook',
        orderPhone: 'Appeler 05 62569381',
        prefillForm: 'Remplir le formulaire de commande',
        toggleVideo: 'Ambiance texture vidéo',
        showPhoto: 'Voir photo du produit'
      },
      emptyTitle: 'Aucun soin dans cette catégorie',
      emptyBody: 'Contactez UMBRA directement sur WhatsApp pour connaître les disponibilités du moment.',
      emptyCta: 'Demander conseil sur WhatsApp',
      ritualEyebrow: 'Accompagnement & Coffrets',
      ritualTitle: 'Composer une routine ou une attention soignée',
      ritualBody: 'Besoin d’un conseil ciblé ou d’une sélection sur mesure pour une attention particulière ? Échangez directement avec UMBRA pour préparer votre choix selon les disponibilités.',
      ritualCta: 'Préparer une demande',
      paymentEyebrow: 'Moyens de règlement',
      paymentNote: 'Modalités confirmées directement lors de la validation de votre commande.'
    },
    order: {
      eyebrow: 'Commande & Accompagnement',
      title: 'Passer commande',
      subtitle: 'Remplissez votre demande en quelques secondes pour ouvrir un échange pré-rempli avec notre équipe.',
      tabs: {
        quick: 'Commande rapide',
        preorder: 'Pré-commande'
      },
      fields: {
        name: 'Nom complet',
        namePlaceholder: 'Votre nom et prénom',
        phone: 'Téléphone',
        phonePlaceholder: '05 XX XX XX XX',
        city: 'Ville / Wilaya',
        cityPlaceholder: 'Ex : Alger, Oran, Batna…',
        occasion: 'Soin souhaité ou occasion',
        occasionPlaceholder: 'Ex : Routine hydratation, soin capillaire, conseil…',
        date: 'Date souhaitée',
        recipient: 'Nom du destinataire (optionnel)',
        recipientPlaceholder: 'Si la commande est destinée à une autre personne',
        cardNote: 'Message d’accompagnement (optionnel)',
        cardNotePlaceholder: 'Un mot personnalisé si besoin…',
        notes: 'Précisions complémentaires (optionnel)',
        notesPlaceholder: 'Type de peau, préférences ou questions…'
      },
      submit: 'Préparer ma commande WhatsApp',
      submitting: 'Préparation en cours…',
      callNow: 'Appeler le 05 62569381',
      errors: {
        nameRequired: 'Veuillez saisir votre nom complet.',
        phoneInvalid: 'Veuillez saisir un numéro de téléphone valide (au moins 9 chiffres).',
        cityRequired: 'Veuillez indiquer votre ville ou wilaya.',
        occasionRequired: 'Veuillez préciser le soin recherché ou l’occasion.',
        dateRequired: 'Veuillez choisir une date souhaitée.',
        genericError: 'Impossible d’ouvrir le lien automatiquement. Utilisez les boutons ci-dessous.'
      },
      success: {
        title: 'Votre message est prêt',
        body: 'Votre demande a été structurée. Ouvrez WhatsApp pour nous l’envoyer ou copiez le récapitulatif ci-dessous.',
        openWhatsapp: 'Ouvrir WhatsApp UMBRA',
        openWhatsappDirect: 'Envoyer avec texte pré-rempli',
        openMail: 'Envoyer par e-mail',
        copied: 'Message copié dans le presse-papiers',
        copyMessage: 'Copier le message',
        reset: 'Nouvelle demande'
      }
    },
    closing: {
      quote: 'Prenez soin de l’essentiel, avec précision et authenticité.',
      subtitle: 'Commandez ou demandez conseil en DM — Livraison 58 wilayas.',
      ctaWhatsapp: 'Écrire sur WhatsApp',
      ctaCall: 'Appeler 05 62569381'
    },
    footer: {
      tagline: 'Soins • Beauté • Précision',
      rights: 'UMBRA. Tous droits réservés.',
      deliveryTag: 'Livraison 58 wilayas'
    },
    chatbot: {
      openLabel: 'Ouvrir l’assistant UMBRA',
      closeLabel: 'Fermer l’assistant',
      title: 'Assistant UMBRA',
      subtitle: 'Réponses basées sur nos informations vérifiées',
      typing: 'Rédaction…',
      welcome: 'Bienvenue chez UMBRA. Posez vos questions sur nos soins, l’authenticité, la livraison 58 wilayas ou comment commander.',
      placeholder: 'Posez votre question…',
      send: 'Envoyer',
      suggestions: {
        quickOrder: 'Commande rapide',
        preorder: 'Pré-commande',
        payment: 'Paiement',
        categories: 'Catégories',
        contact: 'Contact'
      }
    }
  },
  ar: {
    meta: {
      title: 'UMBRA — عناية • جمال • دقة | مستحضرات التجميل والعناية اليومية',
      description:
        'اختيار دقيق لمنتجات التجميل والعناية اليومية. أصالة مضمونة، نصائح مخصّصة وتوصيل إلى 58 ولاية عبر الجزائر.'
    },
    nav: {
      philosophy: 'الفلسفة',
      about: 'من نحن',
      collection: 'المجموعة',
      order: 'اطلب الآن',
      contact: 'تواصل معنا',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة'
    },
    language: {
      label: 'اللغة',
      names: { fr: 'Français', ar: 'العربية', en: 'English' }
    },
    music: {
      play: 'تشغيل الموسيقى الهادئة',
      pause: 'إيقاف الموسيقى',
      playing: 'قيد التشغيل',
      muted: 'صامت',
      lyricsTitle: 'كلمات متزامنة',
      lyricsEmpty: 'لا توجد كلمات مضافة حاليًا. الأجواء الصوتية الهادئة تعمل بشكل مستقل.',
      openLyrics: 'عرض الكلمات',
      closeLyrics: 'إغلاق الكلمات'
    },
    hero: {
      eyebrow: 'عناية • جمال • دقة',
      headline: 'نقاءُ الاختيار، ودقّةُ العناية الأصيلة.',
      subline: 'اختيار صارم لمستحضرات التجميل والعناية اليومية. توصيل إلى 58 ولاية.',
      ctaOrder: 'اطلب الآن',
      ctaWhatsapp: 'تحدث معنا عبر واتساب',
      scrollCue: 'اكتشف المزيد',
      reelTag: 'عرض مرئي',
      reelTitle: 'طقوس وقوام العناية',
      pauseReel: 'إيقاف الفيديو مؤقتًا',
      playReel: 'تشغيل الفيديو'
    },
    quotes: {
      sectionLabel: 'رسالتنا الجمالية',
      items: [
        'كل قطرة مُختارة بعناية تكشف إشراقةً هادئة لبشرةٍ تُحترم تفاصيلها.',
        'أصالةُ العناية لا تُخَمَّن، بل تُلمَس في صفاء روتينكِ منذ اللحظة الأولى.',
        'الجمال الدائم يبدأ بخطواتٍ مدروسة، تقودها الخبرة والاستشارة الدقيقة.'
      ]
    },
    about: {
      eyebrow: 'التزامنا',
      title: 'اختيار دقيق يضع الأصالة والعناية في المقام الأول',
      lead: 'تجمع UMBRA تشكيلة مختارة بعناية من منتجات التجميل والعناية اليومية، مع التزام تام بالمصداقية والمرافقة الشخصية.',
      pillars: {
        authenticity: {
          title: 'أصالة مضمونة',
          body: 'كل منتج يمرّ بانتقاء صارم لضمان الجودة والأصالة التامة في روتينك اليومي.'
        },
        advice: {
          title: 'نصائح موجّهة ومرافقة',
          body: 'استشارة وتوجيه مخصّص لاختيار ما يلائم بشرتك وشعرك عبر رسائل واتساب أو إنستغرام.'
        },
        delivery: {
          title: 'توصيل 58 ولاية',
          body: 'خدمة شحن تغطي جميع ولايات الجزائر الـ 58 لتصلك عنايتك أينما كنت.'
        }
      }
    },
    collection: {
      eyebrow: 'التشكيلة المختارة',
      title: 'المنتجات المختارة والروتين',
      subtitle: 'اضغط على أي منتج لاكتشاف وصفه الكامل وطريقة استخدامه والطلب مباشرة عبر قنواتنا الرسمية.',
      categories: {
        all: 'الكل (10)',
        suncare: 'الحماية من الشمس',
        cleansers: 'التنظيف والماسكات',
        ampoules: 'الأمبولات والعناية',
        kits: 'مجموعات السفر'
      },
      viewDetails: 'عرض التفاصيل',
      noPriceLabel: 'السعر عند التواصل',
      pendingPhotoBadge: 'إصدار العناية • غسول رغوي لطيف',
      pendingPhotoNote: 'عرض تصميمي من UMBRA — راسلنا عبر واتساب للحصول على صورة حقيقية فورية للعبوة.',
      modal: {
        close: 'إغلاق بطاقة المنتج',
        highlightsTitle: 'أبرز المزايا',
        usageTitle: 'طريقة الاستخدام',
        priceNoteTitle: 'السعر والتوفّر عبر التواصل المباشر',
        priceNoteBody: 'حرصًا على دقة التوفّر والأسعار المحدّثة، تواصل مباشرة عبر واتساب أو إنستغرام أو فيسبوك أو الهاتف لتأكيد السعر والتوصيل.',
        orderTitle: 'اطلب هذا المنتج أو استفسر الآن',
        orderWhatsapp: 'طلب عبر واتساب',
        orderInstagram: 'مراسلة إنستغرام',
        orderFacebook: 'مراسلة فيسبوك',
        orderPhone: 'اتصال: \u206605 62569381\u2069',
        prefillForm: 'أو تعبئة نموذج الطلب السريع',
        toggleVideo: 'عرض أجواء الفيديو',
        showPhoto: 'عرض صورة المنتج'
      },
      emptyTitle: 'لا توجد منتجات في هذا التصنيف',
      emptyBody: 'تواصل معنا عبر واتساب لمعرفة المنتجات المتوفرة حاليًا.',
      emptyCta: 'اطلب استشارة عبر واتساب',
      ritualEyebrow: 'مرافقة واختيارات خاصة',
      ritualTitle: 'تنسيق روتين عناية أو هدية مدروسة',
      ritualBody: 'هل تبحث عن توصية دقيقة لروتين يومي أو اختيار هدية عناية أنيقة؟ تواصل معنا مباشرة لنرافقك في اختيار الأنسب حسب التوفّر.',
      ritualCta: 'تجهيز طلب استشارة',
      paymentEyebrow: 'وسائل الدفع المعتمدة',
      paymentNote: 'تُؤكَّد تفاصيل الدفع مباشرة عند تأكيد الطلب عبر واتساب.'
    },
    order: {
      eyebrow: 'الطلب والاستشارة',
      title: 'أرسل طلبك',
      subtitle: 'املأ الحقول التالية لتجهيز رسالة طلب واضحة والتواصل معنا مباشرة.',
      tabs: {
        quick: 'طلب سريع',
        preorder: 'طلب مسبق'
      },
      fields: {
        name: 'الاسم الكامل',
        namePlaceholder: 'اكتب اسمك الكامل',
        phone: 'رقم الهاتف',
        phonePlaceholder: '05 XX XX XX XX',
        city: 'المدينة / الولاية',
        cityPlaceholder: 'مثال: الجزائر، وهران، باتنة…',
        occasion: 'العناية المطلوبة أو المناسبة',
        occasionPlaceholder: 'مثال: ترطيب البشرة، عناية بالشعر، استشارة…',
        date: 'التاريخ المفضّل',
        recipient: 'اسم المستلم (اختياري)',
        recipientPlaceholder: 'في حال كان الطلب موجّهًا لشخص آخر',
        cardNote: 'نص بطاقة أو إهداء (اختياري)',
        cardNotePlaceholder: 'اكتب عبارة لطيفة عند الرغبة…',
        notes: 'ملاحظات إضافية (اختياري)',
        notesPlaceholder: 'نوع البشرة، احتياجات خاصة أو استفسار…'
      },
      submit: 'تجهيز الطلب عبر واتساب',
      submitting: 'جاري التجهيز…',
      callNow: 'اتصل على \u206605 62569381\u2069',
      errors: {
        nameRequired: 'يرجى إدخال الاسم الكامل.',
        phoneInvalid: 'يرجى إدخال رقم هاتف صحيح (9 أرقام على الأقل).',
        cityRequired: 'يرجى كتابة المدينة أو الولاية.',
        occasionRequired: 'يرجى تحديد العناية المطلوبة أو المناسبة.',
        dateRequired: 'يرجى اختيار التاريخ المفضّل.',
        genericError: 'تعذر فتح الرابط تلقائيًا. يمكنك استخدام الأزرار أدناه.'
      },
      success: {
        title: 'رسالة طلبك جاهزة',
        body: 'تم تنسيق تفاصيل طلبك بنجاح. افتح واتساب لإرسالها مباشرة أو انسخ النص الجاهز أدناه.',
        openWhatsapp: 'فتح واتساب UMBRA',
        openWhatsappDirect: 'إرسال بنص جاهز عبر واتساب',
        openMail: 'إرسال عبر البريد الإلكتروني',
        copied: 'تم نسخ الرسالة',
        copyMessage: 'نسخ نص الطلب',
        reset: 'طلب جديد'
      }
    },
    closing: {
      quote: 'اعتنِ بتفاصيل جمالك بدقّةٍ وأصالة.',
      subtitle: 'اطلب أو استشرنا عبر الرسائل — التوصيل متوفّر إلى 58 ولاية.',
      ctaWhatsapp: 'راسلنا على واتساب',
      ctaCall: 'اتصل: \u206605 62569381\u2069'
    },
    footer: {
      tagline: 'عناية • جمال • دقة',
      rights: 'UMBRA. جميع الحقوق محفوظة.',
      deliveryTag: 'توصيل 58 ولاية'
    },
    chatbot: {
      openLabel: 'فتح مساعد UMBRA',
      closeLabel: 'إغلاق المساعد',
      title: 'مساعد UMBRA',
      subtitle: 'إجابات معتمدة على المعلومات المؤكدة فقط',
      typing: 'يكتب الآن…',
      welcome: 'مرحبًا بك في UMBRA. اسألنا عن العناية والأصالة، التوصيل إلى 58 ولاية، أو طريقة الطلب.',
      placeholder: 'اكتب سؤالك هنا…',
      send: 'إرسال',
      suggestions: {
        quickOrder: 'طلب سريع',
        preorder: 'طلب مسبق',
        payment: 'الدفع',
        categories: 'الفئات',
        contact: 'التواصل'
      }
    }
  },
  en: {
    meta: {
      title: 'UMBRA — Soins • Beauté • Précision | Cosmetics & Daily Care',
      description:
        'Rigorous selection of cosmetics and daily skincare essentials. Guaranteed authenticity, targeted advice, and delivery across 58 wilayas in Algeria.'
    },
    nav: {
      philosophy: 'Philosophy',
      about: 'About',
      collection: 'Selection',
      order: 'Order',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu'
    },
    language: {
      label: 'Language',
      names: { fr: 'Français', ar: 'العربية', en: 'English' }
    },
    music: {
      play: 'Play ambient sound',
      pause: 'Mute ambient sound',
      playing: 'Playing',
      muted: 'Muted',
      lyricsTitle: 'Synced Lyrics',
      lyricsEmpty: 'No lyrics track is loaded yet. The calm instrumental ambience remains active.',
      openLyrics: 'Show lyrics',
      closeLyrics: 'Close lyrics'
    },
    hero: {
      eyebrow: 'Soins • Beauté • Précision',
      headline: 'The clarity of ritual, the precision of authentic care.',
      subline: 'Curated cosmetics and daily skincare essentials. Delivery across all 58 wilayas.',
      ctaOrder: 'Order Now',
      ctaWhatsapp: 'Chat on WhatsApp',
      scrollCue: 'Explore',
      reelTag: 'Visual Atelier',
      reelTitle: 'Textures & Rituals',
      pauseReel: 'Pause showcase video',
      playReel: 'Play showcase video'
    },
    quotes: {
      sectionLabel: 'Sensory manifesto',
      items: [
        'Every drop chosen with precision reveals the quiet radiance of respected skin.',
        'True authenticity in skincare is never guessed—it is felt from the very first ritual.',
        'Lasting beauty grows from thoughtful gestures guided by attentive, targeted care.'
      ]
    },
    about: {
      eyebrow: 'Our Standard',
      title: 'Dedicated to authentic daily beauty and precision care',
      lead: 'UMBRA brings together a rigorous selection of cosmetics and daily care essentials backed by honest advice and attentive support.',
      pillars: {
        authenticity: {
          title: 'Guaranteed Authenticity',
          body: 'Every curated formula is selected with rigor to safeguard the trust and purity of your daily routine.'
        },
        advice: {
          title: 'Targeted Advice & Guidance',
          body: 'Direct, thoughtful consultation via DM or WhatsApp to match your real skin and hair needs.'
        },
        delivery: {
          title: '58 Wilayas Delivery',
          body: 'Nationwide shipping across all 58 wilayas of Algeria so your essentials reach you anywhere.'
        }
      }
    },
    collection: {
      eyebrow: 'Curated Catalog',
      title: 'Selection & Rituals',
      subtitle: 'Click any skincare formula to explore its full description, usage ritual, and direct ordering channels.',
      categories: {
        all: 'All (10)',
        suncare: 'Sun Care',
        cleansers: 'Cleansers & Masks',
        ampoules: 'Ampoules & Care',
        kits: 'Travel Kits'
      },
      viewDetails: 'View Details',
      noPriceLabel: 'Price on inquiry',
      pendingPhotoBadge: 'Atelier Edition • Foaming Cleanser',
      pendingPhotoNote: 'UMBRA studio render — Message us on WhatsApp anytime for a live boutique photo.',
      modal: {
        close: 'Close product details',
        highlightsTitle: 'Key Formula Highlights',
        usageTitle: 'Daily Application Ritual',
        priceNoteTitle: 'Availability & Pricing via Direct Contact',
        priceNoteBody: 'Pricing is never listed statically here—reach out directly via WhatsApp, Instagram, Facebook, or phone to confirm availability and delivery.',
        orderTitle: 'Order or Inquire Directly',
        orderWhatsapp: 'Order on WhatsApp',
        orderInstagram: 'Message on Instagram',
        orderFacebook: 'Message on Facebook',
        orderPhone: 'Call 05 62569381',
        prefillForm: 'Pre-fill Quick Order Form',
        toggleVideo: 'Ambient Texture Video',
        showPhoto: 'Show Product Photo'
      },
      emptyTitle: 'No products in this filter',
      emptyBody: 'Message UMBRA directly on WhatsApp for currently available selections.',
      emptyCta: 'Ask for Advice on WhatsApp',
      ritualEyebrow: 'Guidance & Bespoke Care',
      ritualTitle: 'Curate a daily routine or thoughtful care set',
      ritualBody: 'Looking for targeted skincare guidance or a tailored selection? Connect directly with UMBRA to prepare your order based on current availability.',
      ritualCta: 'Start a Consultation',
      paymentEyebrow: 'Payment Options',
      paymentNote: 'Exact payment arrangements are confirmed directly with you on WhatsApp.'
    },
    order: {
      eyebrow: 'Order & Consultation',
      title: 'Place an Order',
      subtitle: 'Complete your request below to prepare a structured message for our WhatsApp desk.',
      tabs: {
        quick: 'Quick Order',
        preorder: 'Pre-Order'
      },
      fields: {
        name: 'Full Name',
        namePlaceholder: 'Your full name',
        phone: 'Phone Number',
        phonePlaceholder: '05 XX XX XX XX',
        city: 'City / Wilaya',
        cityPlaceholder: 'e.g. Algiers, Oran, Batna…',
        occasion: 'Desired Care or Occasion',
        occasionPlaceholder: 'e.g. Hydration serum, hair ritual, consultation…',
        date: 'Preferred Date',
        recipient: 'Recipient Name (optional)',
        recipientPlaceholder: 'If ordering on behalf of someone else',
        cardNote: 'Card Message (optional)',
        cardNotePlaceholder: 'Optional personal note…',
        notes: 'Additional Notes (optional)',
        notesPlaceholder: 'Skin type, preferences, or questions…'
      },
      submit: 'Prepare WhatsApp Order',
      submitting: 'Preparing…',
      callNow: 'Call 05 62569381',
      errors: {
        nameRequired: 'Please enter your full name.',
        phoneInvalid: 'Please enter a valid phone number (at least 9 digits).',
        cityRequired: 'Please enter your city or wilaya.',
        occasionRequired: 'Please specify the desired care or occasion.',
        dateRequired: 'Please select a preferred date.',
        genericError: 'Could not open automatically. Please use the buttons below.'
      },
      success: {
        title: 'Your order message is ready',
        body: 'Your details are formatted below. Open WhatsApp to send it directly or copy the summary.',
        openWhatsapp: 'Open UMBRA WhatsApp',
        openWhatsappDirect: 'Send Pre-filled Text',
        openMail: 'Send via Email',
        copied: 'Copied to clipboard',
        copyMessage: 'Copy Message',
        reset: 'New Request'
      }
    },
    closing: {
      quote: 'Care for what matters most, with clarity and precision.',
      subtitle: 'Order or ask for advice in DM — Delivery across 58 wilayas.',
      ctaWhatsapp: 'Message on WhatsApp',
      ctaCall: 'Call 05 62569381'
    },
    footer: {
      tagline: 'Soins • Beauté • Précision',
      rights: 'UMBRA. All rights reserved.',
      deliveryTag: '58 Wilayas Delivery'
    },
    chatbot: {
      openLabel: 'Open UMBRA assistant',
      closeLabel: 'Close assistant',
      title: 'UMBRA Assistant',
      subtitle: 'Answers strictly from verified store info',
      typing: 'Typing…',
      welcome: 'Welcome to UMBRA. Ask about our authenticity guarantee, targeted advice, 58-wilaya delivery, or ordering.',
      placeholder: 'Ask a question…',
      send: 'Send',
      suggestions: {
        quickOrder: 'Quick Order',
        preorder: 'Pre-Order',
        payment: 'Payment',
        categories: 'Categories',
        contact: 'Contact'
      }
    }
  }
};
