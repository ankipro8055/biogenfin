
import React from 'react';
import { SiteConfig } from '../types';

interface AboutProps {
  config: SiteConfig;
  onContactClick: () => void;
  t: any;
}

const About: React.FC<AboutProps> = ({ config, onContactClick, t }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-purple-500">{t.about.badge}</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter text-custom-text uppercase">{t.about.title1}<br /><span className="gradient-text">{t.about.title2}</span></h1>
          <p className="text-custom-muted text-xl mb-10 leading-relaxed font-medium">{t.about.sub}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-10 py-5 rounded-2xl premium-gradient text-white font-black uppercase tracking-widest shadow-2xl">{t.about.vision}</button>
            <button onClick={onContactClick} className="px-10 py-5 rounded-2xl glass border-custom-glass text-custom-text font-bold bg-custom-card">{t.about.contact}</button>
          </div>
        </div>
        <div className="glass rounded-[4rem] p-4 border-custom-glass shadow-[0_0_100px_-20px_rgba(139,92,246,0.2)] relative group">
          <div className="bg-custom-bg rounded-[3.5rem] overflow-hidden aspect-square flex flex-col items-center justify-center border-custom-glass">
             <div className="relative z-10 text-center p-12">
               <div className="w-24 h-24 premium-gradient rounded-[2rem] flex items-center justify-center mx-auto mb-10 group-hover:scale-110 transition-transform duration-500">
                 <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
               </div>
               <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter text-custom-text">{t.about.team}</h3>
               <p className="text-custom-muted text-xs font-black uppercase tracking-widest font-bold">{t.about.teamSub}</p>
             </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: "💡", title: t.about.innovation, desc: t.about.innovationSub },
          { icon: "🔒", title: t.about.privacy, desc: t.about.privacySub },
          { icon: "🌍", title: t.about.global, desc: t.about.globalSub }
        ].map((feat, i) => (
          <div key={i} className="group glass p-12 rounded-[3rem] border-custom-glass bg-custom-card">
            <div className="text-4xl mb-8 inline-block">{feat.icon}</div>
            <h3 className="text-2xl font-black mb-4 tracking-tight text-custom-text">{feat.title}</h3>
            <p className="text-custom-muted text-sm leading-relaxed font-medium">{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
