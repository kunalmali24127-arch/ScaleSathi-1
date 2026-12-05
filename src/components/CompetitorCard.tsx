import React from 'react';
import {
  Store,
  MapPin,
  Star,
  ExternalLink,
  AlertTriangle,
  Award,
  Globe,
} from 'lucide-react';
import type { AppLanguage, CompetitorData } from '../../agents/types.js';
import { TRANSLATIONS } from '../../config/translations.js';
import { TrustBadge } from './TrustBadge.js';

interface CompetitorCardProps {
  language: AppLanguage;
  data: CompetitorData;
}

export const CompetitorCard: React.FC<CompetitorCardProps> = ({ language, data }) => {
  const t = TRANSLATIONS[language].dashboard;

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-md flex flex-col justify-between space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-100 text-[#FF7A1A] flex items-center justify-center font-bold">
              <Store className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-black text-[#0F172A] tracking-tight">
              {t.competitorTitle}
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">{t.competitorSubtitle}</p>
        </div>
        <TrustBadge data={data.trustBadge} />
      </div>

      {/* Area Summary Note */}
      {data.areaSummary && (
        <div className="p-3 bg-amber-50/60 border border-amber-200/70 rounded-2xl text-xs text-amber-900 leading-relaxed font-medium">
          <span className="font-bold text-amber-950">Neighborhood Landscape: </span>
          {data.areaSummary}
        </div>
      )}

      {/* 3 Rivals Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.rivals.map((rival, idx) => {
          const hasWebsite =
            rival.website &&
            rival.website.trim().toLowerCase() !== 'data not available' &&
            rival.website.startsWith('http');

          return (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/70 hover:border-slate-300 transition-all flex flex-col justify-between space-y-3"
            >
              {/* Rival Header */}
              <div>
                <div className="flex items-start justify-between gap-1">
                  <h4 className="font-extrabold text-xs sm:text-sm text-[#0F172A] leading-snug">
                    {rival.name}
                  </h4>
                  <span className="inline-flex items-center gap-0.5 text-xs font-bold text-amber-700 bg-amber-100/70 px-1.5 py-0.5 rounded-md shrink-0">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    {rival.rating || '4.0'}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 font-medium">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#FF7A1A]" />
                    {rival.distance}
                  </span>
                  <span>•</span>
                  {hasWebsite ? (
                    <a
                      href={rival.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#FF7A1A] hover:underline flex items-center gap-0.5 font-semibold text-[11px]"
                    >
                      <Globe className="w-3 h-3" /> Link
                    </a>
                  ) : (
                    <span className="text-[11px] text-slate-400 italic">
                      {t.dataNotAvailable}
                    </span>
                  )}
                </div>

                {rival.keyStrengths && (
                  <div className="mt-2 text-[11px] text-slate-600 flex items-center gap-1 font-medium">
                    <Award className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span className="truncate">{rival.keyStrengths}</span>
                  </div>
                )}
              </div>

              {/* Review Complaints (Crucial for Dukandaar to Exploit!) */}
              <div className="pt-2 border-t border-slate-200/60">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3 text-rose-500" />
                  {t.reviewComplaints}
                </span>
                <ul className="space-y-1">
                  {rival.complaints.map((comp, cIdx) => (
                    <li
                      key={cIdx}
                      className="text-xs text-rose-900 bg-rose-50/70 px-2 py-1 rounded-lg border border-rose-100/80 leading-tight"
                    >
                      "{comp}"
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
