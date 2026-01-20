'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function Footer() {
  const tNav = useTranslations('Navigation');
  const tFooter = useTranslations('Footer');

  return (
    <footer className="border-t border-white/10 py-20 px-6 bg-background-dark">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <div className="size-5 bg-primary"></div>
            <h2 className="text-lg font-bold tracking-tighter uppercase italic">Gamastrenix</h2>
          </div>
          <p className="max-w-sm opacity-50 text-sm leading-relaxed mb-8">
            {tFooter('description')}
          </p>
          <div className="flex gap-4">
            <a className="size-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:text-background-dark transition-all" href="#">
              <span className="material-symbols-outlined text-lg">public</span>
            </a>
            <a className="size-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:text-background-dark transition-all" href="#">
              <span className="material-symbols-outlined text-lg">share</span>
            </a>
          </div>
        </div>
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-6">{tFooter('navigationTitle')}</h4>
          <ul className="space-y-4 text-sm opacity-60">
            <li><a className="hover:text-primary transition-colors" href="/#philosophy">{tNav('philosophy')}</a></li>
            <li><a className="hover:text-primary transition-colors" href="/#partners">{tNav('partners')}</a></li>
            <li><a className="hover:text-primary transition-colors" href="/#services">{tNav('services')}</a></li>
            <li><Link className="hover:text-primary transition-colors" href="/contact">{tNav('contact')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-black uppercase tracking-widest text-primary mb-6">{tFooter('locationsTitle')}</h4>
          <p className="text-sm opacity-60 mb-4">
            {tFooter('hq')}<br />
            {tFooter('hqCity')}
          </p>
          <p className="text-sm opacity-60">
            {tFooter('lab')}<br />
            {tFooter('labCity')}
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] uppercase tracking-widest opacity-40">{tFooter('copyright')}</p>
        <div className="flex gap-8 text-[10px] uppercase tracking-widest opacity-40">
          <a className="hover:text-primary" href="#">{tFooter('privacy')}</a>
          <a className="hover:text-primary" href="#">{tFooter('terms')}</a>
        </div>
      </div>
    </footer>
  );
}
