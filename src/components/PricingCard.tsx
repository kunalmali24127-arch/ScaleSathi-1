import React from 'react';
import {
  Calculator,
  TrendingUp,
  Percent,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import type { AppLanguage, PricingData } from '../../agents/types.js';
import { TRANSLATIONS } from '../../config/translations.js';
import { formatCurrency, formatPercent } from '../../utils/formatters.js';
import { TrustBadge } from './TrustBadge.js';

interface PricingCardProps {
  language: AppLanguage;
  data: PricingData;
  currentPriceNow?: number;
}

export const PricingCard: React.FC<PricingCardProps> = ({
  language,
  data,
  currentPriceNow,
}) => {
  const t = TRANSLATIONS[language].dashboard;

  const currentPrice = currentPriceNow || 0;
  const isUnderpricing =
    currentPrice > 0 && currentPrice < data.recommendedPrice;

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-7 border border-slate-200/80 shadow-md flex flex-col justify-between space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-100 text-[#FF7A1A] flex items-center justify-center font-bold">
              <Calculator className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-black text-[#0F172A] tracking-tight">
              {t.pricingTitle}
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">{t.pricingSubtitle}</p>
        </div>
        <TrustBadge data={data.trustBadge} />
      </div>

      {/* Recommended Price Hero Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-gradient-to-r from-orange-50/70 via-amber-50/40 to-slate-50 rounded-2xl p-4 sm:p-5 border border-orange-200/60">
        <div className="sm:col-span-6 flex flex-col justify-center">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            {t.recommendedPriceLabel}
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl sm:text-4xl font-black text-[#FF7A1A] tracking-tight">
              {formatCurrency(data.recommendedPrice)}
            </span>
            <span className="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
              {formatPercent(data.breakdown.marginPercentage)} Target Margin
            </span>
          </div>
          <p className="text-xs text-slate-600 mt-2 font-medium">
            {data.competitivePositioning}
          </p>
        </div>

        {/* Current price benchmark comparison */}
        <div className="sm:col-span-6 flex flex-col justify-center border-t sm:border-t-0 sm:border-l border-slate-200/80 pt-3 sm:pt-0 sm:pl-5 space-y-2">
          {currentPrice > 0 ? (
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-500">
                  {t.currentPriceLabel}:
                </span>
                <span className="font-black text-sm text-[#0F172A]">
                  {formatCurrency(currentPrice)}
                </span>
              </div>
              {isUnderpricing ? (
                <div className="mt-1 p-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-start gap-1.5">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>
                    You are underpricing by {formatCurrency(data.recommendedPrice - currentPrice)}! Fixed overheads are eating your pocket.
                  </span>
                </div>
              ) : (
                <div className="mt-1 p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Current price absorbs rent overhead well.</span>
                </div>
              )}
            </div>
          ) : (
            <div className="text-xs text-slate-500">
              Benchmark based on standard Indian retail overhead absorption formulas.
            </div>
          )}
        </div>
      </div>

      {/* Step-by-Step Calculation Breakdown Table */}
      <div>
        <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1">
          <Percent className="w-3.5 h-3.5 text-[#FF7A1A]" />
          Step-by-Step Cost Allocation (Unit Economics)
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                <th className="py-2.5 px-3">Cost Component</th>
                <th className="py-2.5 px-3">Per Unit Share</th>
                <th className="py-2.5 px-3">Explanation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.calculationSteps.map((step, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 px-3 font-bold text-[#0F172A] whitespace-nowrap">
                    {step.label}
                  </td>
                  <td className="py-3 px-3 font-extrabold text-[#FF7A1A] whitespace-nowrap">
                    {step.value}
                  </td>
                  <td className="py-3 px-3 text-slate-500">
                    {step.explanation}
                  </td>
                </tr>
              ))}
              <tr className="bg-orange-50/60 font-extrabold border-t-2 border-[#FF7A1A]/30">
                <td className="py-3 px-3 text-[#0F172A]">
                  Final Recommended Retail Price
                </td>
                <td className="py-3 px-3 text-[#FF7A1A] text-sm font-black">
                  {formatCurrency(data.recommendedPrice)}
                </td>
                <td className="py-3 px-3 text-slate-700">
                  Total breakeven cost + safe take-home profit margin.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
