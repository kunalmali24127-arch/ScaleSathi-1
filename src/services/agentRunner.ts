import type {
  CompetitorData,
  FullScaleSathiReport,
  HealthReportData,
  MarketingData,
  PricingData,
  ShopProfile,
  TrendData,
} from '../../agents/types.js';
import {
  getCachedReport,
  getDailyCachedTrends,
  saveCachedReport,
  saveDailyCachedTrends,
} from '../../utils/cache.js';

export interface ProgressCallback {
  (stepIndex: number, totalSteps: number, message: string): void;
}

export async function runScaleSathiPipeline(
  profile: ShopProfile,
  onProgress?: ProgressCallback,
  forceRefresh: boolean = false
): Promise<FullScaleSathiReport> {
  // Check localStorage cache first to avoid re-generating
  if (!forceRefresh) {
    const cached = getCachedReport(profile);
    if (cached) {
      if (onProgress) {
        onProgress(5, 5, 'Loaded from instant cache');
      }
      return cached;
    }
  }

  const reportId = 'rep_' + Date.now().toString(36);
  const timestamp = new Date().toISOString();

  // Step 1: Competitors
  onProgress?.(1, 5, 'Finding competitors...');
  const compRes = await fetch('/api/agents/competitor', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(profile),
  });
  if (!compRes.ok) {
    const errJson = await compRes.json().catch(() => ({}));
    throw new Error(errJson.error || 'Failed to analyze competitors');
  }
  const competitorData: CompetitorData = await compRes.json();

  // Step 2: Pricing
  onProgress?.(2, 5, 'Calculating price...');
  const priceRes = await fetch('/api/agents/pricing', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profile, competitorData }),
  });
  if (!priceRes.ok) {
    const errJson = await priceRes.json().catch(() => ({}));
    throw new Error(errJson.error || 'Failed to calculate pricing');
  }
  const pricingData: PricingData = await priceRes.json();

  // Step 3: Marketing
  onProgress?.(3, 5, profile.posterImage ? 'Reviewing your poster...' : 'Crafting marketing campaigns...');
  const mktRes = await fetch('/api/agents/marketing', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ profile, competitorData, pricingData }),
  });
  if (!mktRes.ok) {
    const errJson = await mktRes.json().catch(() => ({}));
    throw new Error(errJson.error || 'Failed to craft marketing offers');
  }
  const marketingData: MarketingData = await mktRes.json();

  // Step 4: Trends (Check daily cache first per prompt rules: "Cache for the day")
  onProgress?.(4, 5, 'Checking trends...');
  let trendData = getDailyCachedTrends(profile.cityArea);
  if (!trendData || forceRefresh) {
    const trendsRes = await fetch('/api/agents/trends', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ profile }),
    });
    if (!trendsRes.ok) {
      const errJson = await trendsRes.json().catch(() => ({}));
      throw new Error(errJson.error || 'Failed to fetch local trends');
    }
    trendData = await trendsRes.json();
    saveDailyCachedTrends(profile.cityArea, trendData!);
  }

  // Step 5: Combined Health Report
  onProgress?.(5, 5, 'Building report...');
  const rptRes = await fetch('/api/agents/report', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      profile,
      competitors: competitorData,
      pricing: pricingData,
      marketing: marketingData,
      trends: trendData,
    }),
  });
  if (!rptRes.ok) {
    const errJson = await rptRes.json().catch(() => ({}));
    throw new Error(errJson.error || 'Failed to build health report');
  }
  const healthReport: HealthReportData = await rptRes.json();

  const fullReport: FullScaleSathiReport = {
    id: reportId,
    timestamp,
    shopProfile: profile,
    competitors: competitorData,
    pricing: pricingData,
    marketing: marketingData,
    trends: trendData!,
    healthReport,
  };

  // Cache report so nothing regenerates
  saveCachedReport(fullReport);

  return fullReport;
}
