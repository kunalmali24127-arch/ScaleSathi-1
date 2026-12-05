import React from 'react';
import {
  Megaphone,
  Sparkles,
  Smartphone,
  Eye,
  CheckCircle,
  AlertCircle,
  Image as ImageIcon,
} from 'lucide-react';
import type { AppLanguage, MarketingData } from '../../agents/types.js';
import { TRANSLATIONS } from '../../config/translations.js';
import { TrustBadge } from './TrustBadge.js';

interface MarketingCardProps {
  language: AppLanguage;
  data: MarketingData;
  posterImagePreview?: string;
}

export const MarketingCard: React.FC<MarketingCardProps> = ({
  language,
  data,
  posterImagePreview,
}) => {
  const t = TRANSLATIONS[language].dashboard;

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-md flex flex-col justify-between space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-100 text-[#FF7A1A] flex items-center justify-center font-bold">
              <Megaphone className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-black text-[#0F172A] tracking-tight">
              {t.marketingTitle}
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">{t.marketingSubtitle}</p>
        </div>
        <TrustBadge data={data.trustBadge} />
      </div>

      {/* 3 Unique Local Offers/Campaigns */}
      <div className="space-y-3">
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
          3 Unique Exploitative Campaigns
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.offers.map((offer, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/70 hover:border-[#FF7A1A] transition-all flex flex-col justify-between space-y-2.5"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-orange-100 text-[#FF7A1A]">
                  {offer.channel}
                </span>
                <h4 className="font-extrabold text-xs sm:text-sm text-[#0F172A] mt-2 leading-snug">
                  {offer.title}
                </h4>
                <p className="text-xs text-slate-600 mt-1 italic font-medium">
                  "{offer.hook}"
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/60 text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>{offer.expectedResult}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WhatsApp Playbook Card */}
      {data.whatsappStrategy && (
        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/70 flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-emerald-950 uppercase tracking-wide">
              {t.whatsappPlaybook}
            </h4>
            <p className="text-xs text-emerald-900 mt-0.5 leading-relaxed font-medium">
              {data.whatsappStrategy}
            </p>
          </div>
        </div>
      )}

      {/* Poster Vision Feedback Section */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-[#FF7A1A]" />
            <h4 className="text-xs sm:text-sm font-bold text-[#0F172A]">
              {t.posterFeedbackTitle}
            </h4>
          </div>
          {data.posterFeedback.hasPoster && (
            <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-slate-900 text-white">
              Score: {data.posterFeedback.overallRating || '7.5'}/10
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
          {/* Thumbnail preview if exists */}
          {posterImagePreview && (
            <div className="sm:col-span-3 rounded-xl overflow-hidden border border-slate-200 bg-slate-900 max-h-32 flex items-center justify-center">
              <img
                src={posterImagePreview}
                alt="Uploaded poster"
                className="object-contain max-h-32 w-full"
              />
            </div>
          )}

          <div className={posterImagePreview ? 'sm:col-span-9 space-y-2' : 'sm:col-span-12 space-y-2'}>
            <p className="text-xs text-slate-700 leading-relaxed font-medium">
              {data.posterFeedback.offerClarity}
            </p>

            {data.posterFeedback.criticalFixes && data.posterFeedback.criticalFixes.length > 0 && (
              <div className="space-y-1 pt-1">
                <span className="text-[10px] uppercase font-bold text-rose-600 block">
                  Critical Design & Copy Fixes:
                </span>
                {data.posterFeedback.criticalFixes.map((fix, fIdx) => (
                  <div key={fIdx} className="text-xs text-slate-600 flex items-start gap-1.5">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>{fix}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
