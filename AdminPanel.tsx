
import React, { useState } from 'react';
import { CATEGORIES } from '../constants';
import { BioPreset, SiteConfig, Transaction, ContactMessage, User, LanguageCode, CurrencyCode, UserLog } from '../types';
import { GoogleGenAI } from "@google/genai";

interface AdminPanelProps {
  config: SiteConfig;
  onUpdateConfig: (newConfig: SiteConfig) => void;
  transactions: Transaction[];
  messages: ContactMessage[];
  users: User[];
  onUpdateUserRole: (userId: string, newRole: 'user' | 'admin') => void;
  globalPresets: BioPreset[];
  onUpdatePresets: (presets: BioPreset[]) => void;
  onViewInvoice: (tx: Transaction) => void;
  loginLogs: UserLog[];
  currentUser: User;
  onUpdateCredentials: (userId: string, newEmail: string, newPass: string) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ 
  config, onUpdateConfig, transactions, messages, users, onUpdateUserRole, globalPresets, onUpdatePresets, onViewInvoice, loginLogs, currentUser, onUpdateCredentials
}) => {
  const [activeTab, setActiveTab] = useState<'settings' | 'presets' | 'authority' | 'logs' | 'sales' | 'messages'>('settings');
  const [settingsSubTab, setSettingsSubTab] = useState<'core' | 'commercial' | 'support' | 'gateways' | 'regional' | 'guidelines' | 'community' | 'legal' | 'security'>('core');
  const [isAILoading, setIsAILoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [editingPresetId, setEditingPresetId] = useState<string | null>(null);
  const [searchUser, setSearchUser] = useState('');
  
  // Security State
  const [newEmail, setNewEmail] = useState(currentUser.email);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [securityMsg, setSecurityMsg] = useState('');

  const totalRevenue = transactions.reduce((acc, curr) => acc + curr.amount, 0);

  const handleUpdateConfigValue = (path: string, value: any) => {
    const keys = path.split('.');
    const newConfig = JSON.parse(JSON.stringify(config)); 
    let current: any = newConfig;
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    onUpdateConfig(newConfig);
  };

  const handleArrayUpdate = (path: string, index: number, field: string | null, value: any) => {
    const keys = path.split('.');
    const newConfig = JSON.parse(JSON.stringify(config));
    let current: any = newConfig;
    for (let i = 0; i < keys.length; i++) {
      current = current[keys[i]];
    }
    
    if (field) {
      current[index][field] = value;
    } else {
      current[index] = value;
    }
    onUpdateConfig(newConfig);
  };

  const handleAddToArray = (path: string, defaultValue: any) => {
    const keys = path.split('.');
    const newConfig = JSON.parse(JSON.stringify(config));
    let current: any = newConfig;
    for (let i = 0; i < keys.length; i++) {
      current = current[keys[i]];
    }
    current.push(defaultValue);
    onUpdateConfig(newConfig);
  };

  const handleRemoveFromArray = (path: string, index: number) => {
    const keys = path.split('.');
    const newConfig = JSON.parse(JSON.stringify(config));
    let current: any = newConfig;
    for (let i = 0; i < keys.length; i++) {
      current = current[keys[i]];
    }
    current.splice(index, 1);
    onUpdateConfig(newConfig);
  };

  const handleAIGeneratePreset = async () => {
    if (!aiPrompt.trim()) return;
    setIsAILoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Create a high-performing social media bio preset for the category: ${aiPrompt}. 
      The bio should be a template using placeholders like [Name] or [Achievement]. 
      Also provide 3 relevant tags.
      Format the response as: 
      CONTENT: [Bio Text]
      TAGS: [tag1, tag2, tag3]`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
      });

      const text = response.text || '';
      const contentMatch = text.match(/CONTENT:\s*(.*)/i);
      const tagsMatch = text.match(/TAGS:\s*(.*)/i);

      if (contentMatch) {
        setNewPreset({
          ...newPreset,
          content: contentMatch[1].trim(),
          tags: tagsMatch ? tagsMatch[1].split(',').map(t => t.trim()) : []
        });
      }
    } catch (e) {
      console.error("AI Assistant Error:", e);
    } finally {
      setIsAILoading(false);
    }
  };

  const [newPreset, setNewPreset] = useState<Partial<BioPreset>>({
    category: 'Tech',
    content: '',
    tags: []
  });

  const handleSavePreset = () => {
    if (!newPreset.content) return;
    
    if (editingPresetId) {
      const updated = globalPresets.map(p => p.id === editingPresetId ? { ...p, ...newPreset as BioPreset } : p);
      onUpdatePresets(updated);
      setEditingPresetId(null);
    } else {
      const preset: BioPreset = {
        id: Date.now().toString(),
        category: newPreset.category || 'Tech',
        content: newPreset.content || '',
        tags: newPreset.tags || [],
        likes: 0,
        shares: 0,
        rating: 5.0,
        reviewCount: 0
      };
      onUpdatePresets([preset, ...globalPresets]);
    }
    setNewPreset({ category: 'Tech', content: '', tags: [] });
  };

  const handleDeletePreset = (id: string) => {
    if (confirm('Are you sure you want to de-list this preset?')) {
      onUpdatePresets(globalPresets.filter(p => p.id !== id));
    }
  };

  const handleEditPreset = (preset: BioPreset) => {
    setNewPreset(preset);
    setEditingPresetId(preset.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveSecurity = () => {
    if (!newEmail || !newPassword) {
      setSecurityMsg('Error: Fields cannot be empty.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setSecurityMsg('Error: Passwords do not match.');
      return;
    }
    onUpdateCredentials(currentUser.id, newEmail, newPassword);
    setSecurityMsg('Success: Credentials updated securely.');
    setNewPassword('');
    setConfirmPassword('');
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchUser.toLowerCase()) || 
    u.email.toLowerCase().includes(searchUser.toLowerCase())
  );

  const adminUsers = users.filter(u => u.role === 'admin');

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div className="flex items-center gap-4">
          <h1 className="text-5xl font-black tracking-tighter uppercase text-custom-text">Admin <span className="gradient-text">Matrix</span></h1>
          <span className="px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-500 text-[10px] font-black tracking-widest border border-purple-500/20 uppercase">Authority v5.8</span>
        </div>
        
        <div className="flex glass p-1 rounded-2xl border-custom-glass flex-wrap bg-custom-card/50">
          {(['settings', 'presets', 'authority', 'logs', 'sales', 'messages'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === tab 
                  ? 'premium-gradient text-white shadow-lg' 
                  : 'text-custom-muted hover:text-custom-text'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="animate-in fade-in slide-in-from-bottom-6 duration-500 pb-20">
        
        {activeTab === 'settings' && (
          <div className="space-y-10">
            <div className="flex gap-4 overflow-x-auto pb-2 border-b border-custom-glass no-scrollbar">
              {(['core', 'commercial', 'support', 'gateways', 'regional', 'guidelines', 'community', 'legal', 'security'] as const).map(sub => (
                <button
                  key={sub}
                  onClick={() => setSettingsSubTab(sub)}
                  className={`px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all border-b-2 whitespace-nowrap ${
                    settingsSubTab === sub ? 'border-purple-500 text-custom-text' : 'border-transparent text-custom-muted hover:text-custom-text'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>

            <div className="glass p-10 rounded-[3rem] border-custom-glass bg-custom-card">
              {/* Security Tab Content */}
              {settingsSubTab === 'security' && (
                <div className="space-y-10 max-w-2xl">
                  <h3 className="text-xl font-black uppercase tracking-tighter text-custom-text">Admin Access Credentials</h3>
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Primary Admin Email</label>
                      <input 
                        className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" 
                        value={newEmail} 
                        onChange={(e) => setNewEmail(e.target.value)} 
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">New Password</label>
                        <input 
                          type="password"
                          className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" 
                          value={newPassword} 
                          onChange={(e) => setNewPassword(e.target.value)} 
                          placeholder="********"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Confirm Password</label>
                        <input 
                          type="password"
                          className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" 
                          value={confirmPassword} 
                          onChange={(e) => setConfirmPassword(e.target.value)} 
                          placeholder="********"
                        />
                      </div>
                    </div>
                    {securityMsg && (
                      <div className={`text-xs font-bold px-4 py-2 rounded-lg border ${securityMsg.startsWith('Error') ? 'bg-red-500/10 border-red-500/20 text-red-500' : 'bg-green-500/10 border-green-500/20 text-green-500'}`}>
                        {securityMsg}
                      </div>
                    )}
                    <button 
                      onClick={handleSaveSecurity}
                      className="px-8 py-3 rounded-xl premium-gradient text-white text-[10px] font-black uppercase tracking-widest shadow-lg"
                    >
                      Update Credentials
                    </button>
                  </div>
                </div>
              )}

              {settingsSubTab === 'support' && (
                <div className="space-y-10">
                  <h3 className="text-xl font-black uppercase tracking-tighter text-custom-text">Contact Protocols</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Support Email Address</label>
                        <input className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.contactInfo.email} onChange={(e) => handleUpdateConfigValue('contactInfo.email', e.target.value)} />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Public Phone Line</label>
                        <input className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.contactInfo.phone} onChange={(e) => handleUpdateConfigValue('contactInfo.phone', e.target.value)} />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Studio Base Address</label>
                        <input className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.contactInfo.address} onChange={(e) => handleUpdateConfigValue('contactInfo.address', e.target.value)} />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Support Availability Hours</label>
                        <input className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.contactInfo.supportHours} onChange={(e) => handleUpdateConfigValue('contactInfo.supportHours', e.target.value)} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {settingsSubTab === 'gateways' && (
                <div className="space-y-12">
                  <h3 className="text-xl font-black uppercase tracking-tighter text-custom-text">Payment Gateway Configuration</h3>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="p-8 rounded-[2rem] border border-indigo-500/20 bg-indigo-500/5 space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black">S</div>
                          <h4 className="font-black uppercase tracking-widest text-sm text-custom-text">Stripe Global</h4>
                        </div>
                        <button onClick={() => handleUpdateConfigValue('paymentGateways.stripe.enabled', !config.paymentGateways.stripe.enabled)} className={`w-12 h-6 rounded-full transition-all flex items-center p-1 ${config.paymentGateways.stripe.enabled ? 'bg-green-500' : 'bg-slate-700'}`}>
                          <div className={`w-4 h-4 rounded-full bg-white transition-transform ${config.paymentGateways.stripe.enabled ? 'translate-x-6' : 'translate-x-0'}`} />
                        </button>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Public API Key</label>
                        <input className="w-full bg-custom-bg border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text font-mono" value={config.paymentGateways.stripe.publicKey} onChange={(e) => handleUpdateConfigValue('paymentGateways.stripe.publicKey', e.target.value)} placeholder="pk_live_..." />
                      </div>
                    </div>

                    <div className="p-8 rounded-[2rem] border border-blue-500/20 bg-blue-500/5 space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black">R</div>
                          <h4 className="font-black uppercase tracking-widest text-sm text-custom-text">Razorpay Secure</h4>
                        </div>
                        <button onClick={() => handleUpdateConfigValue('paymentGateways.razorpay.enabled', !config.paymentGateways.razorpay.enabled)} className={`w-12 h-6 rounded-full transition-all flex items-center p-1 ${config.paymentGateways.razorpay.enabled ? 'bg-green-500' : 'bg-slate-700'}`}>
                          <div className={`w-4 h-4 rounded-full bg-white transition-transform ${config.paymentGateways.razorpay.enabled ? 'translate-x-6' : 'translate-x-0'}`} />
                        </button>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Merchant Key ID</label>
                        <input className="w-full bg-custom-bg border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text font-mono" value={config.paymentGateways.razorpay.keyId} onChange={(e) => handleUpdateConfigValue('paymentGateways.razorpay.keyId', e.target.value)} placeholder="rzp_live_..." />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {settingsSubTab === 'core' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-lg font-black uppercase tracking-tighter text-custom-text">Brand Identity</h3>
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Site Name</label>
                        <input className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.siteName} onChange={(e) => handleUpdateConfigValue('siteName', e.target.value)} />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Slogan</label>
                        <input className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.siteTagline} onChange={(e) => handleUpdateConfigValue('siteTagline', e.target.value)} />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Footer Bio</label>
                        <textarea className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text h-24" value={config.footerDescription} onChange={(e) => handleUpdateConfigValue('footerDescription', e.target.value)} />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-lg font-black uppercase tracking-tighter text-custom-text">Global Access</h3>
                    <div className="flex items-center justify-between p-6 rounded-2xl bg-custom-surface border border-custom-glass mb-4">
                      <div>
                        <p className="text-sm font-bold text-custom-text uppercase">Free Access Mode</p>
                        <p className="text-[10px] text-custom-muted">Allow unlimited generation without payment</p>
                      </div>
                      <button onClick={() => handleUpdateConfigValue('isFreeAccess', !config.isFreeAccess)} className={`w-12 h-6 rounded-full transition-all flex items-center p-1 ${config.isFreeAccess ? 'bg-green-500' : 'bg-slate-700'}`}>
                        <div className={`w-4 h-4 rounded-full bg-white transition-transform ${config.isFreeAccess ? 'translate-x-6' : 'translate-x-0'}`} />
                      </button>
                    </div>
                    <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Max Free AI Generations</label>
                        <input type="number" className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.maxFreeGenerations} onChange={(e) => handleUpdateConfigValue('maxFreeGenerations', parseInt(e.target.value))} />
                    </div>
                  </div>
                </div>
              )}

              {settingsSubTab === 'commercial' && (
                <div className="space-y-12">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-8">
                      <h3 className="text-lg font-black uppercase tracking-tighter text-custom-text">Monthly Pro Plan</h3>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Plan Title</label>
                            <input className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.plans.monthly.name} onChange={(e) => handleUpdateConfigValue('plans.monthly.name', e.target.value)} />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Pricing ($)</label>
                            <input type="number" className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.plans.monthly.price} onChange={(e) => handleUpdateConfigValue('plans.monthly.price', parseFloat(e.target.value))} />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Description</label>
                          <input className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.plans.monthly.description} onChange={(e) => handleUpdateConfigValue('plans.monthly.description', e.target.value)} />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Benefits (one per line)</label>
                          <textarea className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text h-32" value={config.plans.monthly.benefits.join('\n')} onChange={(e) => handleUpdateConfigValue('plans.monthly.benefits', e.target.value.split('\n'))} />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-8">
                      <h3 className="text-lg font-black uppercase tracking-tighter text-custom-text">Yearly Elite Plan</h3>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Plan Title</label>
                            <input className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.plans.yearly.name} onChange={(e) => handleUpdateConfigValue('plans.yearly.name', e.target.value)} />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Pricing ($)</label>
                            <input type="number" className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.plans.yearly.price} onChange={(e) => handleUpdateConfigValue('plans.yearly.price', parseFloat(e.target.value))} />
                          </div>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Description</label>
                          <input className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.plans.yearly.description} onChange={(e) => handleUpdateConfigValue('plans.yearly.description', e.target.value)} />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Benefits (one per line)</label>
                          <textarea className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text h-32" value={config.plans.yearly.benefits.join('\n')} onChange={(e) => handleUpdateConfigValue('plans.yearly.benefits', e.target.value.split('\n'))} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-8 rounded-[2.5rem] bg-indigo-500/5 border border-indigo-500/20">
                     <h4 className="text-sm font-black text-indigo-400 uppercase tracking-widest mb-4">Plan Logic Note</h4>
                     <p className="text-xs text-custom-muted leading-relaxed">Changes to commercial tiers are reflected immediately in the Pricing page. Use line breaks to separate benefits for clean rendering.</p>
                  </div>
                </div>
              )}

              {settingsSubTab === 'regional' && (
                <div className="space-y-10">
                  <h3 className="text-xl font-black uppercase tracking-tighter text-custom-text">Regional Logistics</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">System Intelligence Language</label>
                        <select 
                          value={config.defaultLanguage}
                          onChange={(e) => handleUpdateConfigValue('defaultLanguage', e.target.value as LanguageCode)}
                          className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text appearance-none"
                        >
                          <option value="EN">English (Global Node)</option>
                          <option value="ES">Español (Latam/Spain Node)</option>
                          <option value="FR">Français (Europe Node)</option>
                          <option value="DE">Deutsch (Europe Node)</option>
                          <option value="HI">हिन्दी (Asia Node)</option>
                          <option value="JP">日本語 (Asia Node)</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">Base Transaction Currency</label>
                        <select 
                          value={config.defaultCurrency}
                          onChange={(e) => handleUpdateConfigValue('defaultCurrency', e.target.value as CurrencyCode)}
                          className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text appearance-none"
                        >
                          <option value="USD">United States Dollar ($)</option>
                          <option value="EUR">Euro (€)</option>
                          <option value="GBP">British Pound (£)</option>
                          <option value="INR">Indian Rupee (₹)</option>
                          <option value="JPY">Japanese Yen (¥)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {settingsSubTab === 'guidelines' && (
                <div className="space-y-12">
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-black uppercase tracking-tighter text-custom-text">Platform Meta-Data</h3>
                      <button onClick={() => handleAddToArray('guidelines.platforms', { name: 'New Platform', limit: '200 Characters' })} className="px-4 py-2 bg-purple-500/10 text-purple-500 text-[10px] font-black uppercase rounded-lg border border-purple-500/20">+ Add Segment</button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {config.guidelines.platforms.map((p, i) => (
                        <div key={i} className="glass p-4 rounded-xl border-custom-glass bg-custom-surface/30 space-y-2">
                          <input className="w-full bg-transparent border-none text-[10px] font-black uppercase text-custom-text" value={p.name} onChange={(e) => handleArrayUpdate('guidelines.platforms', i, 'name', e.target.value)} />
                          <input className="w-full bg-transparent border-none text-xs text-custom-muted" value={p.limit} onChange={(e) => handleArrayUpdate('guidelines.platforms', i, 'limit', e.target.value)} />
                          <button onClick={() => handleRemoveFromArray('guidelines.platforms', i)} className="text-[8px] text-red-400 uppercase font-black hover:underline">De-Link</button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-black uppercase tracking-tighter text-custom-text">Community Standards</h3>
                      <button onClick={() => handleAddToArray('guidelines.standards', { title: 'New Standard', desc: 'Standard details...', isPositive: true })} className="px-4 py-2 bg-purple-500/10 text-purple-500 text-[10px] font-black uppercase rounded-lg border border-purple-500/20">+ Add Protocol</button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {config.guidelines.standards.map((s, i) => (
                        <div key={i} className="glass p-6 rounded-2xl border-custom-glass bg-custom-surface/30 space-y-4">
                          <div className="flex justify-between">
                            <input className="bg-transparent border-none text-sm font-bold text-custom-text" value={s.title} onChange={(e) => handleArrayUpdate('guidelines.standards', i, 'title', e.target.value)} />
                            <button onClick={() => handleArrayUpdate('guidelines.standards', i, 'isPositive', !s.isPositive)} className={`px-2 py-1 rounded text-[8px] font-black uppercase ${s.isPositive ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>{s.isPositive ? 'Positive' : 'Prohibited'}</button>
                          </div>
                          <textarea className="w-full bg-transparent border-none text-xs text-custom-muted resize-none" rows={2} value={s.desc} onChange={(e) => handleArrayUpdate('guidelines.standards', i, 'desc', e.target.value)} />
                          <button onClick={() => handleRemoveFromArray('guidelines.standards', i)} className="text-[8px] text-red-400 uppercase font-black hover:underline">Remove</button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {settingsSubTab === 'community' && (
                <div className="space-y-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Community Title</label>
                      <input className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.community.title} onChange={(e) => handleUpdateConfigValue('community.title', e.target.value)} />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Discord Link</label>
                      <input className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" value={config.community.discordLink} onChange={(e) => handleUpdateConfigValue('community.discordLink', e.target.value)} />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-black uppercase tracking-tighter text-custom-text">Team Members Spotlight</h3>
                      <button onClick={() => handleAddToArray('community.members', { name: 'New Member', role: 'Role', bio: 'Bio...', img: 'https://i.pravatar.cc/150' })} className="px-4 py-2 bg-purple-500/10 text-purple-500 text-[10px] font-black uppercase rounded-lg border border-purple-500/20">+ Add Member</button>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {config.community.members.map((m, i) => (
                        <div key={i} className="glass p-6 rounded-2xl border-custom-glass bg-custom-surface/30 space-y-4">
                          <input className="w-full bg-custom-bg border-none text-sm font-bold text-custom-text" value={m.name} onChange={(e) => handleArrayUpdate('community.members', i, 'name', e.target.value)} placeholder="Name" />
                          <input className="w-full bg-custom-bg border-none text-[10px] text-purple-500 font-black uppercase" value={m.role} onChange={(e) => handleArrayUpdate('community.members', i, 'role', e.target.value)} placeholder="Role" />
                          <textarea className="w-full bg-custom-bg border-none text-xs text-custom-muted" value={m.bio} onChange={(e) => handleArrayUpdate('community.members', i, 'bio', e.target.value)} placeholder="Bio" />
                          <button onClick={() => handleRemoveFromArray('community.members', i)} className="w-full py-2 bg-red-500/10 text-red-500 text-[8px] font-black uppercase border border-red-500/20 rounded">Remove</button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {settingsSubTab === 'legal' && (
                <div className="space-y-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Terms of Service Framework</label>
                    <textarea className="w-full bg-custom-surface border border-custom-glass rounded-xl px-6 py-4 text-sm text-custom-text h-64 focus:border-purple-500 outline-none font-mono" value={config.termsOfService} onChange={(e) => handleUpdateConfigValue('termsOfService', e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-custom-muted tracking-widest">Privacy Protocol Policy</label>
                    <textarea className="w-full bg-custom-surface border border-custom-glass rounded-xl px-6 py-4 text-sm text-custom-text h-64 focus:border-purple-500 outline-none font-mono" value={config.privacyPolicy} onChange={(e) => handleUpdateConfigValue('privacyPolicy', e.target.value)} />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'presets' && (
          <div className="space-y-12">
            <div className="glass p-10 rounded-[3rem] border-custom-glass bg-custom-card space-y-8">
              <h3 className="text-2xl font-black uppercase tracking-tighter text-custom-text">{editingPresetId ? 'Modify Neural Vector' : 'Neural Architect'}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  {!editingPresetId && (
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-custom-muted">AI Seed Prompt</label>
                      <div className="flex gap-2">
                        <input className="flex-grow bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text focus:border-purple-500 outline-none" placeholder="e.g., Luxury Watch Collector" value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} />
                        <button onClick={handleAIGeneratePreset} disabled={isAILoading} className="px-6 py-3 rounded-xl premium-gradient text-white text-[10px] font-black uppercase tracking-widest">
                          {isAILoading ? 'Synthesizing...' : 'Assist'}
                        </button>
                      </div>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-4">
                    <select value={newPreset.category} onChange={(e) => setNewPreset({...newPreset, category: e.target.value})} className="bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text">
                      {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <input className="bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text" placeholder="Tags (comma separated)" value={newPreset.tags?.join(', ')} onChange={(e) => setNewPreset({...newPreset, tags: e.target.value.split(',').map(t => t.trim())})} />
                  </div>
                </div>
                <div className="space-y-4">
                  <textarea className="w-full bg-custom-surface border border-custom-glass rounded-xl px-6 py-4 text-sm text-custom-text h-32 focus:border-purple-500 outline-none" value={newPreset.content} onChange={(e) => setNewPreset({...newPreset, content: e.target.value})} placeholder="Bio content blueprint..." />
                  <button onClick={handleSavePreset} className="w-full py-4 rounded-xl premium-gradient text-white font-black uppercase tracking-widest text-[10px] shadow-lg">Save to Library Matrix</button>
                </div>
              </div>
            </div>

            <div className="glass rounded-[3rem] border-custom-glass bg-custom-card overflow-hidden">
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-custom-surface/50 border-b border-custom-glass">
                       <tr>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-custom-muted">Preset Matrix</th>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-custom-muted">Category</th>
                          <th className="px-10 py-6 text-right text-[10px] font-black uppercase tracking-widest text-custom-muted">Control</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y border-custom-glass">
                       {globalPresets.map(p => (
                         <tr key={p.id} className="hover:bg-custom-surface/20">
                            <td className="px-10 py-6 text-sm text-custom-text line-clamp-2 max-w-md">"{p.content}"</td>
                            <td className="px-10 py-6">
                               <span className="px-2 py-1 rounded-md bg-purple-500/10 text-purple-500 text-[8px] font-black border border-purple-500/20">{p.category}</span>
                            </td>
                            <td className="px-10 py-6 text-right space-x-4">
                               <button onClick={() => handleEditPreset(p)} className="text-indigo-400 text-xs font-black uppercase tracking-widest">Edit</button>
                               <button onClick={() => handleDeletePreset(p.id)} className="text-red-400 text-xs font-black uppercase tracking-widest">Delete</button>
                            </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'authority' && (
          <div className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="glass p-8 rounded-[2.5rem] border border-yellow-500/20 bg-yellow-500/5">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-yellow-500/20 flex items-center justify-center text-yellow-500">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-custom-text uppercase tracking-tighter">Current Administrators</h4>
                    <p className="text-[10px] font-black text-yellow-500 uppercase tracking-widest">{adminUsers.length} Root Nodes</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {adminUsers.map(u => (
                    <div key={u.id} className="flex items-center justify-between p-4 rounded-xl glass border-custom-glass bg-white/5">
                      <div>
                        <p className="text-sm font-bold text-custom-text">{u.name}</p>
                        <p className="text-[10px] text-custom-muted">{u.email}</p>
                      </div>
                      <span className="px-2 py-0.5 rounded bg-yellow-500 text-black text-[8px] font-black uppercase">Authority</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass p-8 rounded-[2.5rem] border-custom-glass bg-custom-card">
                <h4 className="text-xl font-black text-custom-text uppercase tracking-tighter mb-6">Promote Identity</h4>
                <div className="space-y-4">
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Search User Profiles..." 
                      value={searchUser}
                      onChange={(e) => setSearchUser(e.target.value)}
                      className="bg-custom-surface border border-custom-glass rounded-xl px-6 py-4 text-sm text-custom-text w-full focus:border-purple-500 outline-none"
                    />
                  </div>
                  <div className="max-h-48 overflow-y-auto no-scrollbar space-y-2">
                    {searchUser && filteredUsers.filter(u => u.role !== 'admin').map(u => (
                      <div key={u.id} className="flex items-center justify-between p-4 rounded-xl glass border-custom-glass hover:bg-white/5">
                        <div>
                          <p className="text-sm font-bold text-custom-text">{u.name}</p>
                          <p className="text-[10px] text-custom-muted">{u.email}</p>
                        </div>
                        <button 
                          onClick={() => { if(confirm(`Elevate ${u.name}?`)) onUpdateUserRole(u.id, 'admin'); }}
                          className="px-4 py-2 rounded-lg premium-gradient text-white text-[9px] font-black uppercase tracking-widest"
                        >
                          Promote
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="glass p-10 rounded-[3rem] border-custom-glass bg-custom-card">
              <h3 className="text-2xl font-black uppercase tracking-tighter text-custom-text mb-8">Registry Management</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-custom-surface border-b border-custom-glass">
                    <tr>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-custom-muted">User Profile</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-custom-muted">Tier</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-custom-muted">Usage</th>
                      <th className="px-8 py-5 text-right text-[10px] font-black uppercase tracking-widest text-custom-muted">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y border-custom-glass">
                    {filteredUsers.map(u => (
                      <tr key={u.id} className="hover:bg-custom-surface/50">
                        <td className="px-8 py-6">
                          <div className="font-bold text-custom-text text-sm">{u.name}</div>
                          <div className="text-[10px] text-custom-muted uppercase">{u.email}</div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${u.isPremium ? 'bg-purple-500 text-white' : 'bg-slate-500/20 text-slate-400'}`}>
                            {u.isPremium ? 'Premium' : 'Standard'}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-xs text-custom-text font-black">{u.creditsUsed} Vectors</td>
                        <td className="px-8 py-6 text-right">
                          {u.role === 'admin' ? (
                            <button onClick={() => onUpdateUserRole(u.id, 'user')} className="text-red-400 text-[10px] font-black uppercase tracking-widest hover:underline">Revoke Access</button>
                          ) : (
                            <button onClick={() => onUpdateUserRole(u.id, 'admin')} className="text-indigo-400 text-[10px] font-black uppercase tracking-widest hover:underline">Make Admin</button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'logs' && (
          <div className="glass rounded-[3rem] border-custom-glass bg-custom-card overflow-hidden">
             <div className="p-8 border-b border-custom-glass">
                <h3 className="text-2xl font-black uppercase tracking-tighter text-custom-text">Login Ledger</h3>
                <p className="text-[10px] font-black text-custom-muted uppercase tracking-[0.2em]">Real-time entry tracking</p>
             </div>
             <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="bg-custom-surface border-b border-custom-glass">
                     <tr>
                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-custom-muted">Identity Node</th>
                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-custom-muted">Timestamp</th>
                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-custom-muted">Status</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y border-custom-glass">
                     {loginLogs.length === 0 ? (
                        <tr><td colSpan={3} className="px-8 py-32 text-center text-custom-muted italic">No activity recorded.</td></tr>
                     ) : (
                        loginLogs.map(log => (
                          <tr key={log.id} className="hover:bg-custom-surface/50">
                             <td className="px-8 py-6 text-sm font-bold text-custom-text">{log.email}</td>
                             <td className="px-8 py-6 text-xs text-custom-muted">{log.timestamp}</td>
                             <td className="px-8 py-6"><span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 text-[8px] font-black uppercase">Success</span></td>
                          </tr>
                        ))
                     )}
                  </tbody>
               </table>
             </div>
          </div>
        )}

        {activeTab === 'sales' && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="glass p-10 rounded-[2.5rem] border-custom-glass bg-custom-card text-center">
                  <p className="text-[10px] font-black uppercase tracking-widest text-custom-muted mb-4">Gross Revenue</p>
                  <p className="text-5xl font-black text-custom-text tracking-tighter">${totalRevenue.toFixed(2)}</p>
               </div>
               <div className="glass p-10 rounded-[2.5rem] border-custom-glass bg-custom-card text-center">
                  <p className="text-[10px] font-black uppercase tracking-widest text-custom-muted mb-4">Total Conversions</p>
                  <p className="text-5xl font-black text-custom-text tracking-tighter">{transactions.length}</p>
               </div>
               <div className="glass p-10 rounded-[2.5rem] border-custom-glass bg-custom-card text-center">
                  <p className="text-[10px] font-black uppercase tracking-widest text-custom-muted mb-4">AOV</p>
                  <p className="text-5xl font-black text-custom-text tracking-tighter">${transactions.length ? (totalRevenue / transactions.length).toFixed(2) : '0.00'}</p>
               </div>
            </div>

            <div className="glass rounded-[3rem] border-custom-glass bg-custom-card overflow-hidden">
               <div className="p-8 border-b border-custom-glass">
                  <h3 className="text-2xl font-black uppercase tracking-tighter text-custom-text">Transaction Ledger</h3>
                  <p className="text-[10px] font-black text-custom-muted uppercase tracking-[0.2em]">Detailed payment history</p>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead className="bg-custom-surface border-b border-custom-glass">
                       <tr>
                          <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-custom-muted">Invoice</th>
                          <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-custom-muted">Customer</th>
                          <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-custom-muted">Plan</th>
                          <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-custom-muted">Amount</th>
                          <th className="px-8 py-5 text-right text-[10px] font-black uppercase tracking-widest text-custom-muted">Link</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y border-custom-glass">
                       {transactions.length === 0 ? (
                         <tr><td colSpan={5} className="px-8 py-32 text-center text-custom-muted italic">No transactions identified.</td></tr>
                       ) : (
                         transactions.map(tx => (
                           <tr key={tx.id} className="hover:bg-custom-surface/20">
                              <td className="px-8 py-6">
                                 <div className="text-sm font-black text-custom-text">{tx.invoiceNumber}</div>
                                 <div className="text-[8px] font-black uppercase text-indigo-500">{tx.date}</div>
                              </td>
                              <td className="px-8 py-6">
                                 <div className="text-sm font-bold text-custom-text">{tx.userName}</div>
                                 <div className="text-[10px] text-custom-muted">{tx.userEmail}</div>
                              </td>
                              <td className="px-8 py-6 text-xs text-custom-text font-black uppercase tracking-tighter">{tx.planName}</td>
                              <td className="px-8 py-6 text-sm font-black text-custom-text">${tx.amount.toFixed(2)}</td>
                              <td className="px-8 py-6 text-right">
                                 <button onClick={() => onViewInvoice(tx)} className="text-indigo-400 text-[10px] font-black uppercase tracking-widest hover:underline">View</button>
                              </td>
                           </tr>
                         ))
                       )}
                    </tbody>
                 </table>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'messages' && (
          <div className="glass rounded-[3rem] border-custom-glass bg-custom-card overflow-hidden">
             <table className="w-full text-left">
                <thead className="bg-custom-surface border-b border-custom-glass">
                   <tr>
                      <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-custom-muted">Origin</th>
                      <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-custom-muted">Payload</th>
                      <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-custom-muted">Status</th>
                   </tr>
                </thead>
                <tbody className="divide-y border-custom-glass">
                   {messages.map(m => (
                      <tr key={m.id} className="hover:bg-custom-surface/50">
                         <td className="px-8 py-6 text-xs text-custom-text">
                            <div className="font-bold">{m.name}</div>
                            <div className="opacity-50">{m.email}</div>
                         </td>
                         <td className="px-8 py-6 text-sm text-custom-text max-w-sm font-medium">{m.message}</td>
                         <td className="px-8 py-6"><span className="px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-500 text-[8px] font-black uppercase">{m.status}</span></td>
                      </tr>
                   ))}
                </tbody>
             </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
