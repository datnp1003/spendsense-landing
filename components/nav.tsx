'use client';

import { Locale } from '@/lib/i18n';
import { siteConfig } from '@/lib/config';

type Dictionary = Record<string, string | string[]>;

export function Nav({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = (key: string) => dict[key] as string;
  const chatUrl = siteConfig.chatUrl;
  const altLocale: Locale = locale === 'vi' ? 'en' : 'vi';

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/5 backdrop-blur-xl border-b border-white/10">
      <div className="flex justify-between items-center px-4 md:px-8 py-1 max-w-screen-2xl mx-auto h-16">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="SpendSense" className="h-8 w-auto" />
          <LanguageSwitch currentLocale={locale} altLocale={altLocale} />
        </div>
        <div className="hidden md:flex gap-6">
          <a className="text-label-sm text-on-surface-variant hover:text-primary transition-colors uppercase tracking-wider" href="#features">
            {t('nav.features')}
          </a>
          <a className="text-label-sm text-on-surface-variant hover:text-primary transition-colors uppercase tracking-wider" href="#how-it-works">
            {t('nav.howItWorks')}
          </a>
          <a className="text-label-sm text-on-surface-variant hover:text-primary transition-colors uppercase tracking-wider" href="#dashboard">
            {t('nav.reports')}
          </a>
        </div>
        <a
          className="bg-primary text-primary-on px-4 py-2 rounded-lg text-label-sm font-bold active:scale-95 transition-all"
          href={chatUrl}
        >
          {t('nav.cta')}
        </a>
      </div>
    </nav>
  );
}

function LanguageSwitch({ currentLocale, altLocale }: { currentLocale: Locale; altLocale: Locale }) {
  const label = currentLocale === 'vi' ? 'EN' : 'VI';
  return (
    <a
      href={`/${altLocale}`}
      className="text-[10px] font-bold text-on-surface-variant/60 hover:text-primary transition-colors ml-2 px-2 py-0.5 rounded border border-white/10 hover:border-primary/40"
    >
      {label}
    </a>
  );
}
