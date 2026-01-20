'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const tNav = useTranslations('Navigation');
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <header className="fixed top-0 w-full z-50 border-b border-white/10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="size-6 bg-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-background-dark text-lg font-bold">architecture</span>
            </div>
            <h2 className="text-slate-900 dark:text-white text-xl font-bold tracking-tighter uppercase italic">Gamastrenix</h2>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            <Link className="text-slate-900 dark:text-white text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors" href="/#philosophy">{tNav('philosophy')}</Link>
            <Link className="text-slate-900 dark:text-white text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors" href="/#partners">{tNav('partners')}</Link>
            <Link className="text-slate-900 dark:text-white text-xs font-bold uppercase tracking-widest hover:text-primary transition-colors" href="/#services">{tNav('services')}</Link>
            <Link href="/contact" className="bg-primary text-background-dark px-6 py-2 text-xs font-black uppercase tracking-widest hover:brightness-110 transition-all rounded-none block text-center content-center">
              {tNav('letsBuild')}
            </Link>
            <LanguageSwitcher />
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-primary z-50 relative"
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            <span className="material-symbols-outlined text-3xl">
              {isOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-background-dark z-40 flex flex-col items-center justify-center transition-all duration-300 ease-in-out md:hidden ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center gap-12 text-center p-6">
          <Link 
            className="text-white text-2xl font-bold uppercase tracking-widest hover:text-primary transition-colors" 
            href="/#philosophy"
          >
            {tNav('philosophy')}
          </Link>
          <Link 
            className="text-white text-2xl font-bold uppercase tracking-widest hover:text-primary transition-colors" 
            href="/#partners"
          >
            {tNav('partners')}
          </Link>
          <Link 
            className="text-white text-2xl font-bold uppercase tracking-widest hover:text-primary transition-colors" 
            href="/#services"
          >
            {tNav('services')}
          </Link>
          <Link 
            href="/contact" 
            className="text-primary text-3xl font-black uppercase tracking-widest hover:scale-105 transition-transform"
          >
            {tNav('letsBuild')}
          </Link>
          
          <div className="mt-8">
            <LanguageSwitcher />
          </div>
        </nav>
      </div>
    </>
  );
}
