
import React, { useState, useEffect } from 'react';
import { User, SiteConfig, LanguageCode, CurrencyCode } from '../types';
import { EXCHANGE_RATES } from '../i18n';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  config: SiteConfig;
  language: LanguageCode;
  currency: CurrencyCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onCurrencyChange: (curr: CurrencyCode) => void;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
  t: any;
}

const LANGUAGES: { code: LanguageCode; label: string; flag: string }[] = [
  { code: 'EN', label: 'English', flag: '🇺🇸' },
  { code: 'ES', label: 'Español', flag: '🇪🇸' },
  { code: 'FR', label: 'Français', flag: '🇫🇷' },
  { code: 'DE', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'HI', label: 'हिन्दी', flag: '🇮🇳' },
  { code: 'JP', label: '日本語', flag: '🇯🇵' },
];

const CURRENCIES: { code: CurrencyCode; symbol: string }[] = Object.entries(EXCHANGE_RATES).map(([code, data]) => ({
  code: code as CurrencyCode,
  symbol: data.symbol
}));

const Layout: React.FC<LayoutProps> = ({ 
  children, user, config, language, currency, onLanguageChange, onCurrencyChange, onLogout, onNavigate, currentPage, t 
}) => {
  const isHome = currentPage === 'home';
  const [isLightMode, setIsLightMode] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showCurrMenu, setShowCurrMenu] = useState(false);
  const [showResourcesMenu, setShowResourcesMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    if (isLightMode) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [isLightMode]);

  const showProPlan = !user?.isPremium && !config.isFreeAccess;

  const NavButton = ({ target, label, active }: { target: string, label: string, active: boolean }) => (
    <button 
      onClick={() => { onNavigate(target); setShowMobileMenu(false); }} 
      className={`hover:text-custom-text transition-all flex flex-col items-center gap-1 group whitespace-nowrap font-black uppercase tracking-widest text-[10px] ${active ? 'text-custom-text' : 'text-custom-muted'}`}
    >
      {label}
      <div className={`h-1 w-1 rounded-full bg-purple-500 transition-all ${active ? 'opacity-100 scale-125 shadow-[0_0_8px_#a855f7]' : 'opacity-0 scale-50'}`} />
    </button>
  );

  const BottomNavIcon = ({ target, label, active, icon }: { target: string, label: string, active: boolean, icon: React.ReactNode }) => (
    <button 
      onClick={() => onNavigate(target)}
      className={`flex flex-col items-center justify-center gap-1 flex-1 py-2 transition-all ${active ? 'text-purple-500' : 'text-custom-muted'}`}
    >
      <div className={`transition-transform duration-300 ${active ? 'scale-110 -translate-y-1' : ''}`}>
        {icon}
      </div>
      <span className="text-[9px] font-black uppercase tracking-tighter">{label.split(' ')[0]}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col selection:bg-purple-500/30">
      {/* HEADER */}
      <header className="sticky top-0 z-50 glass border-b border-custom-glass px-4 md:px-6 py-3 md:py-4 flex items-center justify-between transition-colors duration-300" style={{ backgroundColor: 'var(--header-bg)' }}>
        <div className="flex items-center gap-2 md:gap-4">
          <div 
            className="flex items-center gap-2 md:gap-3 cursor-pointer group select-none"
            onClick={() => onNavigate('home')}
          >
            <div className="relative">
              <div className="w-9 h-9 md:w-10 md:h-10 premium-gradient rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-500">
                <svg className="w-5 h-5 md:w-6 md:h-6 text-white drop-shadow-md" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" />
                </svg>
              </div>
              <div className="absolute -inset-1 premium-gradient opacity-20 blur-md rounded-xl group-hover:opacity-40 transition-opacity" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-lg md:text-xl font-extrabold tracking-tighter text-custom-text uppercase">
                {config.siteName.slice(0, 3)}<span className="gradient-text">{config.siteName.slice(3)}</span>
              </span>
              <span className="text-[8px] md:text-[9px] font-black tracking-[0.2em] text-custom-muted uppercase">{config.siteTagline}</span>
            </div>
          </div>
        </div>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden lg:flex items-center gap-8">
          <NavButton target="home" label={t.nav.home} active={currentPage === 'home'} />
          <NavButton target="generator" label={t.nav.generator} active={currentPage === 'generator'} />
          <NavButton target="presets" label={t.nav.presets} active={currentPage === 'presets'} />
          <NavButton target="pricing" label={t.nav.upgrade} active={currentPage === 'pricing'} />
          
          <div className="relative" onMouseEnter={() => setShowResourcesMenu(true)} onMouseLeave={() => setShowResourcesMenu(false)}>
            <button 
              className={`hover:text-custom-text transition-all flex flex-col items-center gap-1 group whitespace-nowrap font-black uppercase tracking-widest text-[10px] ${['community', 'guidelines', 'about', 'contact'].includes(currentPage) ? 'text-custom-text' : 'text-custom-muted'}`}
            >
              Resources
              <div className={`h-1 w-1 rounded-full bg-purple-500 transition-all ${['community', 'guidelines', 'about', 'contact'].includes(currentPage) ? 'opacity-100 scale-125' : 'opacity-0 scale-50'}`} />
            </button>
            
            {showResourcesMenu && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-48 animate-in fade-in slide-in-from-top-2">
                <div className="glass rounded-2xl border-custom-glass bg-custom-card p-2 shadow-2xl overflow-hidden">
                  <button onClick={() => { onNavigate('community'); setShowResourcesMenu(false); }} className="w-full text-left px-4 py-3 rounded-xl hover:bg-purple-500/10 hover:text-purple-400 text-[10px] font-black uppercase tracking-widest transition-all">{t.nav.community}</button>
                  <button onClick={() => { onNavigate('guidelines'); setShowResourcesMenu(false); }} className="w-full text-left px-4 py-3 rounded-xl hover:bg-purple-500/10 hover:text-purple-400 text-[10px] font-black uppercase tracking-widest transition-all">{t.nav.guidelines}</button>
                  <button onClick={() => { onNavigate('about'); setShowResourcesMenu(false); }} className="w-full text-left px-4 py-3 rounded-xl hover:bg-purple-500/10 hover:text-purple-400 text-[10px] font-black uppercase tracking-widest transition-all">{t.nav.about}</button>
                  <button onClick={() => { onNavigate('contact'); setShowResourcesMenu(false); }} className="w-full text-left px-4 py-3 rounded-xl hover:bg-purple-500/10 hover:text-purple-400 text-[10px) font-black uppercase tracking-widest transition-all">{t.nav.contact}</button>
                </div>
              </div>
            )}
          </div>

          {user?.role === 'admin' && (
            <button onClick={() => onNavigate('admin')} className={`hover:text-purple-400 transition-all flex flex-col items-center gap-1 group font-black uppercase tracking-widest text-[10px] ${currentPage === 'admin' ? 'text-purple-400' : 'text-purple-400/60'}`}>
              {t.nav.admin}
              <div className={`h-1 w-1 rounded-full bg-purple-500 transition-all ${currentPage === 'admin' ? 'opacity-100 scale-125' : 'opacity-0'}`} />
            </button>
          )}
        </nav>

        {/* RIGHT ACTIONS - ALWAYS ACCESSIBLE */}
        <div className="flex items-center gap-2 md:gap-3">
          <div className="relative">
            <button 
              onClick={() => { setShowLangMenu(!showLangMenu); setShowCurrMenu(false); }}
              className="p-2 rounded-xl glass text-[10px] font-black uppercase tracking-widest text-custom-muted hover:text-custom-text flex items-center gap-2 transition-all"
            >
              <span className="text-base leading-none">{LANGUAGES.find(l => l.code === language)?.flag}</span>
              <span className="hidden xl:inline">{language}</span>
            </button>
            {showLangMenu && (
              <div className="absolute top-full right-0 mt-2 w-40 glass rounded-2xl border-custom-glass bg-custom-card p-2 shadow-2xl animate-in fade-in slide-in-from-top-2">
                {LANGUAGES.map(l => (
                  <button 
                    key={l.code}
                    onClick={() => { onLanguageChange(l.code); setShowLangMenu(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${language === l.code ? 'bg-purple-500/10 text-purple-500' : 'text-custom-muted hover:bg-white/5 hover:text-custom-text'}`}
                  >
                    <span className="text-sm leading-none">{l.flag}</span>
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button 
              onClick={() => { setShowCurrMenu(!showCurrMenu); setShowLangMenu(false); }}
              className="p-2 rounded-xl glass text-[10px] font-black uppercase tracking-widest text-custom-muted hover:text-custom-text flex items-center gap-2 transition-all"
            >
              <span className="text-purple-500 font-black">{CURRENCIES.find(c => c.code === currency)?.symbol}</span>
              <span className="hidden xl:inline">{currency}</span>
            </button>
            {showCurrMenu && (
              <div className="absolute top-full right-0 mt-2 w-32 glass rounded-2xl border-custom-glass bg-custom-card p-2 shadow-2xl animate-in fade-in slide-in-from-top-2">
                {CURRENCIES.map(c => (
                  <button 
                    key={c.code}
                    onClick={() => { onCurrencyChange(c.code); setShowCurrMenu(false); }}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${currency === c.code ? 'bg-purple-500/10 text-purple-500' : 'text-custom-muted hover:bg-white/5 hover:text-custom-text'}`}
                  >
                    <span>{c.code}</span>
                    <span className="opacity-50">{c.symbol}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button 
            onClick={() => setIsLightMode(!isLightMode)}
            className="p-2 rounded-xl glass text-custom-muted hover:text-custom-text transition-all"
          >
            {isLightMode ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            )}
          </button>

          {/* MOBILE BURGER FOR SECONDARY ACTIONS */}
          <button 
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="lg:hidden p-2 rounded-xl premium-gradient text-white shadow-lg transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {showMobileMenu ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>

          {/* DESKTOP LOGOUT */}
          {user && (
            <button 
              onClick={onLogout}
              className="hidden lg:block px-4 py-2 rounded-lg glass border-custom-glass hover:bg-red-500/10 hover:text-red-400 text-[10px] font-black uppercase tracking-widest text-custom-muted transition-all active:scale-95"
            >
              {t.nav.logout}
            </button>
          )}
          {!user && (
            <button 
              onClick={() => onNavigate('login')}
              className="hidden lg:block px-5 py-2 rounded-xl premium-gradient text-white text-[10px] font-black uppercase tracking-widest shadow-lg hover:brightness-110 active:scale-95 transition-all"
            >
              {t.nav.login}
            </button>
          )}
        </div>
      </header>

      {/* MOBILE MENU DRAWER */}
      {showMobileMenu && (
        <div className="fixed inset-0 z-[45] lg:hidden bg-custom-bg/95 backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="pt-24 px-6 pb-20 space-y-8">
            <div className="space-y-4">
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-custom-muted pl-1">Resources Matrix</p>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => { onNavigate('community'); setShowMobileMenu(false); }} className="p-4 rounded-2xl glass border-custom-glass text-left">
                  <span className="text-xl mb-2 block">🤝</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-custom-text">{t.nav.community}</span>
                </button>
                <button onClick={() => { onNavigate('guidelines'); setShowMobileMenu(false); }} className="p-4 rounded-2xl glass border-custom-glass text-left">
                  <span className="text-xl mb-2 block">📚</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-custom-text">{t.nav.guidelines}</span>
                </button>
                <button onClick={() => { onNavigate('about'); setShowMobileMenu(false); }} className="p-4 rounded-2xl glass border-custom-glass text-left">
                  <span className="text-xl mb-2 block">✨</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-custom-text">{t.nav.about}</span>
                </button>
                <button onClick={() => { onNavigate('contact'); setShowMobileMenu(false); }} className="p-4 rounded-2xl glass border-custom-glass text-left">
                  <span className="text-xl mb-2 block">✉️</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-custom-text">{t.nav.contact}</span>
                </button>
              </div>
            </div>

            {user?.role === 'admin' && (
              <button 
                onClick={() => { onNavigate('admin'); setShowMobileMenu(false); }}
                className="w-full p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-left flex items-center justify-between"
              >
                <span className="text-[10px] font-black uppercase tracking-widest text-purple-400">{t.nav.admin} Control</span>
                <span className="text-xl">🛠️</span>
              </button>
            )}

            <div className="pt-8 border-t border-custom-glass">
              {user ? (
                <button 
                  onClick={onLogout}
                  className="w-full py-4 rounded-2xl bg-red-500 text-white font-black uppercase tracking-widest text-xs shadow-xl active:scale-95 transition-all"
                >
                  {t.nav.logout}
                </button>
              ) : (
                <button 
                  onClick={() => { onNavigate('login'); setShowMobileMenu(false); }}
                  className="w-full py-4 rounded-2xl premium-gradient text-white font-black uppercase tracking-widest text-xs shadow-xl active:scale-95 transition-all"
                >
                  {t.nav.login}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden glass border-t border-custom-glass bg-custom-bg/80 backdrop-blur-xl flex items-center justify-around px-2 pb-safe">
        <BottomNavIcon 
          target="home" 
          label={t.nav.home} 
          active={currentPage === 'home'} 
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>} 
        />
        <BottomNavIcon 
          target="generator" 
          label={t.nav.generator} 
          active={currentPage === 'generator'} 
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>} 
        />
        <BottomNavIcon 
          target="presets" 
          label={t.nav.presets} 
          active={currentPage === 'presets'} 
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>} 
        />
        <BottomNavIcon 
          target="pricing" 
          label={t.nav.upgrade} 
          active={currentPage === 'pricing'} 
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>} 
        />
      </nav>

      <main className="flex-grow pb-20 lg:pb-0">{children}</main>

      {/* FOOTER */}
      <footer className="glass border-t border-custom-glass py-16 px-6 relative overflow-hidden mt-auto mb-16 lg:mb-0">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/5 rounded-full blur-[100px] -z-10" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-16">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center gap-3 mb-8 cursor-pointer group select-none" onClick={() => onNavigate('home')}>
               <div className="relative">
                 <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center shadow-lg overflow-hidden">
                   <svg className="w-6 h-6 text-white drop-shadow-md" fill="currentColor" viewBox="0 0 24 24">
                     <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z" />
                   </svg>
                 </div>
               </div>
               <div className="flex flex-col leading-tight">
                 <span className="text-xl font-extrabold tracking-tighter text-custom-text uppercase">
                   {config.siteName.slice(0, 3)}<span className="gradient-text">{config.siteName.slice(3)}</span>
                 </span>
                 <span className="text-[9px] font-bold tracking-[0.2em] text-custom-muted uppercase">{config.siteTagline}</span>
               </div>
             </div>
            <p className="text-custom-muted text-sm leading-relaxed max-w-xs">{config.footerDescription}</p>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-[0.2em] text-custom-muted mb-6">{t.nav.home}</h4>
            <ul className="space-y-4 text-[13px] font-medium text-custom-muted">
              <li><button onClick={() => onNavigate('generator')} className="hover:text-custom-text transition-colors">{t.nav.generator}</button></li>
              <li><button onClick={() => onNavigate('presets')} className="hover:text-custom-text transition-colors">{t.nav.presets}</button></li>
              {showProPlan && <li><button onClick={() => onNavigate('pricing')} className="hover:text-custom-text transition-colors">{t.nav.upgrade}</button></li>}
            </ul>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-[0.2em] text-custom-muted mb-6">Resources</h4>
            <ul className="space-y-4 text-[13px] font-medium text-custom-muted">
              <li><button onClick={() => onNavigate('community')} className="hover:text-custom-text transition-colors">{t.nav.community}</button></li>
              <li><button onClick={() => onNavigate('guidelines')} className="hover:text-custom-text transition-colors">{t.nav.guidelines}</button></li>
              <li><button onClick={() => onNavigate('about')} className="hover:text-custom-text transition-colors">{t.nav.about}</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-xs uppercase tracking-[0.2em] text-custom-muted mb-6">Support</h4>
            <ul className="space-y-4 text-[13px] font-medium text-custom-muted">
              <li><button onClick={() => onNavigate('contact')} className="hover:text-custom-text transition-colors">{t.nav.contact}</button></li>
              <li><button onClick={() => onNavigate('terms')} className="hover:text-custom-text transition-colors">{t.nav.terms}</button></li>
              <li><button onClick={() => onNavigate('privacy')} className="hover:text-custom-text transition-colors">{t.nav.privacy}</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-custom-glass flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-custom-muted">
          <div className="text-center md:text-left">© {new Date().getFullYear()} {config.siteName.toUpperCase()}. GLOBAL OPERATIONS.</div>
          <div className="flex gap-6 text-custom-muted">
             <span className="font-black uppercase tracking-widest text-center">{config.rightsReservedText}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
