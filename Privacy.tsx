
import React from 'react';
import { SiteConfig } from '../types';

interface PrivacyProps {
  config: SiteConfig;
}

const Privacy: React.FC<PrivacyProps> = ({ config }) => {
  return (
    <div className="max-w-3xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-black mb-10 text-custom-text uppercase tracking-tighter">Privacy <span className="gradient-text">Policy</span></h1>
      <div className="space-y-8 text-custom-muted leading-relaxed font-medium whitespace-pre-wrap">
        <p className="text-xs font-bold text-custom-muted uppercase tracking-widest opacity-60">Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
        
        <div className="prose prose-invert max-w-none">
          {config.privacyPolicy.split('\n\n').map((section, idx) => {
            const lines = section.split('\n');
            const title = lines[0];
            const content = lines.slice(1).join('\n');
            
            return (
              <section key={idx} className="mb-8">
                <h2 className="text-xl font-bold text-custom-text mb-4 uppercase tracking-tight">{title}</h2>
                <p className="text-custom-muted">{content}</p>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Privacy;
