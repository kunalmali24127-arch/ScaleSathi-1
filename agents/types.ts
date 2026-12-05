export type AppLanguage = 'en' | 'hi' | 'mr';

export type ConfidenceLevel = 'High' | 'Medium' | 'Low';

export interface TrustBadgeData {
  source: string;
  date: string;
  confidence: ConfidenceLevel;
}

export interface ShopProfile {
  shopName: string;
  cityArea: string;
  shopType: string;
  monthlyRent: number;
  monthlyStaffCost: number;
  purchaseCost: number;
  sellingPriceNow?: number;
  posterImage?: string; // base64 data url or compressed base64
  businessDetails?: string;
  language: AppLanguage;
}

export interface CompetitorRival {
  name: string;
  distance: string;
  website: string;
  rating: number;
  complaints: string[];
  keyStrengths?: string;
}

export interface CompetitorData {
  rivals: CompetitorRival[];
  areaSummary: string;
  trustBadge: TrustBadgeData;
}

export interface PricingCostBreakdown {
  purchaseCost: number;
  rentShare: number;
  staffShare: number;
  marginShare: number;
  marginPercentage: number;
}

export interface PricingData {
  recommendedPrice: number;
  currentMarginPercentage?: number;
  breakdown: PricingCostBreakdown;
  calculationSteps: {
    label: string;
    value: string;
    explanation: string;
  }[];
  competitivePositioning: string;
  trustBadge: TrustBadgeData;
}

export interface MarketingCampaign {
  title: string;
  hook: string;
  channel: string;
  expectedResult: string;
}

export interface PosterReview {
  hasPoster: boolean;
  headlineScore?: number; // 1-10
  offerClarity?: string;
  visualPros?: string[];
  criticalFixes?: string[];
  overallRating?: number;
}

export interface MarketingData {
  offers: MarketingCampaign[];
  posterFeedback: PosterReview;
  whatsappStrategy: string;
  trustBadge: TrustBadgeData;
}

export interface TrendData {
  headline: string;
  whatIsTrending: string[];
  whatToChangeToday: string;
  consumerInsight: string;
  trustBadge: TrustBadgeData;
}

export interface TopAction {
  title: string;
  priority: 'urgent' | 'high' | 'medium';
  impact: string;
  timeframe: string;
}

export interface HealthReportData {
  healthScore: number; // 0-100
  summaryLines: [string, string, string]; // exactly 3 lines
  topActions: TopAction[];
  strengths: string[];
  vulnerabilities: string[];
  trustBadge: TrustBadgeData;
}

export interface FullScaleSathiReport {
  id: string;
  timestamp: string;
  shopProfile: ShopProfile;
  competitors: CompetitorData;
  pricing: PricingData;
  marketing: MarketingData;
  trends: TrendData;
  healthReport: HealthReportData;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'advisor';
  text: string;
  timestamp: string;
}
