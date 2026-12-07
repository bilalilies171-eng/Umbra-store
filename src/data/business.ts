export interface BusinessLinks {
  whatsappMessageUrl: string;
  whatsappDirectBase: string;
  phoneDisplay: string;
  phoneHref: string;
  instagram?: string;
  facebook?: string;
  telegram?: string;
  threads?: string;
  email?: string;
  linktree?: string;
}

export interface BusinessFacts {
  brandName: string;
  handle: string;
  tagline: string;
  country: string;
  deliveryCoverage: string;
  pillars: {
    id: 'authenticity' | 'advice' | 'delivery';
    key: string;
  }[];
  paymentBadges: {
    id: 'visa' | 'baridimob' | 'ccp';
    label: string;
  }[];
  links: BusinessLinks;
}

export const BUSINESS: BusinessFacts = {
  brandName: 'UMBRA',
  handle: '@umbra.falcon',
  tagline: 'Soins • Beauté • Précision',
  country: 'Algérie',
  deliveryCoverage: '58 wilayas',
  pillars: [
    { id: 'authenticity', key: 'authenticity' },
    { id: 'advice', key: 'advice' },
    { id: 'delivery', key: 'delivery' }
  ],
  paymentBadges: [
    { id: 'visa', label: 'Visa Card' },
    { id: 'baridimob', label: 'BaridiMob' },
    { id: 'ccp', label: 'CCP' }
  ],
  links: {
    whatsappMessageUrl: 'https://wa.me/message/QRBUD3XVQWQMO1',
    whatsappDirectBase: 'https://wa.me/213562569381',
    phoneDisplay: '05 62569381',
    phoneHref: 'tel:+213562569381',
    instagram: 'https://www.instagram.com/umbra.falcon?jplx=OThsZjAzaTBtbzR3&wa_status_inline=true',
    facebook: 'https://www.facebook.com/share/1EMyY679S7/?mibextid=wwXIfr'
  }
};
