
import React from 'react';
import { SiteConfig } from '../types';

interface GuidelinesProps {
  config: SiteConfig;
  t: any;
}

const Guidelines: React.FC<GuidelinesProps> = ({ config, t }) => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="mb-16">
        <h1 className="text-5xl font-black mb-6 text-custom-text uppercase tracking-tighter">{t.guidelines.title} <span className="gradient-text">{t.guidelines.subtitle}</span></h1>
        <p className="text-custom-muted text-lg font-medium">{t.guidelines.sub}</p>
      </div>
      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-custom-text">
            <span className="w-8 h-8 rounded-lg premium-gradient flex items-center justify-center text-sm text-white font-black">1</span>
            {t.guidelines.platformLimits}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {config.guidelines.platforms.map((p, i) => (
              <div key={i} className="glass p-6 rounded-2xl border-custom-glass bg-custom-card">
                <p className="text-xs font-black text-custom-muted uppercase mb-2">{p.name}</p>
                <p className="text-custom-text font-black text-xl">{p.limit}</p>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-custom-text">
            <span className="w-8 h-8 rounded-lg premium-gradient flex items-center justify-center text-sm text-white font-black">2</span>
            {t.guidelines.standards}
          </h2>
          <div className="glass p-8 rounded-[2rem] border-custom-glass space-y-6 bg-custom-card">
            {config.guidelines.standards.map((s, i) => (
              <div key={i} className="flex gap-4">
                <div className={`${s.isPositive ? 'text-green-500' : 'text-red-500'} text-xl font-black`}>{s.isPositive ? '✓' : '✕'}</div>
                <div>
                  <h4 className="font-bold text-custom-text mb-1 uppercase tracking-tight">{s.title}</h4>
                  <p className="text-custom-muted text-sm font-medium">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Guidelines;
