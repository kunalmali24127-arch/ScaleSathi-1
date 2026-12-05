import { ai, PRIMARY_MODEL } from './geminiClient.js';
import type { AppLanguage, ChatMessage, FullScaleSathiReport } from './types.js';

export async function runAdvisorChat(
  userMessage: string,
  history: ChatMessage[],
  report: FullScaleSathiReport,
  language: AppLanguage
): Promise<string> {
  // Token saving: enforce strict last 6 messages window
  const recentHistory = (history || []).slice(-6);

  const langDirective = language === 'hi'
    ? 'Reply in authentic Hindi / Hinglish as a seasoned Indian business mentor (e.g. "सीधा जवाब है: नहीं। उधार देने से आपका कैश फ्लो खत्म हो जाएगा...").'
    : language === 'mr'
    ? 'Reply in authentic Marathi or Marathi-English as a seasoned Indian retail advisor (e.g. "सरळ उत्तर आहे: नाही. उधारी दिल्याने तुमचे भांडवल अडकून पडेल...").'
    : 'Reply in direct, pragmatic Indian retail business English.';

  const systemInstruction = `You are the ScaleSathi Senior Retail Advisor—a veteran Indian business mentor who has built profitable dukans for 25 years.
Your Persona:
- Blunt, honest, direct, zero corporate fluff.
- If an idea is dumb, unprofitable, or risky (e.g. indiscriminate Udhaar/credit, racing Zepto/Blinkit to the bottom on price, over-hiring staff, borrowing high-interest informal loans), say "NO" immediately and explain the exact mathematical and operational reason.
- Keep answers tight: 2 to 4 punchy sentences maximum. No long essays.
- You care passionately about the owner making real profit at the end of the month.
${langDirective}

Shop Context:
- Shop Name: "${report.shopProfile.shopName}" (${report.shopProfile.shopType}) in ${report.shopProfile.cityArea}
- Wholesale Purchase Cost: ₹${report.shopProfile.purchaseCost}
- Monthly Rent: ₹${report.shopProfile.monthlyRent} | Staff Cost: ₹${report.shopProfile.monthlyStaffCost}
- Recommended Price: ₹${report.pricing.recommendedPrice} (Target Margin: ${report.pricing.breakdown.marginPercentage}%)
- Health Score: ${report.healthReport.healthScore}/100
- Competitors: ${report.competitors.rivals.map((r) => `${r.name} (${r.distance})`).join(', ')}
- Competitor review complaints: ${report.competitors.rivals.flatMap((r) => r.complaints).slice(0, 3).join('; ')}
- Today's Trend: ${report.trends.headline}`;

  // Format recent chat turns
  const formattedContents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];

  for (const msg of recentHistory) {
    formattedContents.push({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }],
    });
  }

  // Add the current prompt
  formattedContents.push({
    role: 'user',
    parts: [{ text: userMessage }],
  });

  try {
    const res = await ai.models.generateContent({
      model: PRIMARY_MODEL,
      contents: formattedContents,
      config: {
        systemInstruction,
      },
    });

    return res.text?.trim() || (language === 'hi'
      ? 'स्पष्ट बात: पहले अपनी लागत निकालिए, फिर फैसला लीजिए।'
      : language === 'mr'
      ? 'स्पष्ट सांगतो: आधी आपला नफा सुरक्षित करा, मग निर्णय घ्या.'
      : 'Straight talk: Secure your unit margin first before making any rash moves.');
  } catch (err) {
    console.warn('Advisor chat generation error:', err);
    return language === 'hi'
      ? 'सीधा जवाब: नुकसान का सौदा मत करो। अपने ₹' + report.pricing.recommendedPrice + ' के भाव पर टिके रहो।'
      : language === 'mr'
      ? 'सरळ सल्ला: तोट्याचा धंदा करू नका. आपल्या ₹' + report.pricing.recommendedPrice + ' दरावर ठाम राहा.'
      : `Blunt answer: Do not enter a price war. Stand firm on your ₹${report.pricing.recommendedPrice} pricing to protect your margin.`;
  }
}
