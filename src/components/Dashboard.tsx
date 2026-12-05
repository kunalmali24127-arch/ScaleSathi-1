import React from 'react';
import {
  Store,
  MapPin,
  RefreshCw,
  Share2,
  Calendar,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';
import type { AppLanguage, FullScaleSathiReport } from '../../agents/types.js';
import { HealthScoreGauge } from './HealthScoreGauge.js';
import { CompetitorCard } from './CompetitorCard.js';
import { PricingCard } from './PricingCard.js';
import { MarketingCard } from './MarketingCard.js';
import { TrendsCard } from './TrendsCard.js';
import { AdvisorChat } from './AdvisorChat.js';
import { TRANSLATIONS } from '../../config/translations.js';

interface DashboardProps {
  language: AppLanguage;
  report: FullScaleSathiReport;
  onNewReport: () => void;
  onRefreshData: () => void;
  isRefreshing: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({
  language,
  report,
  onNewReport,
  onRefreshData,
  isRefreshing,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <div className="w-full max-w-7xl mx-auto py-6 sm:py-8 px-4 sm:px-6 space-y-6 sm:space-y-8">
      {/* Top Profile Summary Bar */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <button
            onClick={onNewReport}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all"
            title="Back to Form"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
                {report.shopProfile.shopName}
              </h1>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-[#FF7A1A]">
                {report.shopProfile.shopType.split('/')[0]}
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 font-medium">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#FF7A1A]" />
                {report.shopProfile.cityArea}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                {new Date(report.timestamp).toLocaleDateString([], {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onRefreshData}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? 'Re-auditing...' : 'Refresh Intel'}</span>
          </button>
          <button
            onClick={onNewReport}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FF7A1A] hover:bg-[#E66607] text-white text-xs font-bold shadow-sm shadow-[#FF7A1A]/30 transition-all cursor-pointer"
          >
            <span>{t.newReport}</span>
          </button>
        </div>
      </div>

      {/* 1. Business Health Report Gauge */}
      <HealthScoreGauge language={language} data={report.healthReport} />

      {/* 2. Competitor Insights */}
      <CompetitorCard language={language} data={report.competitors} />

      {/* 3. Pricing Suggestion */}
      <PricingCard
        language={language}
        data={report.pricing}
        currentPriceNow={report.shopProfile.sellingPriceNow}
      />

      {/* 4. Marketing Ideas & Poster Feedback */}
      <MarketingCard
        language={language}
        data={report.marketing}
        posterImagePreview={report.shopProfile.posterImage}
      />

      {/* 5. Today's Local Trends */}
      <TrendsCard language={language} data={report.trends} />

      {/* Floating and Integrated Blunt Advisor Chat */}
      <AdvisorChat language={language} report={report} />
    </div>
  );
};
