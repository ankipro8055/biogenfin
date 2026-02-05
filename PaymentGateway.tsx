
import React, { useState } from 'react';
import { SiteConfig, CurrencyCode } from '../types';
import { EXCHANGE_RATES } from '../i18n';

interface PaymentGatewayProps {
  plan: { name: string; price: number };
  config: SiteConfig;
  activeCurrency: CurrencyCode;
  onSuccess: (gateway: string) => void;
  onCancel: () => void;
  t: any;
}

const PaymentGateway: React.FC<PaymentGatewayProps> = ({ plan, config, activeCurrency, onSuccess, onCancel, t }) => {
  const [step, setStep] = useState<'method' | 'processing' | 'success'>('method');
  const [selectedGateway, setSelectedGateway] = useState<'stripe' | 'razorpay' | null>(null);

  const { rate, symbol } = EXCHANGE_RATES[activeCurrency];
  const totalAmount = (plan.price * rate).toFixed(activeCurrency === 'JPY' || activeCurrency === 'INR' ? 0 : 2);

  const handlePayment = (gateway: 'stripe' | 'razorpay') => {
    setSelectedGateway(gateway);
    setStep('processing');
    setTimeout(() => {
      setStep('success');
      setTimeout(() => {
        onSuccess(gateway === 'stripe' ? 'Stripe Global' : 'Razorpay Secure');
      }, 1500);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#020617]/95 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="glass max-w-xl w-full p-8 md:p-12 rounded-[3rem] border border-white/10 shadow-2xl relative overflow-hidden">
        {step !== 'success' && (<button onClick={onCancel} className="absolute top-8 right-8 text-slate-500 hover:text-white transition-colors">✕</button>)}
        {step === 'method' && (
          <div className="animate-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-3xl font-black mb-2 text-white tracking-tighter uppercase">{t.checkout.title}</h2>
            <p className="text-slate-400 mb-8 font-medium">{t.checkout.completing} <span className="text-purple-400 font-bold">{plan.name}</span></p>
            <div className="glass p-6 rounded-2xl border border-white/5 mb-8 flex justify-between items-center bg-white/5">
              <span className="text-slate-400 font-bold uppercase text-xs tracking-widest">{t.checkout.total}</span>
              <span className="text-2xl font-black text-white">{symbol}{totalAmount}</span>
            </div>
            <div className="space-y-4">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">{t.checkout.select}</p>
              {config.paymentGateways.stripe.enabled && (
                <button onClick={() => handlePayment('stripe')} className="w-full flex items-center justify-between p-5 rounded-2xl glass border border-white/10 hover:border-purple-500/50 hover:bg-white/5 transition-all group">
                  <div className="flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center text-white">S</div><div className="text-left"><p className="font-bold text-white">Stripe Global</p></div></div>
                </button>
              )}
              {config.paymentGateways.razorpay.enabled && (
                <button onClick={() => handlePayment('razorpay')} className="w-full flex items-center justify-between p-5 rounded-2xl glass border border-white/10 hover:border-purple-500/50 hover:bg-white/5 transition-all group">
                  <div className="flex items-center gap-4"><div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white">R</div><div className="text-left"><p className="font-bold text-white">Razorpay Secure</p></div></div>
                </button>
              )}
            </div>
          </div>
        )}
        {step === 'processing' && (<div className="text-center py-10 animate-in fade-in duration-500"><div className="w-24 h-24 rounded-full border-4 border-purple-500/20 border-t-purple-500 animate-spin mx-auto mb-8" /><h3 className="text-2xl font-black mb-4 uppercase text-white">{t.checkout.authorizing}</h3></div>)}
        {step === 'success' && (<div className="text-center py-10 animate-in zoom-in-95 duration-500"><div className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-8 text-white">✓</div><h3 className="text-3xl font-black mb-4 uppercase text-white">{t.checkout.success}</h3></div>)}
      </div>
    </div>
  );
};

export default PaymentGateway;
