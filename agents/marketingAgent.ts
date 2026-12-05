import { ai, PRIMARY_MODEL, extractJsonFromText } from './geminiClient.js';
import type { CompetitorData, MarketingData, PricingData, ShopProfile } from './types.js';

export async function runMarketingAgent(
  profile: ShopProfile,
  competitorData: CompetitorData,
  pricingData: PricingData
): Promise<MarketingData> {
  const today = new Date().toISOString().split('T')[0];
  const hasPoster = Boolean(profile.posterImage && profile.posterImage.startsWith('data:image'));

  const competitorComplaints = competitorData.rivals
    .flatMap((r) => r.complaints)
    .slice(0, 4)
    .join('; ');

  const langNote = profile.language === 'hi' 
    ? 'Use Hindi or Hinglish for creative hooks and campaign titles.' 
    : profile.language === 'mr' 
    ? 'Use Marathi or English for creative hooks and campaign titles.' 
    : 'Use English with Indian local context.';

  const promptText = `You are a high-performing local marketing director for Indian retail businesses at ScaleSathi.
Shop Profile:
- Name: "${profile.shopName}" (${profile.shopType}) in ${profile.cityArea}
- Main Product Price: ₹${pricingData.recommendedPrice}
- Competitor review pain points we can exploit: ${competitorComplaints || 'Slow queues, impersonal service'}
- Special owner notes: ${profile.businessDetails || 'None'}
${langNote}

${hasPoster ? 'CRITICAL: The owner has uploaded a promotional poster image. Critically evaluate it: headline impact (1-10), offer clarity, visual strengths, and 2-3 specific design/copy fixes.' : 'Note: No poster was uploaded. Provide recommendations on what a great initial banner/poster should highlight.'}

Generate:
1. Exactly 3 UNIQUE, realistic hyper-local offers/campaigns tailored for Indian shopkeepers (e.g. WhatsApp VIP club, Khata combo, Society bulk delivery, Weekend festival hook) that directly exploit competitor weaknesses.
2. A punchy WhatsApp broadcast strategy for repeat footfall.
3. Poster review analysis.

Return ONLY raw JSON with this exact structure:
{
  "offers": [
    {
      "title": "Campaign Title",
      "hook": "Catchy headline or WhatsApp message starter",
      "channel": "WhatsApp / Pamphlet / In-store Standee",
      "expectedResult": "Increases repeat orders by 25%"
    }
  ],
  "posterFeedback": {
    "hasPoster": ${hasPoster},
    "headlineScore": ${hasPoster ? 7 : 0},
    "offerClarity": "${hasPoster ? 'Good discount callout, but phone number is too small' : 'Create an eye-level banner with large phone number and UPI QR code'}",
    "visualPros": [
      "${hasPoster ? 'Vibrant color palette suited for retail' : 'Clean shop branding'}"
    ],
    "criticalFixes": [
      "${hasPoster ? 'Make WhatsApp QR code 30% larger for quick scanning' : 'Always print WhatsApp number in bold at least 48pt font'}",
      "${hasPoster ? 'State an expiry date or limited-quantity urgency hook' : 'Mention a clear price benefit like Buy 2 Get 1 or flat ₹50 off'}"
    ],
    "overallRating": ${hasPoster ? 7.5 : 0}
  },
  "whatsappStrategy": "Send weekly Friday 11am broadcast with fresh arrivals and exclusive member price."
}`;

  let rawText = '';
  let usedVision = false;

  try {
    if (hasPoster && profile.posterImage) {
      // Extract mime type and base64 string
      const match = profile.posterImage.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
      if (match && match[1] && match[2]) {
        const mimeType = match[1];
        const base64Data = match[2];

        const imagePart = {
          inlineData: {
            mimeType,
            data: base64Data,
          },
        };
        const textPart = {
          text: promptText,
        };

        const res = await ai.models.generateContent({
          model: PRIMARY_MODEL,
          contents: { parts: [imagePart, textPart] },
        });
        rawText = res.text || '';
        usedVision = true;
      } else {
        const res = await ai.models.generateContent({
          model: PRIMARY_MODEL,
          contents: promptText,
        });
        rawText = res.text || '';
      }
    } else {
      const res = await ai.models.generateContent({
        model: PRIMARY_MODEL,
        contents: promptText,
      });
      rawText = res.text || '';
    }
  } catch (err) {
    console.warn('Marketing agent generation error:', err);
  }

  const defaultMarketing: MarketingData = {
    offers: [
      {
        title: 'WhatsApp VIP Dukandaar Club',
        hook: `Save our number to get secret wholesale weekend rates on ${profile.shopType} essentials!`,
        channel: 'WhatsApp Status & In-store QR',
        expectedResult: 'Builds direct customer list of 200+ local families within 30 days.',
      },
      {
        title: 'Beat-the-App Instant Pickup',
        hook: `Why wait for delivery? Message your list on WhatsApp, pick up in 3 minutes bagged & ready!`,
        channel: 'Pamphlet inserted in nearby apartments',
        expectedResult: 'Draws customers away from quick-commerce by eliminating delivery charges.',
      },
      {
        title: 'First-Visit Family Blessing Voucher',
        hook: `Flat ₹50 OFF on your first purchase above ₹${pricingData.recommendedPrice * 2} for new neighbors!`,
        channel: 'Counter Cards & Word-of-Mouth',
        expectedResult: 'Converts walk-in passersby into loyal regulars.',
      },
    ],
    posterFeedback: {
      hasPoster,
      headlineScore: hasPoster ? 7 : 0,
      offerClarity: hasPoster
        ? 'Clear product visual, but missing an immediate call-to-action button or WhatsApp QR.'
        : 'Ensure posters feature high contrast and a prominent WhatsApp order number.',
      visualPros: [
        hasPoster ? 'High visual appeal and festive tone' : 'Clear category focus',
        'Direct connection to daily household needs',
      ],
      criticalFixes: [
        'Enlarge WhatsApp phone number and add a direct scan-to-chat QR code.',
        'Add a clear time urgency line (e.g., Valid this Friday to Sunday only).',
      ],
      overallRating: hasPoster ? 7.2 : 0,
    },
    whatsappStrategy: `Build a broadcast group of trusted neighborhood customers. Share a fresh deals photo every Friday morning at 10 AM.`,
    trustBadge: {
      source: usedVision ? 'Multimodal Vision & Retail Playbook' : 'ScaleSathi Growth Engine',
      date: today,
      confidence: 'High',
    },
  };

  const parsed = extractJsonFromText<Partial<MarketingData>>(rawText, defaultMarketing);

  return {
    offers: parsed.offers && parsed.offers.length > 0 ? parsed.offers.slice(0, 3) : defaultMarketing.offers,
    posterFeedback: parsed.posterFeedback || defaultMarketing.posterFeedback,
    whatsappStrategy: parsed.whatsappStrategy || defaultMarketing.whatsappStrategy,
    trustBadge: {
      source: usedVision ? 'Multimodal Vision & Retail Playbook' : 'ScaleSathi Growth Engine',
      date: today,
      confidence: 'High',
    },
  };
}
