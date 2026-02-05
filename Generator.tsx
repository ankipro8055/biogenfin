
import React, { useState } from 'react';
import { Platform, Tone, User, SiteConfig, Transaction, CurrencyCode } from '../types';
import { generateBios } from '../services/gemini';
import { EXCHANGE_RATES } from '../i18n';

interface GeneratorProps {
  user: User;
  config: SiteConfig;
  userTransactions: Transaction[];
  onViewInvoice: (tx: Transaction) => void;
  onUpdateCredits: (creditsUsed: number) => void;
  onUpgrade: () => void;
  t: any;
  currency: CurrencyCode;
}

const Generator: React.FC<GeneratorProps> = ({ user, config, userTransactions, onViewInvoice, onUpdateCredits, onUpgrade, t, currency }) => {
  const [activeTab, setActiveTab] = useState<'studio' | 'history'>('studio');
  const [platform, setPlatform] = useState<Platform>(Platform.INSTAGRAM);
  const [tone, setTone] = useState<Tone>(Tone.CREATIVE);
  const [description, setDescription] = useState('');
  const [includeEmojis, setIncludeEmojis] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [showToast, setShowToast] = useState(false);

  const remainingCredits = config.isFreeAccess ? Infinity : Math.max(0, config.maxFreeGenerations - user.creditsUsed);
  const isOutOfCredits = !user.isPremium && remainingCredits <= 0;

  const { rate, symbol } = EXCHANGE_RATES[currency];
  const convert = (usdPrice: number) => (usdPrice * rate).toFixed(currency === 'JPY' || currency === 'INR' ? 0 : 2);

  const handleGenerate = async () => {
    if (isOutOfCredits) return;
    if (!description.trim()) { setError('Neural context required.'); return; }
    setIsGenerating(true);
    setError('');
    try {
      const bios = await generateBios({ platform, tone, description, includeEmojis });
      setResults(bios);
      if (!user.isPremium && !config.isFreeAccess) onUpdateCredits(user.creditsUsed + 1);
    } catch (err: any) {
      setError(err.message || 'Transmission failed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePublish = (text: string) => {
    navigator.clipboard.writeText(text);
    let url = '';
    switch (platform) {
      case Platform.INSTAGRAM: url = 'https://www.instagram.com/accounts/edit/'; break;
      case Platform.TWITTER: url = 'https://twitter.com/settings/profile'; break;
      case Platform.LINKEDIN: url = 'https://www.linkedin.com/mynetwork/'; break;
      case Platform.TIKTOK: url = 'https://www.tiktok.com/'; break;
      case Platform.THREADS: url = 'https://www.threads.net/'; break;
      default: url = 'https://google.com';
    }
    setShowToast(true);
    setTimeout(() => { setShowToast(false); window.open(url, '_blank'); }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 relative">
      {showToast && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] glass px-8 py-4 rounded-full border border-purple-500/40 text-custom-text text-[10px] font-black uppercase tracking-widest shadow-2xl">
          {t.generator.copied}
        </div>
      )}

      {isOutOfCredits && activeTab === 'studio' && (
        <div className="fixed inset-0 z-[60] bg-custom-bg/95 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-500">
          <div className="glass max-w-2xl w-full p-12 rounded-[3.5rem] border border-purple-500/30 text-center shadow-2xl">
            <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter text-custom-text">{t.generator.limitReached}</h2>
            <p className="text-custom-muted text-lg mb-10 max-w-md mx-auto">{t.generator.limitSub}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10 text-left">
              <div className="glass p-8 rounded-3xl border-custom-glass bg-white/5">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-custom-muted mb-2">{t.generator.monthlyHub}</h4>
                <div className="text-3xl font-black text-custom-text mb-6">{symbol}{convert(config.plans.monthly.price)}<span className="text-sm opacity-50">{t.pricing.monthlyPrice}</span></div>
                <button onClick={onUpgrade} className="w-full py-4 rounded-xl premium-gradient text-white text-[10px] font-black uppercase tracking-widest">{t.generator.connect}</button>
              </div>
              <div className="glass p-8 rounded-3xl border-purple-500/20 bg-purple-500/5">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-purple-400 mb-2">{t.generator.annualPass}</h4>
                <div className="text-3xl font-black text-custom-text mb-6">{symbol}{convert(config.plans.yearly.price)}<span className="text-sm opacity-50">{t.pricing.yearlyPrice}</span></div>
                <button onClick={onUpgrade} className="w-full py-4 rounded-xl premium-gradient text-white text-[10px] font-black uppercase tracking-widest shadow-lg">{t.generator.goElite}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="text-left">
          <div className="flex items-center gap-4 mb-2">
            <h1 className="text-5xl font-black gradient-text uppercase tracking-tighter">{t.generator.title}</h1>
            <div className="flex glass p-1 rounded-xl bg-white/5">
              <button onClick={() => setActiveTab('studio')} className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'studio' ? 'bg-indigo-600 text-white shadow-lg' : 'text-custom-muted hover:text-white'}`}>{t.generator.studio}</button>
              <button onClick={() => setActiveTab('history')} className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'history' ? 'bg-indigo-600 text-white shadow-lg' : 'text-custom-muted hover:text-white'}`}>{t.generator.history}</button>
            </div>
          </div>
          <p className="text-custom-muted max-w-2xl font-medium">{t.generator.sub}</p>
        </div>

        {/* CREDIT DISPLAY FOR USER */}
        {!user.isPremium && !config.isFreeAccess && activeTab === 'studio' && (
          <div className="glass px-6 py-4 rounded-3xl border-custom-glass bg-custom-card/50 flex flex-col items-center">
             <span className="text-[10px] font-black uppercase tracking-widest text-custom-muted mb-1">Neural Bandwidth</span>
             <div className="flex items-center gap-4">
                <div className="w-32 h-2 bg-custom-surface rounded-full overflow-hidden">
                   <div 
                      className="h-full premium-gradient transition-all duration-1000" 
                      style={{ width: `${(remainingCredits / config.maxFreeGenerations) * 100}%` }} 
                   />
                </div>
                <span className="text-xs font-black text-custom-text">{remainingCredits} / {config.maxFreeGenerations}</span>
             </div>
          </div>
        )}
        {user.isPremium && (
          <div className="glass px-6 py-4 rounded-3xl border-purple-500/20 bg-purple-500/5 flex items-center gap-3">
             <span className="text-xl">💎</span>
             <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-purple-400">Premium Link Active</p>
                <p className="text-xs font-bold text-custom-text">Unlimited AI Generations</p>
             </div>
          </div>
        )}
      </div>

      {activeTab === 'studio' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-8">
            <div className="glass p-10 rounded-[3rem] border-custom-glass shadow-2xl space-y-8 bg-custom-card/50">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-custom-muted uppercase tracking-widest">{t.generator.platform}</label>
                <div className="grid grid-cols-3 gap-2">
                  {Object.values(Platform).map((p) => (
                    <button key={p} onClick={() => setPlatform(p)} className={`px-3 py-3 rounded-xl text-[8px] font-black uppercase tracking-widest transition-all border ${platform === p ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-lg' : 'bg-white/5 border-custom-glass text-custom-muted hover:bg-white/10'}`}>{p}</button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-custom-muted uppercase tracking-widest">{t.generator.tone}</label>
                <select value={tone} onChange={(e) => setTone(e.target.value as Tone)} className="w-full bg-white/5 border border-custom-glass rounded-2xl px-5 py-4 text-xs font-black text-white uppercase tracking-widest appearance-none">
                  {Object.values(Tone).map((tVal) => <option key={tVal} value={tVal} className="bg-[#020617]">{tVal}</option>)}
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-custom-muted uppercase tracking-widest">{t.generator.context}</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} placeholder="Inject traits..." className="w-full bg-white/5 border border-custom-glass rounded-2xl px-6 py-5 text-sm text-white font-medium" />
              </div>
              <button disabled={isGenerating || isOutOfCredits} onClick={handleGenerate} className={`w-full py-5 rounded-2xl font-black text-white text-xs uppercase tracking-[0.2em] shadow-2xl transition-all flex items-center justify-center gap-3 ${isGenerating || isOutOfCredits ? 'bg-slate-800 cursor-not-allowed opacity-50' : 'premium-gradient'}`}>
                {isGenerating ? t.generator.synthesizing : t.generator.btn}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {results.length > 0 ? (
              results.map((bio, index) => (
                <div key={index} className="glass p-10 rounded-[3rem] border-custom-glass shadow-xl bg-custom-card">
                  <div className="flex justify-between items-start mb-8">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">{t.generator.concept} #{index + 1}</span>
                    <button onClick={() => handlePublish(bio)} className="flex items-center gap-2 px-6 py-2.5 rounded-xl premium-gradient text-white text-[10px] font-black uppercase tracking-widest shadow-lg transition-all">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                      {t.generator.publish}
                    </button>
                  </div>
                  <p className="text-2xl font-bold leading-relaxed text-custom-text tracking-tight italic">"{bio}"</p>
                </div>
              ))
            ) : (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center glass rounded-[3rem] border-dashed border-2 border-custom-glass text-custom-muted p-12 text-center bg-white/5">
                <h3 className="text-2xl font-black text-custom-text mb-4 uppercase tracking-tighter">{t.generator.idle}</h3>
                <p className="text-sm max-w-sm font-medium">{t.generator.idleSub}</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
           <div className="glass rounded-[3rem] border-custom-glass bg-custom-card overflow-hidden">
             <table className="w-full text-left">
                <thead className="bg-white/5 border-b border-custom-glass">
                   <tr>
                      <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-custom-muted">{t.generator.invoice}</th>
                      <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-custom-muted">{t.generator.tier}</th>
                      <th className="px-10 py-8 text-right text-[10px] font-black uppercase tracking-widest text-custom-muted">{t.generator.actions}</th>
                   </tr>
                </thead>
                <tbody className="divide-y border-custom-glass">
                   {userTransactions.length === 0 ? (
                     <tr><td colSpan={3} className="px-10 py-32 text-center text-custom-muted italic font-medium">Archive empty.</td></tr>
                   ) : (
                     userTransactions.map(tx => (
                       <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                          <td className="px-10 py-8"><div className="text-sm font-black text-custom-text">{tx.invoiceNumber}</div><div className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">{tx.gateway}</div></td>
                          <td className="px-10 py-8 text-sm font-black text-custom-text">{tx.planName}</td>
                          <td className="px-10 py-8 text-right"><button onClick={() => onViewInvoice(tx)} className="px-6 py-2.5 rounded-xl glass border-custom-glass text-[10px] font-black uppercase tracking-widest hover:text-white transition-all">{t.generator.download}</button></td>
                       </tr>
                     ))
                   )}
                </tbody>
             </table>
           </div>
        </div>
      )}
    </div>
  );
};

export default Generator;