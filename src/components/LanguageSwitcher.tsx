'use client';

import { usePathname, useRouter } from '@/i18n/routing';
import { useLocale } from 'next-intl';

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const switchLocale = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center gap-2 ml-4">
      <button
        onClick={() => switchLocale('fr')}
        className={`text-xs font-bold uppercase tracking-widest transition-colors ${
          locale === 'fr' ? 'text-primary' : 'text-slate-500 dark:text-white/60 hover:text-primary'
        }`}
      >
        FR
      </button>
      <span className="text-slate-500 dark:text-white/20">/</span>
      <button
        onClick={() => switchLocale('en')}
        className={`text-xs font-bold uppercase tracking-widest transition-colors ${
          locale === 'en' ? 'text-primary' : 'text-slate-500 dark:text-white/60 hover:text-primary'
        }`}
      >
        EN
      </button>
    </div>
  );
}
