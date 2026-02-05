
import React from 'react';
import { Transaction } from '../types';
import { EXCHANGE_RATES } from '../i18n';

interface InvoiceModalProps {
  transaction: Transaction;
  onClose: () => void;
  t: any;
}

const InvoiceModal: React.FC<InvoiceModalProps> = ({ transaction, onClose, t }) => {
  const handlePrint = () => window.print();
  const { symbol } = EXCHANGE_RATES[transaction.currency];

  return (
    <div className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 print:bg-white print:p-0 print:static print:inset-auto">
      <div className="bg-white text-slate-900 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] print:shadow-none print:rounded-none">
        <div className="px-8 py-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center print:hidden">
          <h3 className="font-bold text-slate-500 uppercase text-[10px] tracking-[0.2em]">{t.checkout.verified}</h3>
          <div className="flex gap-2">
            <button onClick={handlePrint} className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-[11px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all">{t.checkout.print}</button>
            <button onClick={onClose} className="p-2.5 rounded-xl hover:bg-slate-200 text-slate-400">✕</button>
          </div>
        </div>

        <div className="p-12 sm:p-16 overflow-y-auto print:p-0">
          <div className="flex justify-between items-start mb-20">
            <div>
              <div className="flex items-center gap-2 mb-6"><div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl">B</div><div className="flex flex-col"><span className="text-2xl font-black tracking-tighter leading-none">BIOGEN</span><span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">{t.checkout.studio}</span></div></div>
            </div>
            <div className="text-right"><h1 className="text-5xl font-black uppercase text-slate-100 mb-2">{t.checkout.invoice}</h1><p className="font-black text-slate-900 text-sm">{transaction.invoiceNumber}</p></div>
          </div>
          <div className="grid grid-cols-2 gap-12 mb-20">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100"><h4 className="text-[9px] font-black uppercase text-slate-400 mb-4">{t.checkout.details}</h4><p className="font-black text-lg text-slate-900 mb-1">{transaction.userName}</p><p className="text-xs text-slate-500">{transaction.userEmail}</p></div>
            <div className="text-right flex flex-col justify-center"><h4 className="text-[9px] font-black uppercase text-slate-400 mb-4">{t.checkout.summary}</h4><p className="font-black text-slate-900">{transaction.gateway}</p><div className="mt-4 inline-flex items-center gap-2 justify-end"><span className="text-[10px] font-black uppercase text-green-600">{t.checkout.paid}</span></div></div>
          </div>
          <table className="w-full mb-20">
            <thead><tr className="border-b-2 border-slate-900"><th className="text-left py-4 text-[10px] font-black uppercase text-slate-400">{t.checkout.description}</th><th className="text-right py-4 text-[10px] font-black uppercase text-slate-400">{t.generator.actions}</th></tr></thead>
            <tbody><tr><td className="py-8"><p className="font-black text-slate-900 text-sm uppercase">{transaction.planName}</p></td><td className="py-8 text-right font-black text-slate-900 text-sm">{symbol}{transaction.amount.toFixed(2)}</td></tr></tbody>
            <tfoot className="border-t border-slate-200"><tr><td className="pt-6 text-right text-[11px] font-black uppercase text-slate-900">{t.checkout.total}</td><td className="pt-6 text-right text-3xl font-black text-indigo-600">{symbol}{transaction.amount.toFixed(2)}</td></tr></tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InvoiceModal;
