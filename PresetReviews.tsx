
import React, { useState } from 'react';
import { BioPreset } from '../types';

interface PresetReviewsProps {
  preset: BioPreset;
  onBack: () => void;
  t: any;
}

interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

const PresetReviews: React.FC<PresetReviewsProps> = ({ preset, onBack, t }) => {
  const [reviews, setReviews] = useState<Review[]>([
    { id: '1', userName: 'Jordan S.', rating: 5, comment: 'Perfect for my Instagram! Got so many compliments.', date: `2 days ${t.reviews.ago}` },
    { id: '2', userName: 'Mia L.', rating: 4, comment: 'Very clean and professional. Exactly what I needed for my portfolio.', date: `1 week ${t.reviews.ago}` },
    { id: '3', userName: 'Chris T.', rating: 5, comment: 'The minimal aesthetic is top-tier.', date: `3 weeks ${t.reviews.ago}` },
  ]);

  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const review: Review = {
      id: Date.now().toString(),
      userName: 'You',
      rating: newRating,
      comment: newComment,
      date: t.reviews.now
    };

    setReviews([review, ...reviews]);
    setNewComment('');
    setNewRating(5);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12 animate-in fade-in slide-in-from-bottom-4">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-custom-muted hover:text-custom-text transition-colors mb-8 font-black text-xs uppercase tracking-[0.2em]"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" /></svg>
        {t.reviews.back}
      </button>

      <div className="glass p-10 rounded-[3rem] border-custom-glass mb-12 bg-custom-card">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-purple-500/10 text-purple-500 border border-purple-500/20">
            {preset.category}
          </span>
          <span className="text-xs text-custom-muted font-bold uppercase tracking-tight">Preset #{preset.id}</span>
        </div>
        <div className="text-2xl font-bold text-custom-text mb-6 leading-relaxed italic">
          "{preset.content}"
        </div>
        <div className="flex gap-2">
          {preset.tags.map(tag => <span key={tag} className="text-[10px] font-bold text-custom-muted uppercase tracking-tighter">#{tag}</span>)}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-black mb-6 text-custom-text uppercase tracking-tighter">{t.reviews.title}</h3>
          <div className="space-y-6">
            {reviews.map(review => (
              <div key={review.id} className="glass p-6 rounded-2xl border-custom-glass hover:border-purple-500/20 transition-all bg-custom-card/50">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-custom-text uppercase tracking-tight">{review.userName}</h4>
                    <p className="text-[10px] text-custom-muted uppercase font-black tracking-widest">{review.date}</p>
                  </div>
                  <div className="flex text-yellow-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-current' : 'fill-none stroke-current'}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    ))}
                  </div>
                </div>
                <p className="text-custom-muted text-sm leading-relaxed font-medium">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="sticky top-32">
          <div className="glass p-8 rounded-[2rem] border-custom-glass bg-custom-card">
            <h3 className="text-xl font-bold mb-6 text-custom-text uppercase tracking-tight">{t.reviews.write}</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-custom-muted uppercase tracking-widest">{t.reviews.rating}</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button 
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      className={`text-2xl transition-all ${newRating >= star ? 'text-yellow-500 scale-110' : 'text-custom-muted/30 hover:text-custom-muted'}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-custom-muted uppercase tracking-widest">{t.reviews.feedback}</label>
                <textarea 
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  rows={4}
                  required
                  placeholder={t.reviews.placeholder}
                  className="w-full bg-custom-surface border border-custom-glass rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-purple-500 text-custom-text"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 rounded-xl premium-gradient text-white font-black text-xs uppercase tracking-[0.2em] shadow-xl hover:scale-105 transition-all"
              >
                {t.reviews.post}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PresetReviews;
