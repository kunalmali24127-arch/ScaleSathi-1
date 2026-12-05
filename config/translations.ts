import type { AppLanguage } from '../agents/types.js';

export const TRANSLATIONS: Record<AppLanguage, {
  appName: string;
  tagline: string;
  newReport: string;
  trustFooter: string;
  resetApp: string;
  clearMyData: string;
  replayTour: string;
  resetModal: {
    message: string;
    cancel: string;
    confirm: string;
    toast: string;
    clearDataToast: string;
  };
  walkthrough: {
    skip: string;
    back: string;
    next: string;
    getStarted: string;
    slides: {
      title: string;
      description: string;
    }[];
  };
  form: {
    title: string;
    subtitle: string;
    quickPresets: string;
    orCustom: string;
    shopNameLabel: string;
    shopNamePlaceholder: string;
    cityAreaLabel: string;
    cityAreaPlaceholder: string;
    shopTypeLabel: string;
    rentLabel: string;
    rentPlaceholder: string;
    staffLabel: string;
    staffPlaceholder: string;
    purchaseCostLabel: string;
    purchaseCostPlaceholder: string;
    sellingPriceLabel: string;
    sellingPricePlaceholder: string;
    posterLabel: string;
    posterHint: string;
    posterUploadBtn: string;
    posterRemoveBtn: string;
    businessDetailsLabel: string;
    businessDetailsPlaceholder: string;
    generateBtn: string;
    generatingBtn: string;
    validationError: string;
  };
  loading: {
    title: string;
    subtitle: string;
    steps: {
      competitors: string;
      pricing: string;
      marketing: string;
      trends: string;
      report: string;
    };
  };
  dashboard: {
    healthScoreTitle: string;
    scoreSubtitle: string;
    topActionsTitle: string;
    competitorTitle: string;
    competitorSubtitle: string;
    pricingTitle: string;
    pricingSubtitle: string;
    marketingTitle: string;
    marketingSubtitle: string;
    trendsTitle: string;
    trendsSubtitle: string;
    advisorTitle: string;
    advisorSubtitle: string;
    dataNotAvailable: string;
    retryBtn: string;
    actionsHeading: string;
    reviewComplaints: string;
    recommendedPriceLabel: string;
    currentPriceLabel: string;
    marginLabel: string;
    posterFeedbackTitle: string;
    whatsappPlaybook: string;
    whatIsTrending: string;
    actionToday: string;
    openChatBtn: string;
    closeChatBtn: string;
    chatPlaceholder: string;
    chatSendBtn: string;
    chatDisclaimer: string;
  };
}> = {
  en: {
    appName: 'ScaleSathi',
    tagline: 'AI Growth Advisor for Local Retail',
    newReport: 'New Report',
    trustFooter: 'AI advice, verify before big decisions.',
    resetApp: 'Reset app',
    clearMyData: 'Clear my data',
    replayTour: 'Replay tour',
    resetModal: {
      message: 'Reset everything? This clears your reports, cached results, chat and settings, and restarts the app as new.',
      cancel: 'Cancel',
      confirm: 'Yes, reset',
      toast: 'App reset. Starting fresh.',
      clearDataToast: 'Saved reports and chat cleared.',
    },
    walkthrough: {
      skip: 'Skip',
      back: 'Back',
      next: 'Next',
      getStarted: 'Get started',
      slides: [
        {
          title: 'Welcome to ScaleSathi',
          description: 'Your free AI growth advisor for new shops.',
        },
        {
          title: 'Enter your shop details',
          description: 'Add shop name, location, costs and an optional poster.',
        },
        {
          title: 'AI agents get to work',
          description: 'Agents find competitors, suggest prices, review your poster and check local trends in about 2 minutes.',
        },
        {
          title: 'Get your Business Health Report',
          description: 'See your score, competitor insights, pricing steps, marketing ideas and daily trends. Every claim shows its source and confidence.',
        },
        {
          title: 'Ask the advisor',
          description: 'Chat in English, Hindi or Marathi. Expect honest advice, even when the answer is no.',
        },
      ],
    },
    form: {
      title: 'Audit Your Shop in 60 Seconds',
      subtitle: 'Enter your basic costs to generate realistic pricing, competitor counter-moves, and a health score.',
      quickPresets: 'Or test with a sample Indian shop:',
      orCustom: 'Enter your shop details',
      shopNameLabel: 'Shop Name',
      shopNamePlaceholder: 'e.g. Laxmi Kirana & General Store',
      cityAreaLabel: 'City & Neighborhood / Area',
      cityAreaPlaceholder: 'e.g. Kothrud, Pune or Dadar West, Mumbai',
      shopTypeLabel: 'Business Category',
      rentLabel: 'Monthly Shop Rent (₹)',
      rentPlaceholder: 'e.g. 25000',
      staffLabel: 'Monthly Staff & Helper Cost (₹)',
      staffPlaceholder: 'e.g. 15000 (0 if self-operated)',
      purchaseCostLabel: 'Purchase / Wholesale Cost of Main Item (₹)',
      purchaseCostPlaceholder: 'e.g. 80',
      sellingPriceLabel: 'Current Selling Price (₹, Optional)',
      sellingPricePlaceholder: 'e.g. 100',
      posterLabel: 'Storefront or Promo Poster (Optional)',
      posterHint: 'Upload your flyer, banner or shelf poster to get design & offer critique',
      posterUploadBtn: 'Choose Poster Image',
      posterRemoveBtn: 'Remove Poster',
      businessDetailsLabel: 'Special Notes or Challenges (Optional)',
      businessDetailsPlaceholder: 'e.g. Facing 10-minute delivery apps, want to start WhatsApp delivery for local societies...',
      generateBtn: 'Generate My Report',
      generatingBtn: 'Running ScaleSathi Agents...',
      validationError: 'Please fill in shop name, location, and purchase cost.',
    },
    loading: {
      title: 'Synthesizing Your Shop Intelligence',
      subtitle: 'Five specialized Gemini agents are gathering neighborhood data and calculating economics.',
      steps: {
        competitors: 'Scanning local rivals & customer review complaints...',
        pricing: 'Calculating rent & staff cost allocation + safe retail margin...',
        marketing: 'Auditing poster visuals & crafting hyper-local campaigns...',
        trends: 'Checking today’s shopping micro-trends & consumer habits...',
        report: 'Synthesizing Business Health Report & circular score...',
      },
    },
    dashboard: {
      healthScoreTitle: 'Business Health Score',
      scoreSubtitle: 'Synthesized audit across margin safety, rent burden, and local rivalry.',
      topActionsTitle: 'Top 3 High-Yield Actions',
      competitorTitle: 'Competitor Intelligence',
      competitorSubtitle: 'Real local rivals, review complaints, and vulnerabilities to exploit.',
      pricingTitle: 'Scientific Pricing Engine',
      pricingSubtitle: 'Step-by-step overhead absorption to guarantee true profit.',
      marketingTitle: 'Hyper-Local Marketing & Poster Audit',
      marketingSubtitle: 'Unique campaigns to bring back neighborhood shoppers.',
      trendsTitle: 'Today’s Local Retail Trends',
      trendsSubtitle: 'Daily consumer demand shifts in your area.',
      advisorTitle: 'ScaleSathi Senior Advisor',
      advisorSubtitle: 'Blunt expert mentor. Ask anything about cash flow, credit, or expansion.',
      dataNotAvailable: 'Data not available',
      retryBtn: 'Retry Analysis',
      actionsHeading: 'Priority Action Steps',
      reviewComplaints: 'Common Customer Complaints in Reviews:',
      recommendedPriceLabel: 'Recommended Selling Price',
      currentPriceLabel: 'Your Current Price',
      marginLabel: 'Target Margin',
      posterFeedbackTitle: 'Poster Design & Offer Critique',
      whatsappPlaybook: 'WhatsApp Retention Strategy',
      whatIsTrending: 'What Is Trending Right Now',
      actionToday: 'What to Change Today',
      openChatBtn: 'Ask Advisor',
      closeChatBtn: 'Minimize Chat',
      chatPlaceholder: 'Ask about discounts, rent, Udhaar, staff...',
      chatSendBtn: 'Ask Advisor',
      chatDisclaimer: 'Answers with blunt retail math based on your numbers.',
    },
  },
  hi: {
    appName: 'ScaleSathi',
    tagline: 'दुकानदारों के लिए AI ग्रोथ एडवाइजर',
    newReport: 'नई रिपोर्ट बनाएं',
    trustFooter: 'AI सलाह, बड़े फैसले लेने से पहले जांच जरूर करें।',
    resetApp: 'ऐप रीसेट करें',
    clearMyData: 'मेरा डेटा हटाएं',
    replayTour: 'टूर फिर से देखें',
    resetModal: {
      message: 'सब कुछ रीसेट करें? इससे आपकी रिपोर्ट, कैश डेटा, चैट और सेटिंग्स हट जाएंगी और ऐप नए सिरे से शुरू होगा।',
      cancel: 'रद्द करें',
      confirm: 'हाँ, रीसेट करें',
      toast: 'ऐप रीसेट हो गया। नए सिरे से शुरुआत करें।',
      clearDataToast: 'सेव की गई रिपोर्ट और चैट हटा दी गई है।',
    },
    walkthrough: {
      skip: 'स्किप करें',
      back: 'पीछे',
      next: 'आगे',
      getStarted: 'शुरू करें',
      slides: [
        {
          title: 'ScaleSathi में आपका स्वागत है',
          description: 'नई दुकानों के लिए आपका मुफ्त AI ग्रोथ एडवाइजर।',
        },
        {
          title: 'अपनी दुकान का विवरण दर्ज करें',
          description: 'दुकान का नाम, इलाका, खर्चे और चाहें तो पोस्टर जोड़ें।',
        },
        {
          title: 'AI एजेंट्स काम शुरू करते हैं',
          description: 'लगभग 2 मिनट में एजेंट्स प्रतिस्पर्धी ढूंढते हैं, सही दाम सुझाते हैं, पोस्टर जांचते हैं और स्थानीय ट्रेंड देखते हैं।',
        },
        {
          title: 'अपनी बिजनेस हेल्थ रिपोर्ट पाएं',
          description: 'अपना स्कोर, प्रतिस्पर्धी जानकारी, कीमत के चरण, मार्केटिंग आइडिया और दैनिक ट्रेंड देखें। हर दावे का स्रोत और भरोसा दिखता है।',
        },
        {
          title: 'सलाहकार से पूछें',
          description: 'अंग्रेजी, हिंदी या मराठी में बात करें। सीधी और ईमानदार सलाह पाएं, भले ही जवाब "ना" हो।',
        },
      ],
    },
    form: {
      title: '60 सेकंड में अपनी दुकान की जांच करें',
      subtitle: 'अपने खर्च दर्ज करें और पाएं सही बिक्री मूल्य, प्रतिस्पर्धियों की कमियां और हेल्थ स्कोर।',
      quickPresets: 'या उदाहरण दुकान चुनकर तुरंत देखें:',
      orCustom: 'अपनी दुकान की जानकारी भरें',
      shopNameLabel: 'दुकान का नाम',
      shopNamePlaceholder: 'उदा. शर्मा किराना एवं जनरल स्टोर',
      cityAreaLabel: 'शहर व मोहल्ला / इलाका',
      cityAreaPlaceholder: 'उदा. कोथरूड, पुणे या दादर, मुंबई',
      shopTypeLabel: 'दुकान की श्रेणी',
      rentLabel: 'मासिक दुकान का किराया (₹)',
      rentPlaceholder: 'उदा. 25000',
      staffLabel: 'स्टाफ/लड़कों का मासिक वेतन (₹)',
      staffPlaceholder: 'उदा. 15000 (खुद संभालते हैं तो 0 लिखें)',
      purchaseCostLabel: 'मुख्य सामान की खरीद / थोक लागत (₹)',
      purchaseCostPlaceholder: 'उदा. 80',
      sellingPriceLabel: 'अभी कितने में बेचते हैं? (₹, वैकल्पिक)',
      sellingPricePlaceholder: 'उदा. 100',
      posterLabel: 'दुकान का पर्चा या बैनर फोटो (वैकल्पिक)',
      posterHint: 'अपने ऑफर का पर्चा अपलोड करें ताकि AI उसकी डिजाइन और कमियां बता सके',
      posterUploadBtn: 'पोस्टर फोटो चुनें',
      posterRemoveBtn: 'पोस्टर हटाएं',
      businessDetailsLabel: 'कोई खास बात या चुनौती? (वैकल्पिक)',
      businessDetailsPlaceholder: 'उदा. ब्लिंकिट से ग्राहक कम हो रहे हैं, सोसायटियों में व्हाट्सएप डिलीवरी बढ़ानी है...',
      generateBtn: 'मेरी रिपोर्ट तैयार करें',
      generatingBtn: 'ScaleSathi रिपोर्ट तैयार कर रहा है...',
      validationError: 'कृपया दुकान का नाम, इलाका और खरीद लागत जरूर भरें।',
    },
    loading: {
      title: 'आपकी दुकान की जांच जारी है',
      subtitle: 'पांच AI एजेंट्स आपके इलाके का डेटा और आर्थिक गणित जोड़ रहे हैं...',
      steps: {
        competitors: 'प्रतिस्पर्धी दुकानों और ग्राहकों की शिकायतों की पड़ताल...',
        pricing: 'किराया, वेतन और मुनाफे का सही गणित तय किया जा रहा है...',
        marketing: 'पोस्टर और स्थानीय ऑफर की रणनीति तैयार हो रही है...',
        trends: 'आज के स्थानीय खुदरा ट्रेंड और ग्राहकों की आदतें जांची जा रही हैं...',
        report: 'अंतिम हेल्थ स्कोर और एक्शन प्लान संकलित किया जा रहा है...',
      },
    },
    dashboard: {
      healthScoreTitle: 'बिजनेस हेल्थ स्कोर',
      scoreSubtitle: 'मुनाफे की सुरक्षा, किराए के बोझ और बाजार प्रतिस्पर्धा का विश्लेषण।',
      topActionsTitle: 'शीर्ष 3 जरूरी कदम',
      competitorTitle: 'प्रतिस्पर्धी दुकानों की जानकारी',
      competitorSubtitle: 'आस-पास की दुकानें, उनके ग्राहकों की कमियां और फायदे उठाने के तरीके।',
      pricingTitle: 'सही दाम निर्धारण गणित',
      pricingSubtitle: 'हर खर्चे को जोड़कर सुरक्षित शुद्ध मुनाफा सुनिश्चित करें।',
      marketingTitle: 'स्थानीय मार्केटिंग व पोस्टर समीक्षा',
      marketingSubtitle: 'मोहल्ले के ग्राहकों को वापस अपनी दुकान पर लाने के अनोखे ऑफर।',
      trendsTitle: 'आज का स्थानीय ट्रेंड',
      trendsSubtitle: 'इलाके में आज ग्राहकों की बदलती मांग।',
      advisorTitle: 'ScaleSathi वरिष्ठ सलाहकार',
      advisorSubtitle: 'कड़क अनुभवी व्यापारी। उधारी, डिस्काउंट या दुकान बढ़ाने पर बेबाक सलाह लें।',
      dataNotAvailable: 'जानकारी उपलब्ध नहीं',
      retryBtn: 'दोबारा प्रयास करें',
      actionsHeading: 'प्राथमिकता वाले कदम',
      reviewComplaints: 'ग्राहकों की मुख्य शिकायतें:',
      recommendedPriceLabel: 'अनुशंसित बिक्री मूल्य',
      currentPriceLabel: 'आपका वर्तमान मूल्य',
      marginLabel: 'लक्षित मुनाफा',
      posterFeedbackTitle: 'पोस्टर डिजाइन और ऑफर समीक्षा',
      whatsappPlaybook: 'व्हाट्सएप ग्राहक जोड़ो रणनीति',
      whatIsTrending: 'आज क्या सबसे ज्यादा बिक रहा है',
      actionToday: 'आज दुकान में क्या बदलाव करें',
      openChatBtn: 'सलाहकार से पूछें',
      closeChatBtn: 'चैट बंद करें',
      chatPlaceholder: 'उधार, किराया, लड़के की पगार, डिस्काउंट पर पूछें...',
      chatSendBtn: 'पूछें',
      chatDisclaimer: 'यह सलाहकार आपके आंकड़ों के हिसाब से सीधी और खरी बात करता है।',
    },
  },
  mr: {
    appName: 'ScaleSathi',
    tagline: 'स्थानिक दुकानदारांसाठी AI व्यवसाय सल्लागार',
    newReport: 'नवीन अहवाल तयार करा',
    trustFooter: 'AI सल्ला, मोठे निर्णय घेण्यापूर्वी खात्री करा.',
    resetApp: 'ॲप रीसेट करा',
    clearMyData: 'माझा डेटा साफ करा',
    replayTour: 'टूर पुन्हा पहा',
    resetModal: {
      message: 'सर्व काही रीसेट करायचे का? यामुळे तुमचे अहवाल, कॅश परिणाम, चॅट आणि सेटिंग्ज हटतील आणि ॲप नव्याने सुरू होईल.',
      cancel: 'रद्द करा',
      confirm: 'हो, रीसेट करा',
      toast: 'ॲप रीसेट झाले. नव्याने सुरुवात करत आहोत.',
      clearDataToast: 'जतन केलेले अहवाल आणि चॅट साफ केले.',
    },
    walkthrough: {
      skip: 'वगळा',
      back: 'मागे',
      next: 'पुढे',
      getStarted: 'सुरू करा',
      slides: [
        {
          title: 'ScaleSathi मध्ये स्वागत आहे',
          description: 'नवीन दुकानांसाठी तुमचा मोफत AI व्यवसाय वाढ सल्लागार.',
        },
        {
          title: 'तुमच्या दुकानाची माहिती भरा',
          description: 'दुकानाचे नाव, ठिकाण, खर्च आणि ऐच्छिक पोस्टर जोडा.',
        },
        {
          title: 'AI एजंट्स काम सुरू करतात',
          description: 'सुमारे २ मिनिटांत एजंट्स प्रतिस्पर्धी शोधतात, किंमत सुचवतात, पोस्टर तपासतात आणि स्थानिक ट्रेंड्स पाहतात.',
        },
        {
          title: 'तुमचा बिझनेस हेल्थ रिपोर्ट मिळवा',
          description: 'तुमचा स्कोअर, प्रतिस्पर्ध्यांची माहिती, किंमतीचे टप्पे, मार्केटिंग कल्पना आणि रोजचे ट्रेंड्स पहा. प्रत्येक दाव्याचा स्रोत आणि विश्वासार्हता दिसते.',
        },
        {
          title: 'सल्लागाराला विचारा',
          description: 'इंग्रजी, हिंदी किंवा मराठीत बोला. प्रामाणिक सल्ला मिळवा, जरी उत्तर "नाही" असले तरी.',
        },
      ],
    },
    form: {
      title: '६० सेकंदात दुकानाची पडताळणी करा',
      subtitle: 'आपले खर्च नोंदवा आणि मिळवा योग्य विक्री किंमत, प्रतिस्पर्ध्यांच्या उणिवा आणि हेल्थ स्कोअर.',
      quickPresets: 'किंवा नमुना दुकान निवडून लगेच पहा:',
      orCustom: 'आपल्या दुकानाची माहिती भरा',
      shopNameLabel: 'दुकानाचे नाव',
      shopNamePlaceholder: 'उदा. गणेश किराणा आणि जनरल स्टोअर्स',
      cityAreaLabel: 'शहर आणि परिसर / भाग',
      cityAreaPlaceholder: 'उदा. कोथरूड, पुणे किंवा दादर, मुंबई',
      shopTypeLabel: 'दुकानाचा प्रकार',
      rentLabel: 'मासिक दुकानाचे भाडे (₹)',
      rentPlaceholder: 'उदा. २५०००',
      staffLabel: 'कर्मचाऱ्यांचा मासिक पगार (₹)',
      staffPlaceholder: 'उदा. १५००० (स्वतः करत असाल तर ०)',
      purchaseCostLabel: 'मुख्य वस्तूची खरेदी / घाऊक किंमत (₹)',
      purchaseCostPlaceholder: 'उदा. ८०',
      sellingPriceLabel: 'सध्या किती रुपयात विकता? (₹, ऐच्छिक)',
      sellingPricePlaceholder: 'उदा. १००',
      posterLabel: 'दुकानाचे पत्रक किंवा पोस्टर फोटो (ऐच्छिक)',
      posterHint: 'ऑफरचे पत्रक अपलोड करा जेणेकरून AI त्याची रचना आणि चुका सांगू शकेल',
      posterUploadBtn: 'पोस्टर फोटो निवडा',
      posterRemoveBtn: 'पोस्टर काढा',
      businessDetailsLabel: 'काही विशेष अडचण किंवा माहिती? (ऐच्छिक)',
      businessDetailsPlaceholder: 'उदा. झेप्टोमुळे ग्राहक कमी होत आहेत, सोसायट्यांमध्ये व्हॉट्सॲप ऑर्डर सुरू करायच्या आहेत...',
      generateBtn: 'माझा अहवाल तयार करा',
      generatingBtn: 'ScaleSathi अहवाल तयार करत आहे...',
      validationError: 'कृपया दुकानाचे नाव, परिसर आणि खरेदी किंमत नक्की भरा.',
    },
    loading: {
      title: 'दुकानाचे सखोल विश्लेषण सुरू आहे',
      subtitle: 'पाच विशेष AI एजंट्स स्थानिक माहिती आणि आर्थिक गणित गोळा करत आहेत...',
      steps: {
        competitors: 'प्रतिस्पर्धी दुकाने आणि ग्राहकांच्या तक्रारी तपासत आहे...',
        pricing: 'भाडे, पगार आणि नफ्याचे अचूक प्रमाण ठरवत आहे...',
        marketing: 'पोस्टर आणि स्थानिक मोहिमांची रचना होत आहे...',
        trends: 'आजच्या स्थानिक खरेदीच्या सवयी आणि ट्रेंड्स शोधत आहे...',
        report: 'अंतिम बिझनेस हेल्थ रिपोर्ट आणि स्कोअर संकलित होत आहे...',
      },
    },
    dashboard: {
      healthScoreTitle: 'बिझनेस हेल्थ स्कोअर',
      scoreSubtitle: 'नफ्याची सुरक्षा, भाड्याचा भार आणि स्थानिक स्पर्धा यांचे मूल्यमापन.',
      topActionsTitle: 'तातडीचे ३ महत्त्वाचे उपाय',
      competitorTitle: 'प्रतिस्पर्ध्यांची माहिती',
      competitorSubtitle: 'परिसरातील इतर दुकाने, त्यांच्या ग्राहकांच्या तक्रारी व संधी.',
      pricingTitle: 'किंमत ठरवण्याचे अचूक सूत्र',
      pricingSubtitle: 'प्रत्येक खर्च भरून काढून सुरक्षित निव्वळ नफा मिळवा.',
      marketingTitle: 'स्थानिक मार्केटिंग व पोस्टर परीक्षण',
      marketingSubtitle: 'परिसरातील ग्राहकांना पुन्हा दुकानात आणण्यासाठी खास योजना.',
      trendsTitle: 'आजचा स्थानिक ट्रेंड',
      trendsSubtitle: 'परिसरात ग्राहकांची आजची बदलती मागणी.',
      advisorTitle: 'ScaleSathi ज्येष्ठ सल्लागार',
      advisorSubtitle: 'अनुभवी व्यावसायिक सल्लागार. उधारी, डिस्काउंट किंवा वाढीबद्दल थेट मार्गदर्शन घ्या.',
      dataNotAvailable: 'माहिती उपलब्ध नाही',
      retryBtn: 'पुन्हा प्रयत्न करा',
      actionsHeading: 'प्राधान्य कृती',
      reviewComplaints: 'ग्राहकांच्या पुनरावलोकनातील मुख्य तक्रारी:',
      recommendedPriceLabel: 'शिफारस केलेली विक्री किंमत',
      currentPriceLabel: 'आपली सध्याची किंमत',
      marginLabel: 'अपेक्षित नफा',
      posterFeedbackTitle: 'पोस्टर रचना आणि ऑफर परीक्षण',
      whatsappPlaybook: 'व्हॉट्सॲप ग्राहक जोडणी योजना',
      whatIsTrending: 'आज बाजारात काय चालले आहे',
      actionToday: 'आज दुकानात काय बदल करावा',
      openChatBtn: 'सल्लागाराशी बोला',
      closeChatBtn: 'चॅट बंद करा',
      chatPlaceholder: 'उधारी, भाडे, डिस्काउंट, पगार याबद्दल विचारा...',
      chatSendBtn: 'विचारा',
      chatDisclaimer: 'हा सल्लागार तुमच्या आकडेवारीवर आधारित खरी आणि रोखठोक उत्तरे देतो.',
    },
  },
};
