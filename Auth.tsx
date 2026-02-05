
import React, { useState } from 'react';
import { User } from '../types';

interface AuthProps {
  onLoginSuccess: (isAdmin: boolean, email: string, password?: string) => void;
  allUsers: User[];
  t: any;
}

const Auth: React.FC<AuthProps> = ({ onLoginSuccess, allUsers, t }) => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { email, password } = formData;
    const targetUser = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (mode === 'signin') {
        if (targetUser) {
            // Strict password check against database
            if (password === targetUser.password) {
                onLoginSuccess(targetUser.role === 'admin', targetUser.email, password);
            } else {
                setError(t.auth.invalid || "Invalid email or password.");
            }
        } else {
            setError("Identity not found. Please verify credentials or sign up.");
        }
    } else {
        // Sign Up Mode
        if (targetUser) {
            setError("Identity already exists in our registry. Please sign in.");
        } else {
            // New users are always standard users (Admin is pre-seeded in App.tsx)
            onLoginSuccess(false, email, password);
        }
    }
  };

  return (
    <div className="min-h-[85vh] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="mb-8 text-center animate-in fade-in slide-in-from-top-4 duration-700">
        <h1 className="text-4xl font-black text-custom-text uppercase tracking-tighter">Bio<span className="gradient-text">Gen</span></h1>
        <p className="text-custom-muted text-sm font-medium mt-1">Connect with your digital identity.</p>
      </div>

      <div className="glass w-full max-w-[420px] p-8 rounded-3xl border border-white/10 bg-custom-card shadow-2xl relative animate-in fade-in zoom-in-95 duration-500">
        <div className="absolute top-0 left-0 w-full h-1 premium-gradient rounded-t-3xl" />
        {mode === 'signin' ? (
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-custom-text text-center tracking-tight">{t.auth.login}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3.5 text-custom-text text-sm focus:border-purple-500 transition-colors" placeholder={t.auth.email} />
              <div className="space-y-2">
                <input required type="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3.5 text-custom-text text-sm focus:border-purple-500 transition-colors" placeholder={t.auth.password} />
                <div className="text-right"><button type="button" className="text-xs text-purple-500 font-bold hover:underline">{t.auth.forgot}</button></div>
              </div>
              {error && <p className="text-xs text-red-500 text-center font-bold bg-red-500/10 py-2 rounded-lg border border-red-500/20 animate-pulse">{error}</p>}
              <button type="submit" className="w-full premium-gradient py-3.5 rounded-xl text-white font-black uppercase tracking-widest text-xs shadow-xl active:scale-95 hover:brightness-110 transition-all">{t.auth.login}</button>
            </form>
            <div className="pt-6 border-t border-custom-glass text-center">
              <button onClick={() => { setMode('signup'); setError(''); }} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg text-sm active:scale-95">{t.auth.create}</button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center relative">
              <button onClick={() => setMode('signin')} className="absolute left-0 top-1 text-custom-muted hover:text-custom-text transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg></button>
              <h2 className="text-2xl font-black text-custom-text tracking-tight">{t.auth.signup}</h2>
              <p className="text-custom-muted text-xs mt-1">{t.auth.quick}</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <input required type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text focus:border-purple-500" placeholder={t.auth.firstName} />
                <input required type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text focus:border-purple-500" placeholder={t.auth.lastName} />
              </div>
              <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text focus:border-purple-500" placeholder={t.auth.email} />
              <input required type="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm text-custom-text focus:border-purple-500" placeholder={t.auth.password} />
              {error && <p className="text-xs text-red-500 text-center font-bold bg-red-500/10 py-2 rounded-lg border border-red-500/20 animate-pulse">{error}</p>}
              <p className="text-[10px] text-custom-muted leading-relaxed">{t.auth.termsNotice}</p>
              <button type="submit" className="w-full bg-green-600 hover:bg-green-700 py-3.5 rounded-xl text-white font-black uppercase tracking-widest text-xs shadow-xl active:scale-95 transition-all">{t.auth.signup}</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;
