
import React from 'react';

const Enterprise: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
            <span className="text-[10px] font-black uppercase tracking-widest text-purple-500">Scale Without Friction</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter text-custom-text">IDENTITY<br />FOR <span className="gradient-text">TEAMS.</span></h1>
          <p className="text-custom-muted text-xl mb-10 leading-relaxed font-medium">Standardize digital presence across your entire workforce. Centralized control, custom model fine-tuning, and direct API access.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="px-10 py-5 rounded-2xl premium-gradient text-white font-black uppercase tracking-widest hover:scale-105 transition-all shadow-2xl">Book Brand Audit</button>
            <button className="px-10 py-5 rounded-2xl glass border-custom-glass text-custom-text font-bold hover:bg-custom-surface/50 transition-all bg-custom-card">Enterprise Portal</button>
          </div>
        </div>
        <div className="glass rounded-[4rem] p-4 border-custom-glass shadow-[0_0_100px_-20px_rgba(139,92,246,0.2)] relative group">
          <div className="bg-custom-bg rounded-[3.5rem] overflow-hidden aspect-square flex flex-col items-center justify-center border-custom-glass">
             <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5" />
             <div className="relative z-10 text-center p-12">
               <div className="w-24 h-24 premium-gradient rounded-[2rem] flex items-center justify-center mx-auto mb-10 shadow-[0_20px_40px_rgba(168,85,247,0.4)] group-hover:scale-110 transition-transform duration-500">
                 <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                 </svg>
               </div>
               <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter text-custom-text">Corporate Node v4</h3>
               <p className="text-custom-muted text-xs font-black uppercase tracking-widest font-bold">SAML 2.0 • Data Sovereignty • Priority Inference</p>
               <div className="mt-10 pt-10 border-t border-custom-glass flex gap-4 justify-center">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <div className="w-2 h-2 rounded-full bg-custom-surface" />
                  <div className="w-2 h-2 rounded-full bg-custom-surface" />
               </div>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: "🛡️", title: "Role-Based Access", desc: "Granular permissions for marketing leads, HR managers, and team members." },
          { icon: "🎨", title: "Brand Voice Vault", desc: "Inject your specific brand guidelines directly into the AI generation logic." },
          { icon: "📊", title: "Impact Analytics", desc: "Monitor employee bio optimization and engagement metrics from one dashboard." }
        ].map((feat, i) => (
          <div key={i} className="group glass p-12 rounded-[3rem] border-custom-glass hover:border-purple-500/30 transition-all duration-500 bg-custom-card">
            <div className="text-4xl mb-8 group-hover:scale-125 transition-transform duration-500 inline-block">{feat.icon}</div>
            <h3 className="text-2xl font-black mb-4 tracking-tight text-custom-text">{feat.title}</h3>
            <p className="text-custom-muted text-sm leading-relaxed font-medium">{feat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Enterprise;
