
import React, { useState } from 'react';
import { CATEGORIES } from '../constants';
import { BioPreset, Platform } from '../types';

interface PresetsProps {
  onReview: (preset: BioPreset) => void;
  globalPresets: BioPreset[];
  t: any;
}

const ITEMS_PER_PAGE = 9;

const Presets: React.FC<PresetsProps> = ({ onReview, globalPresets, t }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [publishingId, setPublishingId] = useState<string | null>(null);

  const filteredPresets = activeCategory === 'All' 
    ? globalPresets 
    : globalPresets.filter(p => p.category === activeCategory);

  const displayedPresets = filteredPresets.slice(0, visibleCount);
  const handleLoadMore = () => setVisibleCount(prev => prev + ITEMS_PER_PAGE);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    triggerToast(t.generator.copied);
  };

  const handlePublish = (text: string, platform: Platform) => {
    navigator.clipboard.writeText(text);
    let url = '';
    switch (platform) {
      case Platform.INSTAGRAM: url = 'https://www.instagram.com/accounts/edit/'; break;
      case Platform.TWITTER: url = 'https://twitter.com/settings/profile'; break;
      case Platform.LINKEDIN: url = 'https://www.linkedin.com/mynetwork/'; break;
      case Platform.TIKTOK: url = 'https://www.tiktok.com/'; break;
      case Platform.THREADS: url = 'https://www.threads.net/'; break;
      case Platform.FACEBOOK: url = 'https://www.facebook.com/profile.php'; break;
      default: url = 'https://google.com';
    }
    triggerToast(t.generator.copied);
    setTimeout(() => window.open(url, '_blank'), 1000);
    setPublishingId(null);
  };

  const handleLike = (id: string) => {
    const newLiked = new Set(likedIds);
    if (newLiked.has(id)) {
      newLiked.delete(id);
    } else {
      newLiked.add(id);
      triggerToast(t.presets.saved);
    }
    setLikedIds(newLiked);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 relative">
      <div className={`fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 pointer-events-none ${showToast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <div className="glass px-6 py-3 rounded-full border border-purple-500/30 text-custom-text text-xs font-black uppercase tracking-widest shadow-2xl flex items-center gap-2">
          {toastMsg}
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-extrabold mb-3 text-custom-text uppercase tracking-tighter">{t.presets.title} <span className="gradient-text">{t.presets.subtitle}</span></h2>
          <p className="text-custom-muted font-medium">{t.presets.sub.replace('{count}', globalPresets.length.toString())}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => handleCategoryChange(cat)} className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${activeCategory === cat ? 'premium-gradient text-white' : 'bg-custom-surface text-custom-muted hover:text-custom-text'}`}>{cat === 'All' ? t.presets.all : cat}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayedPresets.map((preset) => (
          <div key={preset.id} className="glass p-8 rounded-[3rem] border-custom-glass flex flex-col justify-between hover:border-purple-500/30 transition-all duration-300 bg-custom-card relative">
            {publishingId === preset.id && (
              <div className="absolute inset-0 z-10 glass rounded-[3rem] bg-custom-card/95 backdrop-blur-lg flex flex-col p-8">
                <div className="flex justify-between items-center mb-8"><h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-custom-text">{t.presets.targetLaunch}</h4><button onClick={() => setPublishingId(null)}>✕</button></div>
                <div className="grid grid-cols-2 gap-3">
                  {[Platform.INSTAGRAM, Platform.TWITTER, Platform.LINKEDIN, Platform.TIKTOK, Platform.FACEBOOK].map(p => (
                    <button key={p} onClick={() => handlePublish(preset.content, p)} className="px-3 py-2.5 rounded-xl glass border-custom-glass text-[9px] font-black uppercase tracking-widest hover:bg-white/10 flex flex-col items-center gap-2"><span className="opacity-60">{t.presets.pushTo}</span>{p.split(' ')[0]}</button>
                  ))}
                </div>
              </div>
            )}
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 text-purple-500 border border-purple-500/20">{preset.category}</span>
                <div className="flex gap-2">
                  <button onClick={() => handleCopy(preset.content)} className="p-2.5 rounded-xl glass text-custom-muted hover:text-custom-text transition-all"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg></button>
                  <button onClick={() => setPublishingId(preset.id)} className="p-2.5 rounded-xl premium-gradient text-white"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg></button>
                </div>
              </div>
              <div className="text-custom-text font-medium mb-8 text-lg leading-relaxed italic">"{preset.content}"</div>
            </div>
            <div className="pt-6 border-t border-custom-glass flex items-center justify-between">
              <button onClick={() => handleLike(preset.id)} className={`flex items-center gap-1.5 text-[10px] font-black uppercase transition-all ${likedIds.has(preset.id) ? 'text-red-500' : 'text-custom-muted hover:text-red-400'}`}>
                <svg className={`w-4 h-4 ${likedIds.has(preset.id) ? 'fill-current' : 'fill-none stroke-current'}`} viewBox="0 0 24 24" strokeWidth="2.5"><path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                {likedIds.has(preset.id) ? preset.likes + 1 : preset.likes}
              </button>
              <button onClick={() => onReview(preset)} className="px-4 py-1.5 rounded-xl bg-custom-surface text-[10px] font-black uppercase tracking-widest text-custom-muted hover:text-custom-text border border-custom-glass">{t.presets.analytics}</button>
            </div>
          </div>
        ))}
      </div>
      {visibleCount < filteredPresets.length && (
        <div className="mt-16 text-center"><button onClick={handleLoadMore} className="px-12 py-5 rounded-2xl glass border border-custom-glass text-custom-text font-black text-xs uppercase tracking-widest transition-all">{t.presets.more}</button></div>
      )}
    </div>
  );
};

export default Presets;
