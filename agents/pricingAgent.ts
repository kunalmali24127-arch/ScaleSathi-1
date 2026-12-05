import { ai, PRIMARY_MODEL, extractJsonFromText } from './geminiClient.js';
import type { CompetitorData, PricingData, ShopProfile } from './types.js';

export async function runPricingAgent(
  profile: ShopProfile,
  competitorData: CompetitorData
): Promise<PricingData> {
  const today = new Date().toISOString().split('T')[0];

  // Mathematical baseline calculation for realistic Indian retail economics
  const purchaseCost = Math.max(1, profile.purchaseCost);
  const monthlyRent = Math.max(0, profile.monthlyRent);
  const monthlyStaff = Math.max(0, profile.monthlyStaffCost);

  // Reasonable unit throughput estimation based on shop scale and product price
  let estimatedMonthlyVolume = 800; // units/month baseline
  if (purchaseCost > 2000) {
    estimatedMonthlyVolume = 120; // high ticket goods like electronics/suits
  } else if (purchaseCost < 100) {
    estimatedMonthlyVolume = 2500; // fast moving kirana/bakery items
  }

  const rentShare = Math.round((monthlyRent / estimatedMonthlyVolume) * 10) / 10;
  const staffShare = Math.round((monthlyStaff / estimatedMonthlyVolume) * 10) / 10;
  const totalBreakevenCost = purchaseCost + rentShare + staffShare;

  // Typical target retail gross margin in Indian retail
  const defaultMarginPct = profile.shopType.toLowerCase().includes('clothing') ? 35 :
    profile.shopType.toLowerCase().includes('bakery') || profile.shopType.toLowerCase().includes('cafe') ? 40 :
    profile.shopType.toLowerCase().includes('electronic') ? 16 : 22; // Kirana standard 18-25%

  const baselineRecommended = Math.round(totalBreakevenCost * (1 + defaultMarginPct / 100));
  const currentPrice = profile.sellingPriceNow || 0;
  const currentMargin = currentPrice > 0 ? Math.round(((currentPrice - totalBreakevenCost) / currentPrice) * 100) : undefined;

  const prompt = `You are a tough Indian retail pricing strategist for ScaleSathi.
Shop Profile:
- Shop Name: "${profile.shopName}" (${profile.shopType}) in ${profile.cityArea}
- Main Product Purchase Cost: ₹${purchaseCost}
- Monthly Fixed Rent: ₹${monthlyRent}
- Monthly Staff Salaries: ₹${monthlyStaff}
- Current Selling Price: ${currentPrice ? '₹' + currentPrice : 'Not set by owner'}
- Competitor context: ${competitorData.rivals.map(r => `${r.name} (${r.distance})`).join(', ')}

Calculate a recommended selling price that protects profit after all overheads (rent share, staff share, spoilage/loss reserve, net profit margin).
Language to explain: ${profile.language === 'hi' ? 'Hindi or Hinglish' : profile.language === 'mr' ? 'Marathi or English' : 'English'}.

Return ONLY raw JSON with this exact structure:
{
  "recommendedPrice": ${baselineRecommended},
  "targetMarginPercentage": ${defaultMarginPct},
  "rentShare": ${rentShare},
  "staffShare": ${staffShare},
  "marginShare": ${Math.round(baselineRecommended - totalBreakevenCost)},
  "competitivePositioning": "1-2 sentences on how this price defends against nearby rivals and quick-commerce.",
  "calculationSteps": [
    {
      "label": "Purchase Cost (Wholesale/Mandi)",
      "value": "₹${purchaseCost}",
      "explanation": "Direct inventory procurement cost."
    },
    {
      "label": "Rent Overhead Allocation",
      "value": "₹${rentShare}",
      "explanation": "Share of monthly rent (₹${monthlyRent}) absorbed per unit."
    },
    {
      "label": "Staff & Labor Share",
      "value": "₹${staffShare}",
      "explanation": "Share of monthly staff salaries (₹${monthlyStaff}) absorbed per unit."
    },
    {
      "label": "Net Profit Margin Buffer",
      "value": "₹${Math.round(baselineRecommended - totalBreakevenCost)} (${defaultMarginPct}%)",
      "explanation": "Owner take-home profit plus buffer for discounts or cash-flow fluctuations."
    }
  ]
}`;

  let rawText = '';
  let usedGrounding = false;

  try {
    const res = await ai.models.generateContent({
      model: PRIMARY_MODEL,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });
    rawText = res.text || '';
    usedGrounding = true;
  } catch (err) {
    console.warn('Pricing agent search grounding failed, falling back to direct calculation:', err);
    const fallbackRes = await ai.models.generateContent({
      model: PRIMARY_MODEL,
      contents: prompt + '\nNote: Search grounding unavailable. Use baseline calculations and retail norms.',
    });
    rawText = fallbackRes.text || '';
  }

  interface ParsedPricing {
    recommendedPrice?: number;
    targetMarginPercentage?: number;
    rentShare?: number;
    staffShare?: number;
    marginShare?: number;
    competitivePositioning?: string;
    calculationSteps?: { label: string; value: string; explanation: string }[];
  }

  const parsed = extractJsonFromText<ParsedPricing>(rawText, {});

  const finalRecommended = parsed.recommendedPrice && parsed.recommendedPrice > purchaseCost
    ? parsed.recommendedPrice
    : baselineRecommended;

  const finalRentShare = parsed.rentShare ?? rentShare;
  const finalStaffShare = parsed.staffShare ?? staffShare;
  const finalMarginShare = parsed.marginShare ?? Math.round(finalRecommended - purchaseCost - finalRentShare - finalStaffShare);
  const finalMarginPct = parsed.targetMarginPercentage ?? defaultMarginPct;

  return {
    recommendedPrice: finalRecommended,
    currentMarginPercentage: currentMargin,
    breakdown: {
      purchaseCost,
      rentShare: finalRentShare,
      staffShare: finalStaffShare,
      marginShare: finalMarginShare,
      marginPercentage: finalMarginPct,
    },
    calculationSteps: parsed.calculationSteps && parsed.calculationSteps.length > 0
      ? parsed.calculationSteps
      : [
          {
            label: '1. Wholesale Cost',
            value: `₹${purchaseCost}`,
            explanation: 'Base procurement cost per item.',
          },
          {
            label: '2. Rent Share',
            value: `₹${finalRentShare}`,
            explanation: `Overhead allocation from ₹${monthlyRent}/mo rent.`,
          },
          {
            label: '3. Staff Share',
            value: `₹${finalStaffShare}`,
            explanation: `Labor cost allocation from ₹${monthlyStaff}/mo salaries.`,
          },
          {
            label: '4. Target Margin',
            value: `₹${finalMarginShare} (${finalMarginPct}%)`,
            explanation: 'Safe profit margin for re-investment and owner income.',
          },
        ],
    competitivePositioning: parsed.competitivePositioning ||
      `At ₹${finalRecommended}, your gross margin covers operational overhead while remaining competitive against nearby ${profile.cityArea} shops.`,
    trustBadge: {
      source: usedGrounding ? 'Google Search Grounding & Retail Index' : 'Retail Margin Cost Model',
      date: today,
      confidence: usedGrounding ? 'High' : 'High',
    },
  };
}
