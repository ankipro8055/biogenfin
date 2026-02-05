
import React from 'react';
import { SiteConfig } from '../types';

interface CommunityProps {
  config: SiteConfig;
  t: any;
}

const Community: React.FC<CommunityProps> = ({ config, t }) => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-black mb-6 text-custom-text uppercase tracking-tighter">{t.community.title} <span className="gradient-text">{t.community.subtitle}</span></h1>
        <p className="text-custom-muted text-lg max-w-2xl mx-auto font-medium">{t.community.sub}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {config.community.members.map((member, i) => (
          <div key={i} className="glass p-8 rounded-[2rem] border-custom-glass bg-custom-card">
            <img src={member.img} alt={member.name} className="w-16 h-16 rounded-full mb-6 border-2 border-purple-500/20" />
            <h3 className="text-xl font-bold mb-1 text-custom-text">{member.name}</h3>
            <p className="text-xs font-bold text-purple-500 uppercase tracking-widest mb-4">{member.role}</p>
            <p className="text-custom-muted leading-relaxed italic font-medium">"{member.bio}"</p>
          </div>
        ))}
      </div>
      <div className="glass rounded-[3rem] p-12 md:p-20 border-custom-glass text-center relative overflow-hidden bg-custom-card">
        <h2 className="text-3xl md:text-5xl font-black mb-6 text-custom-text uppercase tracking-tighter">{t.community.joinDiscord}</h2>
        <p className="text-custom-muted mb-10 max-w-xl mx-auto text-lg font-medium">{t.community.discordSub}</p>
        <a href={config.community.discordLink} target="_blank" rel="noopener noreferrer" className="inline-block px-12 py-5 rounded-2xl premium-gradient text-white font-black text-lg uppercase tracking-widest shadow-xl">{t.community.enter}</a>
      </div>
    </div>
  );
};

export default Community;
