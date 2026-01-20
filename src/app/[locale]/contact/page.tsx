import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Contact() {
  const t = useTranslations('ContactPage');

  return (
    <div className="relative min-h-screen flex flex-col grid-bg">
      <style>{`
        .grid-bg {
            background-size: 40px 40px;
            background-image: 
                linear-gradient(to right, rgba(215, 242, 13, 0.03) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(215, 242, 13, 0.03) 1px, transparent 1px);
        }
      `}</style>
      
      <Navbar />

      {/* Main Content Section */}
      <main className="flex-1 px-4 md:px-10 lg:px-40 pt-32 pb-12 flex justify-center">
        <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column: Branding & Info */}
          <div className="flex flex-col">
            <h1 className="text-slate-900 dark:text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tighter uppercase mb-12">
              {t('heroTitlePrefix')} <span className="text-primary">{t('heroTitleHighlight')}</span>
            </h1>
            <div className="space-y-0">
              <div className="grid grid-cols-[120px_1fr] border-t border-white/10 py-6 items-center group">
                <p className="text-slate-500 dark:text-[#b6ba9c] text-sm font-medium uppercase tracking-widest">{t('email')}</p>
                <a className="text-slate-900 dark:text-white text-lg font-normal hover:text-primary transition-colors" href="mailto:connect@gamastrenix.com">connect@gamastrenix.com</a>
              </div>
              <div className="grid grid-cols-[120px_1fr] border-t border-white/10 py-6 items-center">
                <p className="text-slate-500 dark:text-[#b6ba9c] text-sm font-medium uppercase tracking-widest">{t('phone')}</p>
                <p className="text-slate-900 dark:text-white text-lg font-normal">+1 (555) 012-3456</p>
              </div>
              <div className="grid grid-cols-[120px_1fr] border-t border-white/10 py-6 items-center">
                <p className="text-slate-500 dark:text-[#b6ba9c] text-sm font-medium uppercase tracking-widest">{t('linkedin')}</p>
                <a className="text-slate-900 dark:text-white text-lg font-normal hover:text-primary transition-colors" href="#">/company/gamastrenix</a>
              </div>
              <div className="grid grid-cols-[120px_1fr] border-t border-b border-white/10 py-6 items-center">
                <p className="text-slate-500 dark:text-[#b6ba9c] text-sm font-medium uppercase tracking-widest">{t('status')}</p>
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-primary animate-pulse"></span>
                  <p className="text-slate-900 dark:text-white text-lg font-normal">{t('remoteHub')}</p>
                </div>
              </div>
            </div>
            <div className="mt-12 p-8 border border-white/10 rounded-xl bg-slate-100/50 dark:bg-[#26271b]/30 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary text-3xl">terminal</span>
                <div>
                  <h4 className="text-slate-900 dark:text-white font-bold text-lg mb-2 uppercase tracking-tight">{t('excellenceTitle')}</h4>
                  <p className="text-slate-600 dark:text-[#b6ba9c] leading-relaxed">{t('excellenceDesc')}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="bg-white dark:bg-[#26271b] p-8 md:p-10 rounded-xl border border-slate-200 dark:border-[#373928] shadow-2xl">
            <h3 className="text-slate-900 dark:text-white text-2xl font-bold mb-8 uppercase tracking-tight">{t('formTitle')}</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col">
                  <label className="text-slate-500 dark:text-[#b6ba9c] text-xs font-bold uppercase tracking-widest pb-2">{t('formName')}</label>
                  <input className="w-full rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-[#373928] bg-slate-50 dark:bg-[#171811] h-14 p-4 text-base font-normal placeholder:text-slate-400 dark:placeholder:text-[#b6ba9c]/50" placeholder="Your Full Name" type="text" />
                </div>
                <div className="flex flex-col">
                  <label className="text-slate-500 dark:text-[#b6ba9c] text-xs font-bold uppercase tracking-widest pb-2">{t('formCompany')}</label>
                  <input className="w-full rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-[#373928] bg-slate-50 dark:bg-[#171811] h-14 p-4 text-base font-normal placeholder:text-slate-400 dark:placeholder:text-[#b6ba9c]/50" placeholder="Organization" type="text" />
                </div>
              </div>
              <div className="flex flex-col">
                <label className="text-slate-500 dark:text-[#b6ba9c] text-xs font-bold uppercase tracking-widest pb-2">{t('formSubject')}</label>
                <input className="w-full rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-[#373928] bg-slate-50 dark:bg-[#171811] h-14 p-4 text-base font-normal placeholder:text-slate-400 dark:placeholder:text-[#b6ba9c]/50" placeholder="Nature of project" type="text" />
              </div>
              <div className="flex flex-col">
                <label className="text-slate-500 dark:text-[#b6ba9c] text-xs font-bold uppercase tracking-widest pb-2">{t('formMessage')}</label>
                <textarea className="w-full rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-[#373928] bg-slate-50 dark:bg-[#171811] p-4 text-base font-normal placeholder:text-slate-400 dark:placeholder:text-[#b6ba9c]/50 resize-none" placeholder="Briefly describe your infrastructure needs..." rows={4}></textarea>
              </div>
              <button className="w-full group flex items-center justify-center gap-3 bg-primary text-background-dark font-bold text-sm tracking-widest uppercase h-14 rounded-lg hover:shadow-[0_0_20px_rgba(215,242,13,0.3)] transition-all" type="submit">
                {t('formButton')}
                <span className="material-symbols-outlined text-lg transition-transform group-hover:translate-x-1">arrow_forward</span>
              </button>
            </form>
          </div>
        </div>
      </main>

      {/* Bottom Section: Founder Callout (Using new Footer for consistency as requested) */}
      <Footer />
    </div>
  );
}
