import { BUSINESS } from '../data/business';
import { Language } from '../data/knowledge';
import { TRANSLATIONS } from '../i18n/translations';
import { LanguageSwitcher } from './LanguageSwitcher';
import {
  FacebookIcon,
  InstagramIcon,
  LinktreeIcon,
  MailIcon,
  PhoneIcon,
  TelegramIcon,
  ThreadsIcon,
  WhatsAppIcon
} from './SocialIcons';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function Footer({ lang, onChangeLang }: FooterProps) {
  const t = TRANSLATIONS[lang];
  const { links } = BUSINESS;

  const socialItems = [
    links.instagram
      ? {
          id: 'instagram',
          href: links.instagram,
          label: 'Instagram @umbra.falcon',
          external: true,
          Icon: InstagramIcon
        }
      : null,
    links.facebook
      ? {
          id: 'facebook',
          href: links.facebook,
          label: 'Facebook UMBRA',
          external: true,
          Icon: FacebookIcon
        }
      : null,
    links.whatsappMessageUrl
      ? {
          id: 'whatsapp',
          href: links.whatsappMessageUrl,
          label: 'WhatsApp UMBRA',
          external: true,
          Icon: WhatsAppIcon
        }
      : null,
    links.telegram
      ? {
          id: 'telegram',
          href: links.telegram,
          label: 'Telegram',
          external: true,
          Icon: TelegramIcon
        }
      : null,
    links.threads
      ? {
          id: 'threads',
          href: links.threads,
          label: 'Threads',
          external: true,
          Icon: ThreadsIcon
        }
      : null,
    links.email
      ? {
          id: 'email',
          href: `mailto:${links.email}`,
          label: 'Email',
          external: false,
          Icon: MailIcon
        }
      : null,
    links.phoneHref
      ? {
          id: 'phone',
          href: links.phoneHref,
          label: `${links.phoneDisplay}`,
          external: false,
          Icon: PhoneIcon
        }
      : null,
    links.linktree
      ? {
          id: 'linktree',
          href: links.linktree,
          label: 'Linktree',
          external: true,
          Icon: LinktreeIcon
        }
      : null
  ].filter(Boolean) as {
    id: string;
    href: string;
    label: string;
    external: boolean;
    Icon: typeof InstagramIcon;
  }[];

  return (
    <footer className="relative z-20 bg-[#260913] text-[#FEFEFE] border-t border-[#FEFEFE]/15 pt-12 pb-24 px-4 sm:px-6">
      <div className="max-w-[1140px] mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-2xl font-bold tracking-wider">
              {BUSINESS.brandName}
            </p>
            <p className="text-xs text-[#FEFEFE]/75 mt-1">
              {t.footer.tagline} · {t.footer.deliveryTag}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {socialItems.map(({ id, href, label, external, Icon }) => (
              <a
                key={id}
                href={href}
                aria-label={label}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#FEFEFE]/20 bg-[#FEFEFE]/5 hover:bg-[#FEFEFE] hover:text-[#421525] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FEFEFE]"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}

            <div className="ms-2">
              <LanguageSwitcher lang={lang} onChange={onChangeLang} compact upwards />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#FEFEFE]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#FEFEFE]/65">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
          <p className="tabular-nums">{BUSINESS.links.phoneDisplay} · {BUSINESS.handle}</p>
        </div>
      </div>
    </footer>
  );
}
