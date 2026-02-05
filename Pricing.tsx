
import React from 'react';
import { SiteConfig, User, CurrencyCode } from '../types';
import { EXCHANGE_RATES } from '../i18n';

interface PricingProps {
  config: SiteConfig;
  user: User | null;
  activeCurrency: CurrencyCode;
  onSelectPlan: (name: string, price: number) => void;
  onNavigate: (page: string) => void;
  t: any;
}

const Pricing: React.FC<PricingProps> = ({ config, user, activeCurrency, onSelectPlan, onNavigate, t }) => {
  const { rate, symbol } = EXCHANGE_RATES[activeCurrency];

  const convert = (usdPrice: number) => {
    return (usdPrice * rate).toFixed(activeCurrency === 'JPY' || activeCurrency === 'INR' ? 0 : 2);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center mb-20 animate-in fade-in slide-in-from-top-12 duration-1000">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
          <span className="text-[10px] font-black uppercase tracking-widest text-purple-500">{t.pricing.badge}</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter text-custom-text uppercase">{t.pricing.title1} <span className="gradient-text">{t.pricing.title2}</span></h1>
        <p className="text-custom-muted text-lg max-w-2xl mx-auto font-medium">
          {t.pricing.sub} <span className="text-purple-500 font-bold">{activeCurrency}</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {/* Free Plan */}
        <div className="glass p-12 rounded-[3rem] border-custom-glass flex flex-col justify-between hover:border-purple-500/30 transition-all duration-500 bg-custom-card">
          <div>
            <h3 className="text-xl font-bold mb-2 text-custom-text uppercase tracking-tight">{config.plans.free.name}</h3>
            <div className="text-4xl font-black mb-6 text-custom-text">{symbol}0<span className="text-sm font-medium text-custom-muted">{t.pricing.monthlyPrice}</span></div>
            <p className="text-custom-muted text-sm mb-8">{config.plans.free.description}</p>
            <ul className="space-y-4 mb-10">
              {config.plans.free.benefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-custom-text">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <button 
            disabled 
            className="w-full py-4 rounded-2xl bg-custom-surface text-custom-muted font-black uppercase tracking-widest text-xs cursor-not-allowed border border-custom-glass"
          >
            {user?.isPremium ? t.pricing.availableTier : t.pricing.currentPlan}
          </button>
        </div>

        {/* Pro Monthly */}
        <div className="glass p-12 rounded-[3rem] border-custom-glass flex flex-col justify-between hover:border-purple-500/30 transition-all duration-500 bg-custom-card">
          <div>
            <h3 className="text-xl font-bold mb-2 text-custom-text uppercase tracking-tight">{config.plans.monthly.name}</h3>
            <div className="text-4xl font-black mb-6 text-custom-text">{symbol}{convert(config.plans.monthly.price)}<span className="text-sm font-medium text-custom-muted">{t.pricing.monthlyPrice}</span></div>
            <p className="text-custom-muted text-sm mb-8">{config.plans.monthly.description}</p>
            <ul className="space-y-4 mb-10">
              {config.plans.monthly.benefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-custom-text">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <button 
            onClick={() => user ? onSelectPlan(config.plans.monthly.name, config.plans.monthly.price) : onNavigate('login')}
            className="w-full py-4 rounded-2xl bg-custom-surface hover:bg-custom-surface/50 border border-custom-glass text-custom-text font-black uppercase tracking-widest text-xs transition-all hover:scale-105 active:scale-95 shadow-lg"
          >
            {t.pricing.goMonthly}
          </button>
        </div>

        {/* Pro Yearly */}
        <div className="glass p-12 rounded-[3rem] border-purple-500/40 bg-purple-500/5 flex flex-col justify-between hover:border-purple-500/60 transition-all duration-500 relative overflow-hidden">
          <div className="absolute top-8 right-8 px-3 py-1 rounded-full bg-purple-500 text-[9px] font-black uppercase tracking-widest text-white shadow-lg">{t.pricing.save} 40%</div>
          <div>
            <h3 className="text-xl font-bold mb-2 text-custom-text uppercase tracking-tight">{config.plans.yearly.name}</h3>
            <div className="text-4xl font-black mb-6 text-custom-text">{symbol}{convert(config.plans.yearly.price)}<span className="text-sm font-medium text-custom-muted">{t.pricing.yearlyPrice}</span></div>
            <p className="text-custom-muted text-sm mb-8">{config.plans.yearly.description}</p>
            <ul className="space-y-4 mb-10">
              {config.plans.yearly.benefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-custom-text">
                  <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" /></svg>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <button 
            onClick={() => user ? onSelectPlan(config.plans.yearly.name, config.plans.yearly.price) : onNavigate('login')}
            className="w-full py-5 rounded-2xl premium-gradient text-white font-black uppercase tracking-widest text-xs shadow-2xl hover:scale-105 active:scale-95 transition-all"
          >
            {t.pricing.securePass}
          </button>
        </div>
      </div>

      <div className="glass p-16 rounded-[4rem] border-custom-glass overflow-hidden relative bg-custom-card">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5" />
        <div className="relative z-10 text-center">
          <h2 className="text-3xl font-black mb-12 uppercase tracking-tighter text-custom-text">{t.pricing.compareTitle}</h2>
          <p className="text-custom-muted mb-10 max-w-xl mx-auto font-medium">{t.pricing.compareSub}</p>
          <button 
            onClick={() => onNavigate('about')}
            className="px-10 py-4 rounded-xl glass border-custom-glass hover:bg-custom-surface/50 text-custom-text text-sm font-bold uppercase tracking-widest transition-all"
          >
            {t.nav.about}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
