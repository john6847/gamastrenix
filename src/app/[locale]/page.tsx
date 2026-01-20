import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  const tNav = useTranslations('Navigation');
  const tHero = useTranslations('Hero');
  const tPhil = useTranslations('Philosophy');
  const tPartner = useTranslations('Partners');
  const tService = useTranslations('Services');
  const tCTA = useTranslations('CTA');
  const tFooter = useTranslations('Footer');

  return (
    <>
      <Navbar />
      
      <main className="pt-20">
        {/* Hero Section: Editorial Bold */}
        <section className="relative min-h-[90vh] flex flex-col justify-end px-6 py-20 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8">
              <h1 className="text-6xl md:text-[120px] font-black leading-[0.85] tracking-tighter uppercase mb-8">
                {tHero('titleLine1')}<br />
                <span className="text-primary italic">{tHero('titleLine2')}</span><br />
                {tHero('titleLine3')}
              </h1>
            </div>
            <div className="md:col-span-4 border-l border-white/10 pl-8 pb-4">
              <p className="text-lg md:text-xl font-light leading-relaxed mb-8 opacity-80">
                {tHero('subtitle')}
              </p>
              <Link href="/contact" className="flex items-center gap-4 group w-fit">
                <span className="bg-primary text-background-dark p-4 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined">arrow_forward</span>
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.2em]">{tHero('cta')}</span>
              </Link>
            </div>
          </div>
          {/* Hero Decorative Image */}
          <div className="absolute top-20 right-0 -z-10 w-1/2 h-full opacity-20 md:opacity-100">
            <div 
              className="w-full h-full bg-cover bg-center grayscale contrast-125" 
              style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuApDEhsIzNMAl9jkTiakWUM-D2rhVF1EJn1uKQA-_kXYgd2MKcGag4EWMCSXTrWR7Po3Chnu4hIv0-qEPBIVxtFsQ3J9qZmwWioJA66IbN--4f8UtEqW3hCvWhrmYoRO7KpGgOeDmhg765AnxWQ-lj4IjlT8WbOBWwFaFP6Z3qXVNeN_SsfMRwwOFlb5NlFfcqPU94HVuYXReI0cXB8lsEWQfzqw5EER13PERbE9qsfnQNFb2k80Jr6VMS_XfEVYaJB87zl-iTSJMs2')"}}
            >
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-6">
          <hr className="border-white/10" />
        </div>

        {/* 01 Philosophy Section */}
        <section className="max-w-7xl mx-auto px-6 py-24" id="philosophy">
          <div className="flex flex-col md:flex-row gap-12">
            <div className="md:w-1/3">
              <h2 className="text-8xl font-black text-white/5 leading-none">{tPhil('number')}</h2>
              <h3 className="text-2xl font-bold uppercase tracking-widest -mt-8 text-primary">{tPhil('title')}</h3>
            </div>
            <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h4 className="text-4xl font-bold leading-tight">{tPhil('mainTitle')}</h4>
                <p className="opacity-70 leading-loose">
                  {tPhil('description')}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 pt-10 md:pt-0">
                <div className="p-6 bg-white/5 border border-white/10 hover:border-primary/50 transition-colors group">
                  <span className="material-symbols-outlined text-primary mb-4 block group-hover:scale-110 transition-transform">security</span>
                  <h5 className="text-lg font-bold mb-2">{tPhil('card1Title')}</h5>
                  <p className="text-sm opacity-60">{tPhil('card1Desc')}</p>
                </div>
                <div className="p-6 bg-white/5 border border-white/10 hover:border-primary/50 transition-colors group">
                  <span className="material-symbols-outlined text-primary mb-4 block group-hover:scale-110 transition-transform">monitoring</span>
                  <h5 className="text-lg font-bold mb-2">{tPhil('card2Title')}</h5>
                  <p className="text-sm opacity-60">{tPhil('card2Desc')}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 Partners: Horizontal Scrolling Gallery */}
        <section className="bg-primary/5 py-32 border-y border-white/5 overflow-hidden" id="partners">
          <div className="max-w-7xl mx-auto px-6 mb-16 flex justify-between items-end">
            <div>
              <h2 className="text-8xl font-black text-white/5 leading-none">{tPartner('number')}</h2>
              <h3 className="text-2xl font-bold uppercase tracking-widest -mt-8 text-primary">{tPartner('title')}</h3>
            </div>
            <p className="max-w-xs text-xs uppercase tracking-widest opacity-50 text-right">{tPartner('trustedBy')}</p>
          </div>
          <div className="flex overflow-x-auto gap-8 px-6 pb-12 hide-scrollbar snap-x">
            {/* Partner Card 1 */}
            <div className="min-w-[400px] snap-center bg-background-dark border border-white/10 p-10 flex flex-col justify-between group hover:border-primary transition-colors">
              <div className="space-y-4">
                <div 
                  className="h-12 w-32 bg-contain bg-no-repeat grayscale brightness-200 group-hover:grayscale-0 transition-all" 
                  style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC7ElaZoJkfj7HwUe6jjxQvO4bih4ljQi6935LqNXlrBBDVgpMcePwy27KiPIslLah7sK0g3ZpObO73ZeIruLFJ5DriG_F-6hyhUKG1oN8bLL3YdhOVi31th_-Br1lvfM4zqOaHkwtrAGQVrPqfdj-Emc6YLPcU9nBpVhndZD5d1qqj3vT3DhlCxdlMJbUZPjPkmWfTt4Aj1zZu4uvGr9e2jo6Zxv58NquVBccel10dB8TbNAJJjn_2jtC5iAvRgh9xYcF0_dubwbcl')"}}
                ></div>
                <h4 className="text-2xl font-bold">{tPartner('card1Title')}</h4>
                <p className="text-sm opacity-70">{tPartner('card1Desc')}</p>
              </div>
              <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">{tPartner('card1Tag')}</span>
                <span className="material-symbols-outlined text-sm">north_east</span>
              </div>
            </div>
            
            {/* Partner Card 2 */}
            <div className="min-w-[400px] snap-center bg-background-dark border border-white/10 p-10 flex flex-col justify-between group hover:border-primary transition-colors">
              <div className="space-y-4">
                <div 
                  className="h-12 w-32 bg-contain bg-no-repeat grayscale brightness-200 group-hover:grayscale-0 transition-all" 
                  style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuD2_eQF7nTPnMzrKrlbSIEjSskFOXVObfWhV0Dz59MPHi_o_rxJmiwIvNSJWgYUfm8IZQ5IH5ZAioUYCbbLcpNr_c-t_GR-ro51i_5KmxFE4EfAWhEGb-1XZFlkYcnHrBrGRgnlwrvLbuzS0CwmeiDBp4eNJec8YUCLz-jPVSMyHn9hfot-4yKoLOgi4zCWuwLT5g8-4trixv3AKkyKFBH8gUiZVTTgjxuj0Irc6zgv0WtCjBn30aEYABCNRGGwIdjbIGesO-jGxFnb')"}}
                ></div>
                <h4 className="text-2xl font-bold">{tPartner('card2Title')}</h4>
                <p className="text-sm opacity-70">{tPartner('card2Desc')}</p>
              </div>
              <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">{tPartner('card2Tag')}</span>
                <span className="material-symbols-outlined text-sm">north_east</span>
              </div>
            </div>

            {/* Partner Card 3 */}
            <div className="min-w-[400px] snap-center bg-background-dark border border-white/10 p-10 flex flex-col justify-between group hover:border-primary transition-colors">
              <div className="space-y-4">
                <div className="size-12 bg-primary rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-background-dark">hub</span>
                </div>
                <h4 className="text-2xl font-bold">{tPartner('card3Title')}</h4>
                <p className="text-sm opacity-70">{tPartner('card3Desc')}</p>
              </div>
              <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">{tPartner('card3Tag')}</span>
                <span className="material-symbols-outlined text-sm">north_east</span>
              </div>
            </div>
          </div>
        </section>

        {/* 03 Services: Asymmetric Grid */}
        <section className="max-w-7xl mx-auto px-6 py-32" id="services">
          <div className="mb-20">
            <h2 className="text-8xl font-black text-white/5 leading-none">{tService('number')}</h2>
            <h3 className="text-2xl font-bold uppercase tracking-widest -mt-8 text-primary">{tService('title')}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-white/10">
            {/* Service 1 */}
            <div className="p-12 border-b md:border-b-0 md:border-r border-white/10 hover:bg-primary/5 transition-all">
              <h4 className="text-6xl font-black text-primary/20 mb-6">01</h4>
              <h5 className="text-xl font-bold mb-4 uppercase tracking-tighter" dangerouslySetInnerHTML={{ __html: tService.raw('card1Title').replace(' ', '<br/>') }}></h5>
              <p className="text-sm opacity-60 mb-8 leading-relaxed">{tService('card1Desc')}</p>
              <ul className="space-y-2 text-xs font-bold uppercase tracking-wider">
                {(tService.raw('card1Items') as string[]).map((item, i) => (
                  <li key={i} className="flex items-center gap-2"><span className="size-1 bg-primary"></span> {item}</li>
                ))}
              </ul>
            </div>
            
            {/* Service 2 */}
            <div className="p-12 border-b md:border-b-0 md:border-r border-white/10 hover:bg-primary/5 transition-all">
              <h4 className="text-6xl font-black text-primary/20 mb-6">02</h4>
              <h5 className="text-xl font-bold mb-4 uppercase tracking-tighter" dangerouslySetInnerHTML={{ __html: tService.raw('card2Title').replace(' ', '<br/>') }}></h5>
              <p className="text-sm opacity-60 mb-8 leading-relaxed">{tService('card2Desc')}</p>
              <ul className="space-y-2 text-xs font-bold uppercase tracking-wider">
                {(tService.raw('card2Items') as string[]).map((item, i) => (
                  <li key={i} className="flex items-center gap-2"><span className="size-1 bg-primary"></span> {item}</li>
                ))}
              </ul>
            </div>

            {/* Service 3 */}
            <div className="p-12 hover:bg-primary/5 transition-all">
              <h4 className="text-6xl font-black text-primary/20 mb-6">03</h4>
              <h5 className="text-xl font-bold mb-4 uppercase tracking-tighter" dangerouslySetInnerHTML={{ __html: tService.raw('card3Title').replace(' ', '<br/>') }}></h5>
              <p className="text-sm opacity-60 mb-8 leading-relaxed">{tService('card3Desc')}</p>
              <ul className="space-y-2 text-xs font-bold uppercase tracking-wider">
               {(tService.raw('card3Items') as string[]).map((item, i) => (
                  <li key={i} className="flex items-center gap-2"><span className="size-1 bg-primary"></span> {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Final Call to Action */}
        <section className="max-w-7xl mx-auto px-6 py-40 border-t border-white/10 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-[clamp(3rem,10vw,10rem)] font-black uppercase tracking-tighter leading-none mb-12">
              {tCTA('titlePrefix')} <span className="text-primary italic">{tCTA('titleHighlight')}</span>
            </h2>
            <Link href="/contact" className="bg-primary text-background-dark text-xl font-black uppercase px-16 py-8 rounded-none hover:scale-105 hover:shadow-[0_0_50px_rgba(156,249,6,0.3)] transition-all inline-block">
              {tCTA('button')}
            </Link>
          </div>
          {/* Background Decoration */}
          <div className="absolute inset-0 flex items-center justify-center -z-10 opacity-5">
            <span className="text-[30rem] font-black select-none">GX</span>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
