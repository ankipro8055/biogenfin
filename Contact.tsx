
import React, { useState } from 'react';
import { SiteConfig, ContactMessage } from '../types';

interface ContactProps {
  config: SiteConfig;
  onSendMessage: (msg: Omit<ContactMessage, 'id' | 'timestamp' | 'status'>) => void;
  t: any;
}

const Contact: React.FC<ContactProps> = ({ config, onSendMessage, t }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    onSendMessage(formData);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1500);
  };

  const contactCards = [
    { label: "Support Email", value: config.contactInfo.email, icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg> },
    { label: "Phone Line", value: config.contactInfo.phone, icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg> },
    { label: "Studio Address", value: config.contactInfo.address, icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 relative overflow-hidden">
      <div className="text-center mb-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6"><span className="text-[10px] font-black uppercase tracking-widest text-purple-500">{t.contact.badge}</span></div>
        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter text-custom-text uppercase">{t.contact.title1} <span className="gradient-text">{t.contact.title2}</span></h1>
        <p className="text-custom-muted text-lg max-w-2xl mx-auto font-medium">{t.contact.sub}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-7">
          <div className="glass p-10 md:p-12 rounded-[3rem] border-custom-glass bg-custom-card relative">
            {submitted && (
              <div className="absolute inset-0 bg-custom-bg/80 backdrop-blur-md rounded-[3rem] z-20 flex items-center justify-center p-12 text-center">
                <div className="space-y-6">
                   <h3 className="text-3xl font-black text-custom-text uppercase tracking-tighter">{t.contact.success}</h3>
                   <p className="text-custom-muted font-medium">{t.contact.successSub}</p>
                   <button onClick={() => setSubmitted(false)} className="px-8 py-3 rounded-xl glass border-custom-glass text-xs font-black uppercase tracking-widest text-custom-text">{t.contact.another}</button>
                </div>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">{t.contact.labelName}</label>
                  <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-6 py-4 text-sm text-custom-text" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">{t.contact.labelEmail}</label>
                  <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-6 py-4 text-sm text-custom-text" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">{t.contact.labelSubject}</label>
                <input required type="text" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-6 py-4 text-sm text-custom-text" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">{t.contact.labelMessage}</label>
                <textarea required rows={6} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full bg-custom-surface border border-custom-glass rounded-2xl px-6 py-4 text-sm text-custom-text resize-none" />
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full py-5 rounded-2xl premium-gradient text-white font-black uppercase tracking-[0.2em] text-sm shadow-2xl transition-all">
                {isSubmitting ? t.contact.transmitting : t.contact.btn}
              </button>
            </form>
          </div>
        </div>
        <div className="lg:col-span-5 space-y-8">
           {contactCards.map((card, idx) => (
             <div key={idx} className="glass p-8 rounded-[2.5rem] border-custom-glass bg-custom-card/50 flex items-center gap-6 hover:border-purple-500/20 transition-all group">
                <div className="w-16 h-16 rounded-2xl bg-custom-surface flex items-center justify-center text-purple-500 group-hover:scale-110 transition-transform duration-500">{card.icon}</div>
                <div><h4 className="text-[10px] font-black uppercase tracking-widest text-custom-muted mb-1">{card.label}</h4><p className="text-lg font-bold text-custom-text leading-tight">{card.value}</p></div>
             </div>
           ))}
           <div className="glass p-10 rounded-[2.5rem] border-purple-500/20 bg-purple-500/5 mt-12">
              <h4 className="text-xl font-bold text-custom-text mb-4 tracking-tight">{t.contact.infoTitle}</h4>
              <p className="text-sm text-custom-muted leading-relaxed font-medium mb-6">{t.contact.infoSub}</p>
              <div className="flex gap-4"><div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /><span className="text-[10px] font-black uppercase tracking-widest text-green-500">{t.contact.online}</span></div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
