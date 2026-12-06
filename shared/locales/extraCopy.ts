import type { LanguageCode, MaskKind } from '../types.ts';

export interface ExtraLocaleCopy {
  unknownUrlDecision: string;
  unknownUrlConfidenceReason: string;
  unknownUrlCannotDetermine: string[];
  unknownUrlWhatToVerify: string[];
  unknownUrlSteps: string[];
  cappedAt100Suffix: string;
  pointsShort: string;
  maskKindLabels: Record<MaskKind, string>;
  inspectEvidencePrefix: string;
  xrayKeyboardHint: string;
  samplesCountTemplate: string;
  sampleLanguagePrefix: string;
  sampleSwitchesUiPrefix: string;
  sampleLanguageNames: {
    english: string;
    hinglish: string;
    telugu: string;
  };
  newSampleLabels: {
    'sample-hinglish-kyc': { label: string; note: string };
    'sample-telugu-sms': { label: string; note: string };
  };
  textOnlyScopeHeading: string;
  textOnlyScopeBody: string;
  server: {
    rateLimitedPrefix: string;
    rateLimitedSuffix: string;
    invalidPayload: string;
    invalidMode: string;
    unsupportedLanguage: string;
    emptyContent: string;
    contentTooLong: string;
    websiteUrlTooLong: string;
    emailSenderTooLong: string;
    emailSubjectTooLong: string;
    malformedJson: string;
    internalError: string;
    endpointNotFound: string;
    aiNotConfigured: string;
    aiTimeout: string;
    aiQuotaExceeded: string;
    aiInvalidCredentials: string;
    aiUnreachable: string;
    aiEmptyResponse: string;
    aiInvalidResponse: string;
    aiUnexpectedError: string;
    aiNetworkError: string;
    disagreementDowngradeNote: string;
    disagreementRaiseNote: string;
  };
}

export const EXTRA_LOCALE_COPY: Record<LanguageCode, ExtraLocaleCopy> = {
  en: {
    unknownUrlDecision:
      'No structural link tricks appeared (0/100), but this app checks URL structure only and cannot verify who owns the site, its reputation, or what is on the live page. Verify the address independently before opening it.',
    unknownUrlConfidenceReason:
      'Rule score is 0/100 because no structural warning signs appeared, while confidence is Low because this app checks URL text structure only and never verifies domain ownership, reputation, or live webpage content.',
    unknownUrlCannotDetermine: [
      'This app checks URL text structure only and never opens or fetches the website, so it cannot inspect the live page.',
      'Domain ownership, age, and live reputation cannot be verified from the link text alone.',
    ],
    unknownUrlWhatToVerify: [
      'Confirm the domain directly from an official app, printed statement, or trusted bookmark instead of tapping the link.',
      'If you already have visible text from the webpage, paste it into Website Check along with the URL for a fuller review.',
      'Do not enter passwords, OTPs, card details, or UPI PINs on an unverified web address.',
    ],
    unknownUrlSteps: [
      'Do not open the link or enter login, OTP, or payment details until you confirm the address independently.',
      'Navigate to the organization using its official app or by typing its known web address yourself.',
      'If someone sent this link unexpectedly, verify with them through a separate trusted channel.',
    ],
    cappedAt100Suffix: 'capped at 100',
    pointsShort: 'pts',
    maskKindLabels: {
      email: 'email address',
      id_number: 'ID number',
      phone: 'phone number',
      account: 'account number',
      otp_code: 'OTP/PIN code',
    },
    inspectEvidencePrefix: 'Inspect highlighted evidence',
    xrayKeyboardHint:
      'Keyboard tip: press Left/Right arrow keys to move between highlights, or Tab to continue.',
    samplesCountTemplate: '{count} cases',
    sampleLanguagePrefix: 'Sample text',
    sampleSwitchesUiPrefix: 'switches interface to',
    sampleLanguageNames: {
      english: 'English',
      hinglish: 'Hinglish',
      telugu: 'Telugu',
    },
    newSampleLabels: {
      'sample-hinglish-kyc': {
        label: 'Hinglish KYC Alert (WhatsApp)',
        note: 'Fictional Hinglish WhatsApp scam threatening bank block and asking for OTP.',
      },
      'sample-telugu-sms': {
        label: 'Telugu Bank Alert (SMS)',
        note: 'Fictional Telugu SMS scam demanding urgent KYC update, OTP, and secrecy.',
      },
    },
    textOnlyScopeHeading: 'Text & structure scope (what this tool inspects)',
    textOnlyScopeBody:
      'Paste message, email, link, or webpage text for analysis. Submitted links and websites are never opened or fetched. Screenshot/image OCR and QR code scanning are not currently supported and are planned as possible future work.',
    server: {
      rateLimitedPrefix: 'Too many requests. Please wait',
      rateLimitedSuffix: 'seconds before checking again.',
      invalidPayload: 'Invalid request payload.',
      invalidMode: 'Invalid input mode.',
      unsupportedLanguage: 'Unsupported language.',
      emptyContent: 'Content cannot be empty.',
      contentTooLong: 'Content exceeds the 4,000-character limit.',
      websiteUrlTooLong: 'Website URL exceeds the 500-character limit.',
      emailSenderTooLong: 'Email sender exceeds the 300-character limit.',
      emailSubjectTooLong: 'Email subject exceeds the 300-character limit.',
      malformedJson: 'Malformed or oversized request.',
      internalError: 'Unable to complete analysis right now.',
      endpointNotFound: 'API endpoint not found.',
      aiNotConfigured: 'AI service is not configured right now.',
      aiTimeout: 'AI review timed out — showing instant rule-based results only.',
      aiQuotaExceeded: 'AI service is temporarily busy (quota limit reached).',
      aiInvalidCredentials: 'AI service credentials could not be verified right now.',
      aiUnreachable: 'AI service could not be reached right now.',
      aiEmptyResponse: 'AI returned an empty response.',
      aiInvalidResponse: 'AI response could not be validated safely.',
      aiUnexpectedError:
        'AI service encountered an unexpected error — showing rule-based results only.',
      aiNetworkError:
        'Could not reach the server for AI review — showing rule-based results only.',
      disagreementDowngradeNote:
        'The AI review saw lower risk than the deterministic rule checks. For your safety, the stricter rule-based verdict is kept and both views are shown.',
      disagreementRaiseNote:
        'The AI review noted potential risk beyond the deterministic rule score, so both views are shown below.',
    },
  },

  hi: {
    unknownUrlDecision:
      'इस URL में कोई संरचनात्मक खतरे के संकेत नहीं मिले (0/100), लेकिन यह ऐप केवल URL की संरचना जांचता है — यह साइट के मालिक, विश्वसनीयता या लाइव पेज की सामग्री की पुष्टि नहीं कर सकता। खोलने से पहले पता अलग से जांचें।',
    unknownUrlConfidenceReason:
      'नियम स्कोर 0/100 है क्योंकि कोई संरचनात्मक चाल नहीं मिली, लेकिन विश्वास स्तर कम है क्योंकि यह ऐप केवल URL टेक्स्ट जांचता है और डोमेन स्वामित्व, प्रतिष्ठा या लाइव वेबपेज की जांच नहीं करता।',
    unknownUrlCannotDetermine: [
      'यह ऐप केवल URL की संरचना जांचता है और वेबसाइट को कभी खोलता या लोड नहीं करता, इसलिए लाइव पेज की सामग्री नहीं देखी जा सकती।',
      'केवल लिंक टेक्स्ट से डोमेन के असली मालिक, उम्र या विश्वसनीयता की पुष्टि नहीं की जा सकती।',
    ],
    unknownUrlWhatToVerify: [
      'लिंक पर क्लिक करने के बजाय आधिकारिक ऐप, मुद्रित विवरण या अपने सुरक्षित बुकमार्क से डोमेन की पुष्टि करें।',
      'यदि आपके पास वेबपेज पर दिखने वाला टेक्स्ट है, तो बेहतर जांच के लिए उसे वेबसाइट जांच में URL के साथ पेस्ट करें।',
      'किसी असत्यापित वेब पते पर पासवर्ड, OTP, कार्ड विवरण या UPI PIN कभी न डालें।',
    ],
    unknownUrlSteps: [
      'जब तक आप पते की अलग से पुष्टि न कर लें, लिंक न खोलें और कोई लॉगिन, OTP या भुगतान जानकारी न दें।',
      'संबंधित संस्था के आधिकारिक ऐप या स्वयं टाइप किए गए जाने-पहचाने पते का उपयोग करें।',
      'यदि किसी ने यह लिंक अचानक भेजा है, तो उनसे किसी अन्य विश्वसनीय माध्यम से पुष्टि करें।',
    ],
    cappedAt100Suffix: '100 पर सीमित',
    pointsShort: 'अंक',
    maskKindLabels: {
      email: 'ईमेल पता',
      id_number: 'पहचान संख्या',
      phone: 'फ़ोन नंबर',
      account: 'खाता संख्या',
      otp_code: 'OTP/PIN कोड',
    },
    inspectEvidencePrefix: 'हाइलाइट किए गए सबूत की जांच करें',
    xrayKeyboardHint:
      'कीबोर्ड टिप: हाइलाइट्स के बीच जाने के लिए बाएँ/दाएँ तीर कुंजी दबाएँ, या आगे बढ़ने के लिए Tab दबाएँ।',
    samplesCountTemplate: '{count} उदाहरण',
    sampleLanguagePrefix: 'उदाहरण टेक्स्ट',
    sampleSwitchesUiPrefix: 'इंटरफ़ेस भाषा बदलेगी',
    sampleLanguageNames: {
      english: 'अंग्रेज़ी',
      hinglish: 'हिंग्लिश',
      telugu: 'तेलुगु',
    },
    newSampleLabels: {
      'sample-hinglish-kyc': {
        label: 'हिंग्लिश KYC चेतावनी (WhatsApp)',
        note: 'काल्पनिक हिंग्लिश WhatsApp संदेश जो बैंक खाता बंद होने का डर दिखाकर OTP मांगता है।',
      },
      'sample-telugu-sms': {
        label: 'तेलुगु बैंक चेतावनी (SMS)',
        note: 'काल्पनिक तेलुगु SMS संदेश जो तुरंत KYC अपडेट, OTP और गोपनीयता की मांग करता है।',
      },
    },
    textOnlyScopeHeading: 'टेक्स्ट और संरचना दायरा (यह टूल क्या जांचता है)',
    textOnlyScopeBody:
      'जांच के लिए संदेश, ईमेल, लिंक या वेबपेज का टेक्स्ट पेस्ट करें। दिए गए लिंक और वेबसाइट कभी खोले या लोड नहीं किए जाते। स्क्रीनशॉट/इमेज OCR और QR कोड स्कैनिंग अभी उपलब्ध नहीं हैं; इन्हें भविष्य के विस्तार के रूप में देखा जा सकता है।',
    server: {
      rateLimitedPrefix: 'बहुत अधिक अनुरोध भेजे गए हैं। कृपया पुनः जांचने से पहले',
      rateLimitedSuffix: 'सेकंड प्रतीक्षा करें।',
      invalidPayload: 'अनुरोध का डेटा अमान्य है।',
      invalidMode: 'अमान्य जांच मोड चुना गया है।',
      unsupportedLanguage: 'यह भाषा समर्थित नहीं है।',
      emptyContent: 'जांच के लिए सामग्री खाली नहीं हो सकती।',
      contentTooLong: 'टेक्स्ट 4,000 अक्षरों की सीमा से अधिक है।',
      websiteUrlTooLong: 'वेबसाइट URL 500 अक्षरों की सीमा से अधिक है।',
      emailSenderTooLong: 'ईमेल प्रेषक 300 अक्षरों की सीमा से अधिक है।',
      emailSubjectTooLong: 'ईमेल विषय 300 अक्षरों की सीमा से अधिक है।',
      malformedJson: 'अनुरोध प्रारूप अमान्य या बहुत बड़ा है।',
      internalError: 'अभी विश्लेषण पूरा नहीं हो सका।',
      endpointNotFound: 'API पता नहीं मिला।',
      aiNotConfigured: 'AI सेवा अभी कॉन्फ़िगर नहीं है।',
      aiTimeout: 'AI समीक्षा का समय समाप्त हो गया — केवल त्वरित नियम-आधारित परिणाम दिखाए जा रहे हैं।',
      aiQuotaExceeded: 'AI सेवा अस्थायी रूप से व्यस्त है (कोटा सीमा पूरी हो गई)।',
      aiInvalidCredentials: 'AI सेवा क्रेडेंशियल अभी सत्यापित नहीं हो सके।',
      aiUnreachable: 'AI सेवा तक अभी नहीं पहुँचा जा सका।',
      aiEmptyResponse: 'AI से खाली उत्तर मिला।',
      aiInvalidResponse: 'AI उत्तर को सुरक्षित रूप से सत्यापित नहीं किया जा सका।',
      aiUnexpectedError:
        'AI सेवा में अनपेक्षित त्रुटि हुई — केवल नियम-आधारित परिणाम दिखाए जा रहे हैं।',
      aiNetworkError:
        'AI समीक्षा के लिए सर्वर से संपर्क नहीं हो सका — केवल नियम-आधारित परिणाम दिखाए जा रहे हैं।',
      disagreementDowngradeNote:
        'AI समीक्षा ने नियम-जांच से कम जोखिम आंका। आपकी सुरक्षा के लिए सख्त नियम-आधारित निर्णय रखा गया है और दोनों दृष्टिकोण दिखाए गए हैं।',
      disagreementRaiseNote:
        'AI समीक्षा ने नियम स्कोर से अतिरिक्त जोखिम देखा है, इसलिए दोनों दृष्टिकोण नीचे दिखाए गए हैं।',
    },
  },

  bn: {
    unknownUrlDecision:
      'এই URL-এ কোনো কাঠামোগত সতর্কতা চিহ্ন মেলেনি (0/100), তবে এই অ্যাপটি শুধু URL-এর গঠন পরীক্ষা করে — সাইটের মালিকানা, সুনাম বা লাইভ পেজের বিষয়বস্তু যাচাই করতে পারে না। খোলার আগে ঠিকানা আলাদাভাবে যাচাই করুন।',
    unknownUrlConfidenceReason:
      'নিয়ম স্কোর 0/100 কারণ কোনো কাঠামোগত কৌশল মেলেনি, তবে আস্থা কম কারণ এই অ্যাপটি শুধু URL টেক্সট পরীক্ষা করে এবং ডোমেইন মালিকানা, সুনাম বা লাইভ পেজ যাচাই করে না।',
    unknownUrlCannotDetermine: [
      'এই অ্যাপটি শুধু URL-এর গঠন পরীক্ষা করে এবং ওয়েবসাইট কখনো খোলে বা লোড করে না, তাই লাইভ পেজ দেখা যায় না।',
      'শুধু লিংক টেক্সট দেখে ডোমেইনের মালিকানা, বয়স বা বিশ্বস্ততা নিশ্চিত করা যায় না।',
    ],
    unknownUrlWhatToVerify: [
      'লিংকে ক্লিক না করে অফিসিয়াল অ্যাপ, মুদ্রিত কাগজ বা নিজের সংরক্ষিত বুকমার্ক থেকে ডোমেইন যাচাই করুন।',
      'ওয়েবপেজের লেখা থাকলে আরও ভালো যাচাইয়ের জন্য ওয়েবসাইট যাচাইয়ে URL-এর সঙ্গে পেস্ট করুন।',
      'অযাচাইকৃত ঠিকানায় কখনো পাসওয়ার্ড, OTP, কার্ড তথ্য বা UPI PIN দেবেন না।',
    ],
    unknownUrlSteps: [
      'ঠিকানা আলাদাভাবে নিশ্চিত না করা পর্যন্ত লিংক খুলবেন না বা কোনো লগইন, OTP বা পেমেন্ট তথ্য দেবেন না।',
      'সংশ্লিষ্ট প্রতিষ্ঠানের অফিসিয়াল অ্যাপ বা পরিচিত ঠিকানা নিজে টাইপ করে ব্যবহার করুন।',
      'কেউ অপ্রত্যাশিতভাবে লিংক পাঠালে ভিন্ন বিশ্বস্ত মাধ্যমে তার সঙ্গে নিশ্চিত হয়ে নিন।',
    ],
    cappedAt100Suffix: '১০০-এ সীমাবদ্ধ',
    pointsShort: 'পয়েন্ট',
    maskKindLabels: {
      email: 'ইমেল ঠিকানা',
      id_number: 'পরিচয় নম্বর',
      phone: 'ফোন নম্বর',
      account: 'অ্যাকাউন্ট নম্বর',
      otp_code: 'OTP/PIN কোড',
    },
    inspectEvidencePrefix: 'হাইলাইট করা প্রমাণ দেখুন',
    xrayKeyboardHint:
      'কীবোর্ড টিপ: হাইলাইটগুলোর মধ্যে যেতে বাম/ডান তীর চাপুন, বা সামনে যেতে Tab চাপুন।',
    samplesCountTemplate: '{count}টি উদাহরণ',
    sampleLanguagePrefix: 'নমুনা লেখা',
    sampleSwitchesUiPrefix: 'ভাষা পরিবর্তন হবে',
    sampleLanguageNames: {
      english: 'ইংরেজি',
      hinglish: 'হিংলিশ',
      telugu: 'তেলুগু',
    },
    newSampleLabels: {
      'sample-hinglish-kyc': {
        label: 'হিংলিশ KYC সতর্কতা (WhatsApp)',
        note: 'কাল্পনিক হিংলিশ WhatsApp বার্তা যেখানে ব্যাংক অ্যাকাউন্ট ব্লকের ভয় দেখিয়ে OTP চাওয়া হয়েছে।',
      },
      'sample-telugu-sms': {
        label: 'তেলুগু ব্যাংক সতর্কতা (SMS)',
        note: 'কাল্পনিক তেলুগু SMS বার্তা যেখানে জরুরি KYC আপডেট, OTP ও গোপনীয়তা চাওয়া হয়েছে।',
      },
    },
    textOnlyScopeHeading: 'টেক্সট ও কাঠামো পরিধি (এই টুল কী পরীক্ষা করে)',
    textOnlyScopeBody:
      'বিশ্লেষণের জন্য বার্তা, ইমেল, লিংক বা ওয়েবপেজের লেখা পেস্ট করুন। জমা দেওয়া লিংক ও ওয়েবসাইট কখনো খোলা বা লোড করা হয় না। স্ক্রিনশট/ছবি OCR এবং QR কোড স্ক্যানিং বর্তমানে সমর্থিত নয়; এগুলো ভবিষ্যতের সম্ভাব্য কাজ হিসেবে রাখা হয়েছে।',
    server: {
      rateLimitedPrefix: 'অনেক বেশি অনুরোধ পাঠানো হয়েছে। আবার পরীক্ষা করার আগে অনুগ্রহ করে',
      rateLimitedSuffix: 'সেকেন্ড অপেক্ষা করুন।',
      invalidPayload: 'অনুরোধের তথ্য অবৈধ।',
      invalidMode: 'অবৈধ ইনপুট মোড।',
      unsupportedLanguage: 'অসমর্থিত ভাষা।',
      emptyContent: 'পরীক্ষার জন্য লেখা খালি রাখা যাবে না।',
      contentTooLong: 'লেখা ৪,০০০ অক্ষরের সীমা ছাড়িয়ে গেছে।',
      websiteUrlTooLong: 'ওয়েবসাইট URL ৫০০ অক্ষরের সীমা ছাড়িয়ে গেছে।',
      emailSenderTooLong: 'ইমেল প্রেরক ৩০০ অক্ষরের সীমা ছাড়িয়ে গেছে।',
      emailSubjectTooLong: 'ইমেল বিষয় ৩০০ অক্ষরের সীমা ছাড়িয়ে গেছে।',
      malformedJson: 'অনুরোধটি ত্রুটিপূর্ণ বা অতিরিক্ত বড়।',
      internalError: 'এই মুহূর্তে বিশ্লেষণ সম্পন্ন করা যায়নি।',
      endpointNotFound: 'API এন্ডপয়েন্ট পাওয়া যায়নি।',
      aiNotConfigured: 'AI সেবা বর্তমানে কনফিগার করা নেই।',
      aiTimeout: 'AI পর্যালোচনার সময় শেষ হয়েছে — কেবল নিয়ম-ভিত্তিক ফলাফল দেখানো হচ্ছে।',
      aiQuotaExceeded: 'AI সেবা সাময়িকভাবে ব্যস্ত (কোটা সীমা পূর্ণ হয়েছে)।',
      aiInvalidCredentials: 'AI সেবার প্রমাণপত্র এখন যাচাই করা যায়নি।',
      aiUnreachable: 'AI সেবায় এখন পৌঁছানো যায়নি।',
      aiEmptyResponse: 'AI থেকে ফাঁকা উত্তর এসেছে।',
      aiInvalidResponse: 'AI-এর উত্তর নিরাপদভাবে যাচাই করা যায়নি।',
      aiUnexpectedError: 'AI সেবায় অপ্রত্যাশিত ত্রুটি হয়েছে — কেবল নিয়ম-ভিত্তিক ফলাফল দেখানো হচ্ছে।',
      aiNetworkError: 'AI পর্যালোচনার জন্য সার্ভারে পৌঁছানো যায়নি — কেবল নিয়ম-ভিত্তিক ফলাফল দেখানো হচ্ছে।',
      disagreementDowngradeNote:
        'AI পর্যালোচনায় নিয়ম-যাচাইয়ের চেয়ে কম ঝুঁকি দেখা গেছে। আপনার নিরাপত্তার জন্য কঠোর নিয়ম-ভিত্তিক সিদ্ধান্ত রাখা হয়েছে এবং উভয় মতই দেখানো হয়েছে।',
      disagreementRaiseNote:
        'AI পর্যালোচনায় নিয়ম স্কোরের বাইরেও ঝুঁকির সম্ভাবনা দেখা গেছে, তাই নিচে উভয় মতই দেখানো হয়েছে।',
    },
  },

  mr: {
    unknownUrlDecision:
      'या URL मध्ये कोणतेही रचनात्मक धोक्याचे संकेत आढळले नाहीत (0/100), पण हे अ‍ॅप केवळ URL ची रचना तपासते — साइटचा मालक, विश्वासार्हता किंवा थेट पेजवरील मजकूर तपासत नाही. उघडण्यापूर्वी पत्ता वेगळा पडताळून पहा.',
    unknownUrlConfidenceReason:
      'नियम गुण 0/100 आहेत कारण कोणतीही रचनात्मक फसवणूक आढळली नाही, पण विश्वास पातळी कमी आहे कारण हे अ‍ॅप फक्त URL मजकूर तपासते आणि डोमेन मालकी, प्रतिष्ठा किंवा थेट वेबपेज तपासत नाही.',
    unknownUrlCannotDetermine: [
      'हे अ‍ॅप केवळ URL ची रचना तपासते आणि वेबसाइट कधीही उघडत किंवा लोड करत नाही, त्यामुळे थेट पेज तपासता येत नाही.',
      'फक्त लिंकच्या मजकुरावरून डोमेनची मालकी, वय किंवा विश्वासार्हता निश्चित करता येत नाही.',
    ],
    unknownUrlWhatToVerify: [
      'लिंकवर क्लिक करण्याऐवजी अधिकृत अ‍ॅप, छापील कागदपत्रे किंवा तुमच्या सुरक्षित बुकमार्कमधून डोमेनची खात्री करा.',
      'वेबपेजवरील मजकूर उपलब्ध असल्यास सविस्तर तपासणीसाठी तो वेबसाइट तपासणीत URL सोबत पेस्ट करा.',
      'असत्यापित पत्त्यावर पासवर्ड, OTP, कार्ड तपशील किंवा UPI PIN कधीही टाकू नका.',
    ],
    unknownUrlSteps: [
      'पत्त्याची स्वतंत्र खात्री होईपर्यंत लिंक उघडू नका आणि लॉगिन, OTP किंवा पेमेंट तपशील देऊ नका.',
      'संबंधित संस्थेचे अधिकृत अ‍ॅप वापरा किंवा ओळखीचा वेब पत्ता स्वतः टाइप करा.',
      'अनोळखी किंवा अनपेक्षित लिंक आल्यास वेगळ्या विश्वसनीय मार्गाने खात्री करा.',
    ],
    cappedAt100Suffix: '100 पर्यंत मर्यादित',
    pointsShort: 'गुण',
    maskKindLabels: {
      email: 'ईमेल पत्ता',
      id_number: 'ओळख क्रमांक',
      phone: 'फोन नंबर',
      account: 'खाते क्रमांक',
      otp_code: 'OTP/PIN कोड',
    },
    inspectEvidencePrefix: 'हायलाइट केलेला पुरावा पहा',
    xrayKeyboardHint:
      'कीबोर्ड टीप: हायलाइट्समध्ये फिरण्यासाठी डावी/उजवी बाण की दाबा, किंवा पुढे जाण्यासाठी Tab दाबा.',
    samplesCountTemplate: '{count} उदाहरणे',
    sampleLanguagePrefix: 'नमुना मजकूर',
    sampleSwitchesUiPrefix: 'इंटरफेस भाषा बदलेल',
    sampleLanguageNames: {
      english: 'इंग्रजी',
      hinglish: 'हिंग्लिश',
      telugu: 'तेलुगू',
    },
    newSampleLabels: {
      'sample-hinglish-kyc': {
        label: 'हिंग्लिश KYC सूचना (WhatsApp)',
        note: 'काल्पनिक हिंग्लिश WhatsApp संदेश जो बँक खाते बंद करण्याची भीती दाखवून OTP मागतो.',
      },
      'sample-telugu-sms': {
        label: 'तेलुगू बँक सूचना (SMS)',
        note: 'काल्पनिक तेलुगू SMS संदेश जो त्वरित KYC अपडेट, OTP आणि गुप्तता मागतो.',
      },
    },
    textOnlyScopeHeading: 'मजकूर व रचना मर्यादा (हे साधन काय तपासते)',
    textOnlyScopeBody:
      'तपासणीसाठी संदेश, ईमेल, लिंक किंवा वेबपेजचा मजकूर पेस्ट करा. दिलेल्या लिंक आणि वेबसाइट कधीही उघडल्या किंवा लोड केल्या जात नाहीत. स्क्रीनशॉट/इमेज OCR आणि QR कोड स्कॅनिंग सध्या उपलब्ध नाही; ते भविष्यातील संभाव्य काम म्हणून ठेवले आहे.',
    server: {
      rateLimitedPrefix: 'खूप जास्त विनंत्या पाठवल्या गेल्या आहेत. पुन्हा तपासण्यापूर्वी कृपया',
      rateLimitedSuffix: 'सेकंद थांबा.',
      invalidPayload: 'विनंतीचा डेटा अवैध आहे.',
      invalidMode: 'अवैध तपासणी मोड.',
      unsupportedLanguage: 'असमर्थित भाषा.',
      emptyContent: 'तपासणीसाठी मजकूर रिकामा असू शकत नाही.',
      contentTooLong: 'मजकूर 4,000 अक्षरांच्या मर्यादेपेक्षा जास्त आहे.',
      websiteUrlTooLong: 'वेबसाइट URL 500 अक्षरांच्या मर्यादेपेक्षा जास्त आहे.',
      emailSenderTooLong: 'ईमेल प्रेषक 300 अक्षरांच्या मर्यादेपेक्षा जास्त आहे.',
      emailSubjectTooLong: 'ईमेल विषय 300 अक्षरांच्या मर्यादेपेक्षा जास्त आहे.',
      malformedJson: 'विनंती चुकीची किंवा खूप मोठी आहे.',
      internalError: 'सध्या विश्लेषण पूर्ण करता आले नाही.',
      endpointNotFound: 'API पत्ता सापडला नाही.',
      aiNotConfigured: 'AI सेवा सध्या कॉन्फिगर केलेली नाही.',
      aiTimeout: 'AI तपासणीची वेळ संपली — फक्त नियम-आधारित निकाल दाखवत आहे.',
      aiQuotaExceeded: 'AI सेवा तात्पुरती व्यस्त आहे (कोटा मर्यादा पूर्ण झाली).',
      aiInvalidCredentials: 'AI सेवेची ओळखपत्रे सध्या पडताळता आली नाहीत.',
      aiUnreachable: 'AI सेवेशी सध्या संपर्क होऊ शकला नाही.',
      aiEmptyResponse: 'AI कडून रिकामा प्रतिसाद आला.',
      aiInvalidResponse: 'AI प्रतिसाद सुरक्षितपणे पडताळता आला नाही.',
      aiUnexpectedError: 'AI सेवेत अनपेक्षित त्रुटी आली — फक्त नियम-आधारित निकाल दाखवत आहे.',
      aiNetworkError: 'AI तपासणीसाठी सर्व्हरशी संपर्क झाला नाही — फक्त नियम-आधारित निकाल दाखवत आहे.',
      disagreementDowngradeNote:
        'AI तपासणीला नियम-तपासणीपेक्षा कमी धोका दिसला. तुमच्या सुरक्षेसाठी अधिक कडक नियम-आधारित निर्णय कायम ठेवला आहे आणि दोन्ही मते दाखवली आहेत.',
      disagreementRaiseNote:
        'AI तपासणीने नियम गुणांपलीकडे संभाव्य धोका नोंदवला आहे, त्यामुळे दोन्ही मते खाली दाखवली आहेत.',
    },
  },

  te: {
    unknownUrlDecision:
      'ఈ URL లో నిర్మాణాత్మక హెచ్చరిక సంకేతాలు కనిపించలేదు (0/100), కానీ ఈ యాప్ URL నిర్మాణాన్ని మాత్రమే పరిశీలిస్తుంది — వెబ్‌సైట్ యజమాని, విశ్వసనీయత లేదా లైవ్ పేజీలోని విషయాలను ధృవీకరించలేదు. తెరవడానికి ముందు చిరునామాను విడిగా నిర్ధారించుకోండి.',
    unknownUrlConfidenceReason:
      'నియమ స్కోరు 0/100 ఎందుకంటే నిర్మాణాత్మక మోసపు గుర్తులు లేవు, కానీ నమ్మకం స్థాయి తక్కువ ఎందుకంటే ఈ యాప్ URL టెక్స్ట్ నిర్మాణాన్ని మాత్రమే తనిఖీ చేస్తుంది మరియు డొమైన్ యాజమాన్యం, ఖ్యాతి లేదా లైవ్ పేజీని తనిఖీ చేయదు.',
    unknownUrlCannotDetermine: [
      'ఈ యాప్ URL టెక్స్ట్ నిర్మాణాన్ని మాత్రమే పరిశీలిస్తుంది మరియు వెబ్‌సైట్‌ను ఎప్పుడూ తెరవదు లేదా లోడ్ చేయదు, కాబట్టి లైవ్ పేజీని తనిఖీ చేయలేము.',
      'లింక్ టెక్స్ట్ ద్వారా మాత్రమే డొమైన్ యజమాని, వయస్సు లేదా విశ్వసనీయతను నిర్ధారించలేము.',
    ],
    unknownUrlWhatToVerify: [
      'లింక్‌పై క్లిక్ చేయకుండా అధికారిక యాప్, ముద్రిత పత్రాలు లేదా మీ సురక్షిత బుక్‌మార్క్ ద్వారా డొమైన్‌ను నిర్ధారించండి.',
      'వెబ్‌పేజీలో కనిపించే టెక్స్ట్ మీ వద్ద ఉంటే, పూర్తి పరిశీలన కోసం వెబ్‌సైట్ తనిఖీలో URL తో పాటు పేస్ట్ చేయండి.',
      'ధృవీకరించని వెబ్ చిరునామాలో పాస్‌వర్డ్, OTP, కార్డ్ వివరాలు లేదా UPI PIN ఎప్పుడూ నమోదు చేయకండి.',
    ],
    unknownUrlSteps: [
      'చిరునామాను విడిగా ధృవీకరించే వరకు లింక్‌ను తెరవకండి మరియు లాగిన్, OTP లేదా చెల్లింపు వివరాలు ఇవ్వకండి.',
      'సంబంధిత సంస్థ యొక్క అధికారిక యాప్ లేదా మీకు తెలిసిన చిరునామాను స్వయంగా టైప్ చేసి ఉపయోగించండి.',
      'ఎవరైనా అనుకోకుండా ఈ లింక్ పంపితే, వేరే నమ్మకమైన మార్గం ద్వారా వారితో నిర్ధారించుకోండి.',
    ],
    cappedAt100Suffix: '100 వద్ద పరిమితం',
    pointsShort: 'పాయింట్లు',
    maskKindLabels: {
      email: 'ఇమెయిల్ చిరునామా',
      id_number: 'గుర్తింపు సంఖ్య',
      phone: 'ఫోన్ నంబర్',
      account: 'ఖాతా సంఖ్య',
      otp_code: 'OTP/PIN కోడ్',
    },
    inspectEvidencePrefix: 'హైలైట్ చేసిన ఆధారాన్ని పరిశీలించండి',
    xrayKeyboardHint:
      'కీబోర్డ్ సూచన: హైలైట్‌ల మధ్య కదలడానికి ఎడమ/కుడి బాణం కీలను నొక్కండి, లేదా ముందుకు వెళ్ళడానికి Tab నొక్కండి.',
    samplesCountTemplate: '{count} ఉదాహరణలు',
    sampleLanguagePrefix: 'నమూనా టెక్స్ట్',
    sampleSwitchesUiPrefix: 'ఇంటర్‌ఫేస్ భాష మారుతుంది',
    sampleLanguageNames: {
      english: 'ఇంగ్లీష్',
      hinglish: 'హింగ్లీష్',
      telugu: 'తెలుగు',
    },
    newSampleLabels: {
      'sample-hinglish-kyc': {
        label: 'హింగ్లీష్ KYC హెచ్చరిక (WhatsApp)',
        note: 'బ్యాంక్ ఖాతా బ్లాక్ అవుతుందని భయపెట్టి OTP అడిగే కల్పిత హింగ్లీష్ WhatsApp సందేశం.',
      },
      'sample-telugu-sms': {
        label: 'తెలుగు బ్యాంక్ హెచ్చరిక (SMS)',
        note: 'తక్షణ KYC అప్‌డేట్, OTP మరియు రహస్యంగా ఉంచమని కోరే కల్పిత తెలుగు SMS సందేశం.',
      },
    },
    textOnlyScopeHeading: 'టెక్స్ట్ & నిర్మాణ పరిధి (ఈ సాధనం ఏమి పరిశీలిస్తుంది)',
    textOnlyScopeBody:
      'విశ్లేషణ కోసం సందేశం, ఇమెయిల్, లింక్ లేదా వెబ్‌పేజీ టెక్స్ట్‌ను పేస్ట్ చేయండి. ఇచ్చిన లింక్‌లు మరియు వెబ్‌సైట్‌లు ఎప్పుడూ తెరవబడవు లేదా లోడ్ చేయబడవు. స్క్రీన్‌షాట్/చిత్రం OCR మరియు QR కోడ్ స్కానింగ్ ప్రస్తుతం అందుబాటులో లేవు; ఇవి భవిష్యత్తులో సాధ్యమయ్యే మెరుగుదలలుగా ఉన్నాయి.',
    server: {
      rateLimitedPrefix: 'చాలా ఎక్కువ అభ్యర్థనలు వచ్చాయి. మళ్ళీ తనిఖీ చేయడానికి ముందు దయచేసి',
      rateLimitedSuffix: 'సెకన్లు వేచి ఉండండి.',
      invalidPayload: 'అభ్యర్థన డేటా చెల్లదు.',
      invalidMode: 'చెల్లని ఇన్‌పుట్ మోడ్.',
      unsupportedLanguage: 'మద్దతు లేని భాష.',
      emptyContent: 'తనిఖీ చేయడానికి కంటెంట్ ఖాళీగా ఉండకూడదు.',
      contentTooLong: 'కంటెంట్ 4,000 అక్షరాల పరిమితిని మించింది.',
      websiteUrlTooLong: 'వెబ్‌సైట్ URL 500 అక్షరాల పరిమితిని మించింది.',
      emailSenderTooLong: 'ఇమెయిల్ పంపినవారి పేరు 300 అక్షరాల పరిమితిని మించింది.',
      emailSubjectTooLong: 'ఇమెయిల్ విషయం 300 అక్షరాల పరిమితిని మించింది.',
      malformedJson: 'అభ్యర్థన ఆకృతి తప్పుగా ఉంది లేదా చాలా పెద్దదిగా ఉంది.',
      internalError: 'ప్రస్తుతం విశ్లేషణ పూర్తి చేయలేకపోయాము.',
      endpointNotFound: 'API ఎండ్‌పాయింట్ కనుగొనబడలేదు.',
      aiNotConfigured: 'AI సేవ ప్రస్తుతం కాన్ఫిగర్ చేయబడలేదు.',
      aiTimeout: 'AI సమీక్ష గడువు ముగిసింది — తక్షణ నియమ-ఆధారిత ఫలితాలు మాత్రమే చూపబడుతున్నాయి.',
      aiQuotaExceeded: 'AI సేవ తాత్కాలికంగా బిజీగా ఉంది (కోటా పరిమితి చేరింది).',
      aiInvalidCredentials: 'AI సేవ ఆధారాలు ప్రస్తుతం ధృవీకరించబడలేదు.',
      aiUnreachable: 'ప్రస్తుతం AI సేవను చేరుకోలేకపోయాము.',
      aiEmptyResponse: 'AI నుండి ఖాళీ ప్రతిస్పందన వచ్చింది.',
      aiInvalidResponse: 'AI ప్రతిస్పందనను సురక్షితంగా ధృవీకరించలేకపోయాము.',
      aiUnexpectedError: 'AI సేవలో ఊహించని లోపం వచ్చింది — నియమ-ఆధారిత ఫలితాలు మాత్రమే చూపబడుతున్నాయి.',
      aiNetworkError: 'AI సమీక్ష కోసం సర్వర్‌ను చేరుకోలేకపోయాము — నియమ-ఆధారిత ఫలితాలు మాత్రమే చూపబడుతున్నాయి.',
      disagreementDowngradeNote:
        'నియమ-తనిఖీల కంటే AI సమీక్ష తక్కువ ప్రమాదాన్ని చూసింది. మీ భద్రత కోసం కఠినమైన నియమ-ఆధారిత తీర్పును కొనసాగించి రెండు దృక్కోణాలను చూపుతున్నాము.',
      disagreementRaiseNote:
        'నియమ స్కోరు కంటే అదనపు ప్రమాదాన్ని AI సమీక్ష గుర్తించింది, కాబట్టి రెండు దృక్కోణాలు క్రింద చూపబడ్డాయి.',
    },
  },

  ta: {
    unknownUrlDecision:
      'இந்த URL-இல் கட்டமைப்பு எச்சரிக்கை அறிகுறிகள் இல்லை (0/100), ஆனால் இந்த செயலி URL அமைப்பை மட்டுமே சோதிக்கிறது — தளத்தின் உரிமையாளர், நம்பகத்தன்மை அல்லது நேரடிப் பக்கத்தின் உள்ளடக்கத்தை சரிபார்க்காது. திறப்பதற்கு முன் முகவரியை தனியாக உறுதிப்படுத்தவும்.',
    unknownUrlConfidenceReason:
      'விதி மதிப்பெண் 0/100 ஏனெனில் கட்டமைப்பு தந்திரங்கள் காணப்படவில்லை, ஆனால் நம்பிக்கை நிலை குறைவு ஏனெனில் இந்த செயலி URL உரை அமைப்பை மட்டுமே சோதிக்கிறது; டொமைன் உரிமை அல்லது நேரடிப் பக்கத்தை சரிபார்க்காது.',
    unknownUrlCannotDetermine: [
      'இந்த செயலி URL அமைப்பை மட்டுமே சோதிக்கிறது; இணையதளத்தை ஒருபோதும் திறக்கவோ பதிவிறக்கவோ செய்யாது.',
      'இணைப்பு உரையை மட்டும் கொண்டு டொமைன் உரிமையாளர், பழமை அல்லது நம்பகத்தன்மையை உறுதிப்படுத்த முடியாது.',
    ],
    unknownUrlWhatToVerify: [
      'இணைப்பைத் தட்டாமல் அதிகாரப்பூர்வ செயலி, அச்சிடப்பட்ட ஆவணம் அல்லது சேமித்த புக்மார்க் மூலம் முகவரியை சரிபார்க்கவும்.',
      'இணையப்பக்க உரை இருந்தால் முழு ஆய்வுக்காக இணையதள சோதனையில் URL உடன் ஒட்டவும்.',
      'உறுதிப்படுத்தாத இணைய முகவரியில் கடவுச்சொல், OTP, அட்டை விவரம் அல்லது UPI PIN உள்ளிட வேண்டாம்.',
    ],
    unknownUrlSteps: [
      'முகவரியை தனியாக உறுதிப்படுத்தும் வரை இணைப்பைத் திறக்கவோ உள்நுழைவு/OTP/பணம் விவரங்களை அளிக்கவோ வேண்டாம்.',
      'சம்பந்தப்பட்ட நிறுவனத்தின் அதிகாரப்பூர்வ செயலி அல்லது தெரிந்த முகவரியை நீங்களே தட்டச்சு செய்து செல்லவும்.',
      'எதிர்பாராமல் இந்த இணைப்பு வந்திருந்தால் வேறு நம்பகமான வழியில் உறுதிப்படுத்தவும்.',
    ],
    cappedAt100Suffix: '100-இல் வரம்பிடப்பட்டது',
    pointsShort: 'புள்ளிகள்',
    maskKindLabels: {
      email: 'மின்னஞ்சல் முகவரி',
      id_number: 'அடையாள எண்',
      phone: 'தொலைபேசி எண்',
      account: 'கணக்கு எண்',
      otp_code: 'OTP/PIN குறியீடு',
    },
    inspectEvidencePrefix: 'குறிக்கப்பட்ட ஆதாரத்தைப் பார்க்கவும்',
    xrayKeyboardHint:
      'விசைப்பலகை குறிப்பு: குறிப்புகளுக்கு இடையே செல்ல இடது/வலது அம்பு விசைகளை அழுத்தவும், அல்லது தொடர Tab அழுத்தவும்.',
    samplesCountTemplate: '{count} எடுத்துக்காட்டுகள்',
    sampleLanguagePrefix: 'மாதிரி உரை',
    sampleSwitchesUiPrefix: 'இடைமுக மொழி மாறும்',
    sampleLanguageNames: {
      english: 'ஆங்கிலம்',
      hinglish: 'ஹிங்கிலிஷ்',
      telugu: 'தெலுங்கு',
    },
    newSampleLabels: {
      'sample-hinglish-kyc': {
        label: 'ஹிங்கிலிஷ் KYC எச்சரிக்கை (WhatsApp)',
        note: 'வங்கிக் கணக்கு முடக்கப்படும் என மிரட்டி OTP கேட்கும் கற்பனை ஹிங்கிலிஷ் WhatsApp செய்தி.',
      },
      'sample-telugu-sms': {
        label: 'தெலுங்கு வங்கி எச்சரிக்கை (SMS)',
        note: 'அவசர KYC புதுப்பிப்பு, OTP மற்றும் ரகசியம் கோரும் கற்பனை தெலுங்கு SMS செய்தி.',
      },
    },
    textOnlyScopeHeading: 'உரை & கட்டமைப்பு வரம்பு (இந்த கருவி என்ன சோதிக்கிறது)',
    textOnlyScopeBody:
      'ஆய்வுக்காக செய்தி, மின்னஞ்சல், இணைப்பு அல்லது இணையப்பக்க உரையை ஒட்டவும். கொடுக்கப்பட்ட இணைப்புகள் மற்றும் தளங்கள் ஒருபோதும் திறக்கப்படுவதில்லை. ஸ்கிரீன்ஷாட்/படம் OCR மற்றும் QR குறியீடு ஸ்கேன் தற்போது ஆதரிக்கப்படவில்லை; அவை எதிர்கால மேம்பாடாக கருதப்படுகின்றன.',
    server: {
      rateLimitedPrefix: 'மிக அதிக கோரிக்கைகள் அனுப்பப்பட்டுள்ளன. மீண்டும் சோதிப்பதற்கு முன் தயவுசெய்து',
      rateLimitedSuffix: 'வினாடிகள் காத்திருக்கவும்.',
      invalidPayload: 'கோரிக்கை தரவு செல்லாது.',
      invalidMode: 'தவறான உள்ளீட்டு முறை.',
      unsupportedLanguage: 'ஆதரிக்கப்படாத மொழி.',
      emptyContent: 'சோதிக்க உள்ளடக்கம் காலியாக இருக்கக் கூடாது.',
      contentTooLong: 'உள்ளடக்கம் 4,000 எழுத்து வரம்பை மீறியுள்ளது.',
      websiteUrlTooLong: 'இணையதள URL 500 எழுத்து வரம்பை மீறியுள்ளது.',
      emailSenderTooLong: 'மின்னஞ்சல் அனுப்புநர் 300 எழுத்து வரம்பை மீறியுள்ளது.',
      emailSubjectTooLong: 'மின்னஞ்சல் தலைப்பு 300 எழுத்து வரம்பை மீறியுள்ளது.',
      malformedJson: 'கோரிக்கை வடிவம் தவறானது அல்லது மிகப் பெரியது.',
      internalError: 'இப்போது பகுப்பாய்வை முடிக்க முடியவில்லை.',
      endpointNotFound: 'API முகவரி கிடைக்கவில்லை.',
      aiNotConfigured: 'AI சேவை தற்போது அமைக்கப்படவில்லை.',
      aiTimeout: 'AI மதிப்பாய்வு நேரம் முடிந்தது — விதி அடிப்படையிலான முடிவுகள் மட்டுமே காட்டப்படுகின்றன.',
      aiQuotaExceeded: 'AI சேவை தற்காலிகமாக நெரிசலாக உள்ளது (ஒதுக்கீட்டு வரம்பு எட்டப்பட்டது).',
      aiInvalidCredentials: 'AI சேவை சான்றுகளை இப்போது சரிபார்க்க முடியவில்லை.',
      aiUnreachable: 'AI சேவையை இப்போது அணுக முடியவில்லை.',
      aiEmptyResponse: 'AI-இலிருந்து வெற்று பதில் வந்தது.',
      aiInvalidResponse: 'AI பதிலை பாதுகாப்பாக சரிபார்க்க முடியவில்லை.',
      aiUnexpectedError: 'AI சேவையில் எதிர்பாராத பிழை — விதி அடிப்படையிலான முடிவுகள் மட்டுமே காட்டப்படுகின்றன.',
      aiNetworkError: 'AI மதிப்பாய்வுக்கு சேவையகத்தை அணுக முடியவில்லை — விதி அடிப்படையிலான முடிவுகள் மட்டுமே காட்டப்படுகின்றன.',
      disagreementDowngradeNote:
        'விதி சோதனைகளை விட AI மதிப்பாய்வு குறைந்த அபாயத்தைக் கண்டது. உங்கள் பாதுகாப்புக்காக கடுமையான விதி முடிவு தக்கவைக்கப்பட்டு இரு பார்வைகளும் காட்டப்படுகின்றன.',
      disagreementRaiseNote:
        'விதி மதிப்பெண்ணைத் தாண்டிய அபாயத்தை AI மதிப்பாய்வு குறிப்பிட்டது; இரு பார்வைகளும் கீழே காட்டப்பட்டுள்ளன.',
    },
  },

  gu: {
    unknownUrlDecision:
      'આ URL માં કોઈ રચનાત્મક ચેતવણી સંકેત મળ્યા નથી (0/100), પરંતુ આ એપ ફક્ત URL ની રચના તપાસે છે — સાઇટના માલિક, વિશ્વસનીયતા અથવા લાઇવ પેજની સામગ્રી ચકાસી શકતી નથી. ખોલતા પહેલા સરનામું અલગથી ચકાસો.',
    unknownUrlConfidenceReason:
      'નિયમ સ્કોર 0/100 છે કારણ કે કોઈ રચનાત્મક ચાલ મળી નથી, પરંતુ વિશ્વાસ ઓછો છે કારણ કે આ એપ ફક્ત URL ટેક્સ્ટ તપાસે છે અને ડોમેન માલિકી, પ્રતિષ્ઠા કે લાઇવ વેબપેજ ચકાસતી નથી.',
    unknownUrlCannotDetermine: [
      'આ એપ ફક્ત URL ની રચના તપાસે છે અને વેબસાઇટ ક્યારેય ખોલતી કે લોડ કરતી નથી, તેથી લાઇવ પેજ જોઈ શકાતું નથી.',
      'ફક્ત લિંકના ટેક્સ્ટ પરથી ડોમેનની માલિકી, ઉંમર કે વિશ્વસનીયતા સાબિત કરી શકાતી નથી.',
    ],
    unknownUrlWhatToVerify: [
      'લિંક પર ક્લિક કરવાને બદલે સત્તાવાર એપ, છાપેલા કાગળો અથવા તમારા વિશ્વસનીય બુકમાર્કમાંથી ડોમેનની ખાતરી કરો.',
      'જો વેબપેજનો ટેક્સ્ટ ઉપલબ્ધ હોય, તો વધુ સારી તપાસ માટે તેને વેબસાઇટ તપાસમાં URL સાથે પેસ્ટ કરો.',
      'અચકાસાયેલા વેબ સરનામા પર પાસવર્ડ, OTP, કાર્ડ વિગતો કે UPI PIN ક્યારેય દાખલ ન કરો.',
    ],
    unknownUrlSteps: [
      'સરનામાની અલગથી ખાતરી ન થાય ત્યાં સુધી લિંક ન ખોલો અને લૉગિન, OTP કે ચુકવણીની વિગતો ન આપો.',
      'સંબંધિત સંસ્થાની સત્તાવાર એપ વાપરો અથવા જાણીતું વેબ સરનામું જાતે ટાઇપ કરો.',
      'જો કોઈએ અચાનક આ લિંક મોકલી હોય, તો બીજા વિશ્વસનીય માધ્યમથી તેમની સાથે ખાતરી કરો.',
    ],
    cappedAt100Suffix: '100 પર મર્યાદિત',
    pointsShort: 'અંક',
    maskKindLabels: {
      email: 'ઇમેઇલ સરનામું',
      id_number: 'ઓળખ નંબર',
      phone: 'ફોન નંબર',
      account: 'ખાતા નંબર',
      otp_code: 'OTP/PIN કોડ',
    },
    inspectEvidencePrefix: 'હાઇલાઇટ કરેલા પુરાવાની તપાસ કરો',
    xrayKeyboardHint:
      'કીબોર્ડ ટિપ: હાઇલાઇટ્સ વચ્ચે જવા માટે ડાબી/જમણી એરો કી દબાવો, અથવા આગળ વધવા Tab દબાવો.',
    samplesCountTemplate: '{count} ઉદાહરણો',
    sampleLanguagePrefix: 'નમૂના ટેક્સ્ટ',
    sampleSwitchesUiPrefix: 'ઇન્ટરફેસ ભાષા બદલાશે',
    sampleLanguageNames: {
      english: 'અંગ્રેજી',
      hinglish: 'હિંગ્લિશ',
      telugu: 'તેલુગુ',
    },
    newSampleLabels: {
      'sample-hinglish-kyc': {
        label: 'હિંગ્લિશ KYC ચેતવણી (WhatsApp)',
        note: 'કાલ્પનિક હિંગ્લિશ WhatsApp સંદેશ જે બેંક ખાતું બંધ થવાની ધમકી આપી OTP માંગે છે.',
      },
      'sample-telugu-sms': {
        label: 'તેલુગુ બેંક ચેતવણી (SMS)',
        note: 'કાલ્પનિક તેલુગુ SMS સંદેશ જે તાત્કાલિક KYC અપડેટ, OTP અને ગુપ્તતા માંગે છે.',
      },
    },
    textOnlyScopeHeading: 'ટેક્સ્ટ અને રચના મર્યાદા (આ ટૂલ શું તપાસે છે)',
    textOnlyScopeBody:
      'તપાસ માટે સંદેશ, ઇમેઇલ, લિંક અથવા વેબપેજનો ટેક્સ્ટ પેસ્ટ કરો. આપેલી લિંક અને વેબસાઇટ ક્યારેય ખોલવામાં કે લોડ કરવામાં આવતી નથી. સ્ક્રીનશૉટ/ઇમેજ OCR અને QR કોડ સ્કેનિંગ હાલમાં ઉપલબ્ધ નથી; તે ભવિષ્યના સંભવિત કાર્ય તરીકે રાખવામાં આવ્યું છે.',
    server: {
      rateLimitedPrefix: 'ખૂબ વધુ વિનંતીઓ મોકલવામાં આવી છે. ફરી તપાસતા પહેલા કૃપા કરીને',
      rateLimitedSuffix: 'સેકન્ડ રાહ જુઓ.',
      invalidPayload: 'વિનંતીનો ડેટા અમાન્ય છે.',
      invalidMode: 'અમાન્ય ઇનપુટ મોડ.',
      unsupportedLanguage: 'અસમર્થિત ભાષા.',
      emptyContent: 'તપાસ માટે સામગ્રી ખાલી ન હોઈ શકે.',
      contentTooLong: 'સામગ્રી 4,000 અક્ષરોની મર્યાદા કરતાં વધુ છે.',
      websiteUrlTooLong: 'વેબસાઇટ URL 500 અક્ષરોની મર્યાદા કરતાં વધુ છે.',
      emailSenderTooLong: 'ઇમેઇલ મોકલનાર 300 અક્ષરોની મર્યાદા કરતાં વધુ છે.',
      emailSubjectTooLong: 'ઇમેઇલ વિષય 300 અક્ષરોની મર્યાદા કરતાં વધુ છે.',
      malformedJson: 'વિનંતી ખોટા ફોર્મેટમાં અથવા ખૂબ મોટી છે.',
      internalError: 'હાલમાં વિશ્લેષણ પૂર્ણ કરી શકાયું નથી.',
      endpointNotFound: 'API સરનામું મળ્યું નથી.',
      aiNotConfigured: 'AI સેવા હાલમાં કૉન્ફિગર કરેલી નથી.',
      aiTimeout: 'AI સમીક્ષાનો સમય પૂરો થયો — માત્ર નિયમ-આધારિત પરિણામો બતાવવામાં આવી રહ્યા છે.',
      aiQuotaExceeded: 'AI સેવા અસ્થાયી રૂપે વ્યસ્ત છે (કોટા મર્યાદા પૂરી થઈ).',
      aiInvalidCredentials: 'AI સેવાના પ્રમાણપત્રો હાલમાં ચકાસી શકાયા નથી.',
      aiUnreachable: 'AI સેવા સુધી હાલમાં પહોંચી શકાયું નથી.',
      aiEmptyResponse: 'AI તરફથી ખાલી જવાબ મળ્યો.',
      aiInvalidResponse: 'AI જવાબ સુરક્ષિત રીતે ચકાસી શકાયો નથી.',
      aiUnexpectedError: 'AI સેવામાં અણધારી ભૂલ આવી — માત્ર નિયમ-આધારિત પરિણામો બતાવવામાં આવી રહ્યા છે.',
      aiNetworkError: 'AI સમીક્ષા માટે સર્વર સુધી પહોંચી શકાયું નથી — માત્ર નિયમ-આધારિત પરિણામો બતાવવામાં આવી રહ્યા છે.',
      disagreementDowngradeNote:
        'AI સમીક્ષાને નિયમ-તપાસ કરતાં ઓછું જોખમ લાગ્યું. તમારી સુરક્ષા માટે કડક નિયમ-આધારિત નિર્ણય રાખવામાં આવ્યો છે અને બંને દ્રષ્ટિકોણ બતાવવામાં આવ્યા છે.',
      disagreementRaiseNote:
        'AI સમીક્ષાએ નિયમ સ્કોર ઉપરાંત સંભવિત જોખમ નોંધ્યું છે, તેથી બંને દ્રષ્ટિકોણ નીચે બતાવવામાં આવ્યા છે.',
    },
  },

  ur: {
    unknownUrlDecision:
      'اس URL میں ساخت کے لحاظ سے کوئی خطرناک علامت نہیں ملی (0/100)، لیکن یہ ایپ صرف URL کی ساخت جانچتی ہے — یہ ویب سائٹ کے مالک، ساکھ یا لائیو صفحے کے مواد کی تصدیق نہیں کر سکتی۔ کھولنے سے پہلے پتا الگ سے تصدیق کریں۔',
    unknownUrlConfidenceReason:
      'قواعد کا اسکور 0/100 ہے کیونکہ کوئی ساختی چال نہیں ملی، جبکہ اعتماد کم ہے کیونکہ یہ ایپ صرف URL متن کی ساخت جانچتی ہے اور ڈومین کی ملکیت، ساکھ یا لائیو ویب صفحہ نہیں جانچتی۔',
    unknownUrlCannotDetermine: [
      'یہ ایپ صرف URL کی ساخت جانچتی ہے اور ویب سائٹ کو کبھی نہیں کھولتی یا لوڈ کرتی، اس لیے لائیو صفحے کا مواد نہیں دیکھا جا سکتا۔',
      'صرف لنک کے متن سے ڈومین کی ملکیت، عمر یا اعتبار کی تصدیق ممکن نہیں۔',
    ],
    unknownUrlWhatToVerify: [
      'لنک پر کلک کرنے کے بجائے سرکاری ایپ، مطبوعہ کاغذات یا محفوظ بُک مارک سے ڈومین کی تصدیق کریں۔',
      'اگر ویب صفحے کا متن موجود ہے تو بہتر جانچ کے لیے اسے ویب سائٹ جانچ میں URL کے ساتھ پیسٹ کریں۔',
      'غیر مصدقہ ویب پتے پر کبھی پاس ورڈ، OTP، کارڈ تفصیلات یا UPI PIN درج نہ کریں۔',
    ],
    unknownUrlSteps: [
      'پتے کی الگ سے تصدیق ہونے تک لنک نہ کھولیں اور لاگ ان، OTP یا ادائیگی کی معلومات نہ دیں۔',
      'متعلقہ ادارے کی سرکاری ایپ استعمال کریں یا جانا پہچانا ویب پتا خود ٹائپ کریں۔',
      'اگر کسی نے یہ لنک اچانک بھیجا ہو تو کسی دوسرے قابلِ اعتماد ذریعے سے تصدیق کریں۔',
    ],
    cappedAt100Suffix: '100 تک محدود',
    pointsShort: 'نکات',
    maskKindLabels: {
      email: 'ای میل پتا',
      id_number: 'شناختی نمبر',
      phone: 'فون نمبر',
      account: 'اکاؤنٹ نمبر',
      otp_code: 'OTP/PIN کوڈ',
    },
    inspectEvidencePrefix: 'نمایاں کردہ ثبوت دیکھیں',
    xrayKeyboardHint:
      'کی بورڈ مشورہ: نمایاں حصوں کے درمیان جانے کے لیے دائیں/بائیں تیر کی کنجیاں دبائیں، یا آگے بڑھنے کے لیے Tab دبائیں۔',
    samplesCountTemplate: '{count} مثالیں',
    sampleLanguagePrefix: 'نمونہ متن',
    sampleSwitchesUiPrefix: 'انٹرفیس کی زبان تبدیل ہوگی',
    sampleLanguageNames: {
      english: 'انگریزی',
      hinglish: 'ہنگلش',
      telugu: 'تیلگو',
    },
    newSampleLabels: {
      'sample-hinglish-kyc': {
        label: 'ہنگلش KYC انتباہ (WhatsApp)',
        note: 'فرضی ہنگلش WhatsApp پیغام جو بینک اکاؤنٹ بند ہونے کی دھمکی دے کر OTP مانگتا ہے۔',
      },
      'sample-telugu-sms': {
        label: 'تیلگو بینک انتباہ (SMS)',
        note: 'فرضی تیلگو SMS پیغام جو فوری KYC اپ ڈیٹ، OTP اور رازداری کا مطالبہ کرتا ہے۔',
      },
    },
    textOnlyScopeHeading: 'متن اور ساخت کا دائرہ (یہ ٹول کیا جانچتا ہے)',
    textOnlyScopeBody:
      'تجزیے کے لیے پیغام، ای میل، لنک یا ویب صفحے کا متن پیسٹ کریں۔ دیے گئے لنکس اور ویب سائٹس کبھی نہیں کھولی جاتیں۔ اسکرین شاٹ/تصویر OCR اور QR کوڈ اسکیننگ فی الحال دستیاب نہیں؛ انہیں مستقبل کے ممکنہ کام کے طور پر رکھا گیا ہے۔',
    server: {
      rateLimitedPrefix: 'بہت زیادہ درخواستیں بھیجی گئی ہیں۔ براہِ کرم دوبارہ جانچنے سے پہلے',
      rateLimitedSuffix: 'سیکنڈ انتظار کریں۔',
      invalidPayload: 'درخواست کا ڈیٹا درست نہیں ہے۔',
      invalidMode: 'غلط ان پٹ موڈ منتخب کیا گیا ہے۔',
      unsupportedLanguage: 'یہ زبان معاون نہیں ہے۔',
      emptyContent: 'جانچ کے لیے مواد خالی نہیں ہو سکتا۔',
      contentTooLong: 'متن 4,000 حروف کی حد سے زیادہ ہے۔',
      websiteUrlTooLong: 'ویب سائٹ URL 500 حروف کی حد سے زیادہ ہے۔',
      emailSenderTooLong: 'ای میل بھیجنے والا 300 حروف کی حد سے زیادہ ہے۔',
      emailSubjectTooLong: 'ای میل کا موضوع 300 حروف کی حد سے زیادہ ہے۔',
      malformedJson: 'درخواست کی ساخت غلط یا حد سے زیادہ بڑی ہے۔',
      internalError: 'اس وقت تجزیہ مکمل نہیں کیا جا سکا۔',
      endpointNotFound: 'API پتا نہیں ملا۔',
      aiNotConfigured: 'AI سروس اس وقت کنفیگر نہیں ہے۔',
      aiTimeout: 'AI جائزے کا وقت ختم ہو گیا — صرف فوری قواعد پر مبنی نتائج دکھائے جا رہے ہیں۔',
      aiQuotaExceeded: 'AI سروس عارضی طور پر مصروف ہے (کوٹہ کی حد پوری ہو گئی)۔',
      aiInvalidCredentials: 'AI سروس کی اسناد کی تصدیق اس وقت نہیں ہو سکی۔',
      aiUnreachable: 'اس وقت AI سروس تک رسائی ممکن نہیں۔',
      aiEmptyResponse: 'AI سے خالی جواب موصول ہوا۔',
      aiInvalidResponse: 'AI کے جواب کی محفوظ تصدیق نہیں ہو سکی۔',
      aiUnexpectedError: 'AI سروس میں غیر متوقع خرابی آئی — صرف قواعد پر مبنی نتائج دکھائے جا رہے ہیں۔',
      aiNetworkError: 'AI جائزے کے لیے سرور تک رسائی نہیں ہو سکی — صرف قواعد پر مبنی نتائج دکھائے جا رہے ہیں۔',
      disagreementDowngradeNote:
        'AI جائزے نے قواعد کی جانچ سے کم خطرہ محسوس کیا۔ آپ کی حفاظت کے لیے سخت قواعدی فیصلہ برقرار رکھا گیا ہے اور دونوں آراء دکھائی گئی ہیں۔',
      disagreementRaiseNote:
        'AI جائزے نے قواعد کے اسکور کے علاوہ ممکنہ خطرہ نوٹ کیا ہے، اس لیے دونوں آراء نیچے دکھائی گئی ہیں۔',
    },
  },

  kn: {
    unknownUrlDecision:
      'ಈ URL ನಲ್ಲಿ ರಚನಾತ್ಮಕ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ (0/100), ಆದರೆ ಈ ಅಪ್ಲಿಕೇಶನ್ URL ರಚನೆಯನ್ನು ಮಾತ್ರ ಪರಿಶೀಲಿಸುತ್ತದೆ — ವೆಬ್‌ಸೈಟ್ ಮಾಲೀಕತ್ವ, ಖ್ಯಾತಿ ಅಥವಾ ಲೈವ್ ಪುಟದ ವಿಷಯವನ್ನು ದೃಢೀಕರಿಸಲಾಗುವುದಿಲ್ಲ. ತೆರೆಯುವ ಮೊದಲು ವಿಳಾಸವನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
    unknownUrlConfidenceReason:
      'ನಿಯಮ ಸ್ಕೋರ್ 0/100 ಏಕೆಂದರೆ ಯಾವುದೇ ರಚನಾತ್ಮಕ ತಂತ್ರಗಳು ಕಂಡುಬಂದಿಲ್ಲ, ಆದರೆ ವಿಶ್ವಾಸ ಮಟ್ಟ ಕಡಿಮೆ ಏಕೆಂದರೆ ಈ ಅಪ್ಲಿಕೇಶನ್ URL ಪಠ್ಯ ರಚನೆಯನ್ನು ಮಾತ್ರ ಪರಿಶೀಲಿಸುತ್ತದೆ ಮತ್ತು ಡೊಮೇನ್ ಮಾಲೀಕತ್ವ ಅಥವಾ ಲೈವ್ ಪುಟವನ್ನು ಪರಿಶೀಲಿಸುವುದಿಲ್ಲ.',
    unknownUrlCannotDetermine: [
      'ಈ ಅಪ್ಲಿಕೇಶನ್ URL ರಚನೆಯನ್ನು ಮಾತ್ರ ಪರಿಶೀಲಿಸುತ್ತದೆ ಮತ್ತು ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ಎಂದಿಗೂ ತೆರೆಯುವುದಿಲ್ಲ ಅಥವಾ ಲೋಡ್ ಮಾಡುವುದಿಲ್ಲ.',
      'ಲಿಂಕ್ ಪಠ್ಯದಿಂದ ಮಾತ್ರ ಡೊಮೇನ್ ಮಾಲೀಕತ್ವ, ವಯಸ್ಸು ಅಥವಾ ವಿಶ್ವಾಸಾರ್ಹತೆಯನ್ನು ದೃಢೀಕರಿಸಲಾಗುವುದಿಲ್ಲ.',
    ],
    unknownUrlWhatToVerify: [
      'ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡುವ ಬದಲು ಅಧಿಕೃತ ಅಪ್ಲಿಕೇಶನ್, ಮುದ್ರಿತ ದಾಖಲೆಗಳು ಅಥವಾ ನಿಮ್ಮ ಬುಕ್‌ಮಾರ್ಕ್ ಮೂಲಕ ಡೊಮೇನ್ ಪರಿಶೀಲಿಸಿ.',
      'ವೆಬ್‌ಪುಟದ ಪಠ್ಯ ಲಭ್ಯವಿದ್ದರೆ ಸಂಪೂರ್ಣ ಪರಿಶೀಲನೆಗಾಗಿ ವೆಬ್‌ಸೈಟ್ ಪರಿಶೀಲನೆಯಲ್ಲಿ URL ಜೊತೆಗೆ ಅಂಟಿಸಿ.',
      'ದೃಢೀಕರಿಸದ ವಿಳಾಸದಲ್ಲಿ ಪಾಸ್‌ವರ್ಡ್, OTP, ಕಾರ್ಡ್ ವಿವರಗಳು ಅಥವಾ UPI PIN ಎಂದಿಗೂ ನಮೂದಿಸಬೇಡಿ.',
    ],
    unknownUrlSteps: [
      'ವಿಳಾಸವನ್ನು ಪ್ರತ್ಯೇಕವಾಗಿ ದೃಢೀಕರಿಸುವವರೆಗೆ ಲಿಂಕ್ ತೆರೆಯಬೇಡಿ ಮತ್ತು ಲಾಗಿನ್, OTP ಅಥವಾ ಪಾವತಿ ವಿವರಗಳನ್ನು ನೀಡಬೇಡಿ.',
      'ಸಂಬಂಧಿತ ಸಂಸ್ಥೆಯ ಅಧಿಕೃತ ಅಪ್ಲಿಕೇಶನ್ ಅಥವಾ ನಿಮಗೆ ತಿಳಿದಿರುವ ವಿಳಾಸವನ್ನು ನೀವೇ ಟೈಪ್ ಮಾಡಿ ಬಳಸಿ.',
      'ಯಾರಾದರೂ ಅನಿರೀಕ್ಷಿತವಾಗಿ ಈ ಲಿಂಕ್ ಕಳುಹಿಸಿದ್ದರೆ ಬೇರೆ ವಿಶ್ವಾಸಾರ್ಹ ಮಾರ್ಗದ ಮೂಲಕ ದೃಢೀಕರಿಸಿ.',
    ],
    cappedAt100Suffix: '100 ಕ್ಕೆ ಸೀಮಿತ',
    pointsShort: 'ಅಂಕ',
    maskKindLabels: {
      email: 'ಇಮೇಲ್ ವಿಳಾಸ',
      id_number: 'ಗುರುತಿನ ಸಂಖ್ಯೆ',
      phone: 'ಫೋನ್ ಸಂಖ್ಯೆ',
      account: 'ಖಾತೆ ಸಂಖ್ಯೆ',
      otp_code: 'OTP/PIN ಕೋಡ್',
    },
    inspectEvidencePrefix: 'ಹೈಲೈಟ್ ಮಾಡಿದ ಸಾಕ್ಷ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿ',
    xrayKeyboardHint:
      'ಕೀಬೋರ್ಡ್ ಸಲಹೆ: ಹೈಲೈಟ್‌ಗಳ ನಡುವೆ ಚಲಿಸಲು ಎಡ/ಬಲ ಬಾಣದ ಕೀಗಳನ್ನು ಒತ್ತಿರಿ, ಅಥವಾ ಮುಂದುವರಿಯಲು Tab ಒತ್ತಿರಿ.',
    samplesCountTemplate: '{count} ಉದಾಹರಣೆಗಳು',
    sampleLanguagePrefix: 'ಮಾದರಿ ಪಠ್ಯ',
    sampleSwitchesUiPrefix: 'ಇಂಟರ್‌ಫೇಸ್ ಭಾಷೆ ಬದಲಾಗುತ್ತದೆ',
    sampleLanguageNames: {
      english: 'ಇಂಗ್ಲಿಷ್',
      hinglish: 'ಹಿಂಗ್ಲಿಷ್',
      telugu: 'ತೆಲುಗು',
    },
    newSampleLabels: {
      'sample-hinglish-kyc': {
        label: 'ಹಿಂಗ್ಲಿಷ್ KYC ಎಚ್ಚರಿಕೆ (WhatsApp)',
        note: 'ಬ್ಯಾಂಕ್ ಖಾತೆ ಬ್ಲಾಕ್ ಆಗುತ್ತದೆ ಎಂದು ಬೆದರಿಸಿ OTP ಕೇಳುವ ಕಾಲ್ಪನಿಕ ಹಿಂಗ್ಲಿಷ್ WhatsApp ಸಂದೇಶ.',
      },
      'sample-telugu-sms': {
        label: 'ತೆಲುಗು ಬ್ಯಾಂಕ್ ಎಚ್ಚರಿಕೆ (SMS)',
        note: 'ತುರ್ತು KYC ಅಪ್‌ಡೇಟ್, OTP ಮತ್ತು ಗೌಪ್ಯತೆ ಕೇಳುವ ಕಾಲ್ಪನಿಕ ತೆಲುಗು SMS ಸಂದೇಶ.',
      },
    },
    textOnlyScopeHeading: 'ಪಠ್ಯ ಮತ್ತು ರಚನಾ ವ್ಯಾಪ್ತಿ (ಈ ಸಾಧನ ಏನನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ)',
    textOnlyScopeBody:
      'ವಿಶ್ಲೇಷಣೆಗಾಗಿ ಸಂದೇಶ, ಇಮೇಲ್, ಲಿಂಕ್ ಅಥವಾ ವೆಬ್‌ಪುಟದ ಪಠ್ಯವನ್ನು ಅಂಟಿಸಿ. ನೀಡಿದ ಲಿಂಕ್‌ಗಳು ಮತ್ತು ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ಎಂದಿಗೂ ತೆರೆಯಲಾಗುವುದಿಲ್ಲ. ಸ್ಕ್ರೀನ್‌ಶಾಟ್/ಚಿತ್ರ OCR ಮತ್ತು QR ಕೋಡ್ ಸ್ಕ್ಯಾನಿಂಗ್ ಪ್ರಸ್ತುತ ಬೆಂಬಲಿತವಾಗಿಲ್ಲ; ಇವು ಭವಿಷ್ಯದ ಸಂಭವನೀಯ ಕೆಲಸಗಳಾಗಿವೆ.',
    server: {
      rateLimitedPrefix: 'ಹಲವು ವಿನಂತಿಗಳನ್ನು ಕಳುಹಿಸಲಾಗಿದೆ. ಮತ್ತೆ ಪರಿಶೀಲಿಸುವ ಮೊದಲು ದಯವಿಟ್ಟು',
      rateLimitedSuffix: 'ಸೆಕೆಂಡುಗಳು ಕಾಯಿರಿ.',
      invalidPayload: 'ಅಮಾನ್ಯ ವಿನಂತಿ ಡೇಟಾ.',
      invalidMode: 'ಅಮಾನ್ಯ ಇನ್‌ಪುಟ್ ಮೋಡ್.',
      unsupportedLanguage: 'ಬೆಂಬಲಿಸದ ಭಾಷೆ.',
      emptyContent: 'ಪರಿಶೀಲಿಸಲು ವಿಷಯ ಖಾಲಿ ಇರಬಾರದು.',
      contentTooLong: 'ವಿಷಯ 4,000 ಅಕ್ಷರಗಳ ಮಿತಿಯನ್ನು ಮೀರಿದೆ.',
      websiteUrlTooLong: 'ವೆಬ್‌ಸೈಟ್ URL 500 ಅಕ್ಷರಗಳ ಮಿತಿಯನ್ನು ಮೀರಿದೆ.',
      emailSenderTooLong: 'ಇಮೇಲ್ ಕಳುಹಿಸುವವರು 300 ಅಕ್ಷರಗಳ ಮಿತಿಯನ್ನು ಮೀರಿದೆ.',
      emailSubjectTooLong: 'ಇಮೇಲ್ ವಿಷಯ 300 ಅಕ್ಷರಗಳ ಮಿತಿಯನ್ನು ಮೀರಿದೆ.',
      malformedJson: 'ತಪ್ಪಾದ ಅಥವಾ ಅತಿಯಾದ ದೊಡ್ಡ ವಿನಂತಿ.',
      internalError: 'ಪ್ರಸ್ತುತ ವಿಶ್ಲೇಷಣೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
      endpointNotFound: 'API ವಿಳಾಸ ಕಂಡುಬಂದಿಲ್ಲ.',
      aiNotConfigured: 'AI ಸೇವೆ ಪ್ರಸ್ತುತ ಕಾನ್ಫಿಗರ್ ಆಗಿಲ್ಲ.',
      aiTimeout: 'AI ಪರಿಶೀಲನೆ ಸಮಯ ಮೀರಿದೆ — ನಿಯಮ-ಆಧಾರಿತ ಫಲಿತಾಂಶಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
      aiQuotaExceeded: 'AI ಸೇವೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ಕಾರ್ಯನಿರತವಾಗಿದೆ (ಕೋಟಾ ಮಿತಿ ತಲುಪಿದೆ).',
      aiInvalidCredentials: 'AI ಸೇವೆಯ ರುಜುವಾತುಗಳನ್ನು ಈಗ ಪರಿಶೀಲಿಸಲಾಗಲಿಲ್ಲ.',
      aiUnreachable: 'ಪ್ರಸ್ತುತ AI ಸೇವೆಯನ್ನು ತಲುಪಲಾಗಲಿಲ್ಲ.',
      aiEmptyResponse: 'AI ಯಿಂದ ಖಾಲಿ ಪ್ರತಿಕ್ರಿಯೆ ಬಂದಿದೆ.',
      aiInvalidResponse: 'AI ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ದೃಢೀಕರಿಸಲಾಗಲಿಲ್ಲ.',
      aiUnexpectedError: 'AI ಸೇವೆಯಲ್ಲಿ ಅನಿರೀಕ್ಷಿತ ದೋಷ — ನಿಯಮ-ಆಧಾರಿತ ಫಲಿತಾಂಶಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
      aiNetworkError: 'AI ಪರಿಶೀಲನೆಗಾಗಿ ಸರ್ವರ್ ತಲುಪಲಾಗಲಿಲ್ಲ — ನಿಯಮ-ಆಧಾರಿತ ಫಲಿತಾಂಶಗಳನ್ನು ಮಾತ್ರ ತೋರಿಸಲಾಗುತ್ತಿದೆ.',
      disagreementDowngradeNote:
        'AI ಪರಿಶೀಲನೆಯು ನಿಯಮ ತಪಾಸಣೆಗಿಂತ ಕಡಿಮೆ ಅಪಾಯವನ್ನು ಕಂಡಿದೆ. ನಿಮ್ಮ ಸುರಕ್ಷತೆಗಾಗಿ ಕಠಿಣ ನಿಯಮ-ಆಧಾರಿತ ತೀರ್ಪನ್ನು ಉಳಿಸಿಕೊಂಡು ಎರಡೂ ಅಭಿಪ್ರಾಯಗಳನ್ನು ತೋರಿಸಲಾಗಿದೆ.',
      disagreementRaiseNote:
        'AI ಪರಿಶೀಲನೆಯು ನಿಯಮ ಸ್ಕೋರ್ ಮೀರಿ ಸಂಭವನೀಯ ಅಪಾಯವನ್ನು ಗುರುತಿಸಿದೆ, ಆದ್ದರಿಂದ ಎರಡೂ ಅಭಿಪ್ರಾಯಗಳನ್ನು ಕೆಳಗೆ ತೋರಿಸಲಾಗಿದೆ.',
    },
  },

  or: {
    unknownUrlDecision:
      'ଏହି URL ରେ କୌଣସି ଗଠନଗତ ସତର୍କତା ଚିହ୍ନ ମିଳିଲା ନାହିଁ (0/100), କିନ୍ତୁ ଏହି ଆପ୍ କେବଳ URL ଗଠନ ଯାଞ୍ଚ କରେ — ସାଇଟ୍ ମାଲିକାନା, ବିଶ୍ୱସନୀୟତା କିମ୍ବା ଲାଇଭ୍ ପୃଷ୍ଠା ବିଷୟବସ୍ତୁ ଯାଞ୍ଚ କରିପାରେ ନାହିଁ। ଖୋଲିବା ପୂର୍ବରୁ ଠିକଣା ଅଲଗା ଭାବରେ ଯାଞ୍ଚ କରନ୍ତୁ।',
    unknownUrlConfidenceReason:
      'ନିୟମ ସ୍କୋର 0/100 କାରଣ କୌଣସି ଗଠନଗତ ଚତୁରତା ମିଳିଲା ନାହିଁ, କିନ୍ତୁ ବିଶ୍ୱାସ ସ୍ତର କମ୍ କାରଣ ଏହି ଆପ୍ କେବଳ URL ପାଠ୍ୟ ଗଠନ ଯାଞ୍ଚ କରେ ଏବଂ ଡୋମେନ୍ ମାଲିକାନା ବା ଲାଇଭ୍ ପୃଷ୍ଠା ଯାଞ୍ଚ କରେ ନାହିଁ।',
    unknownUrlCannotDetermine: [
      'ଏହି ଆପ୍ କେବଳ URL ଗଠନ ଯାଞ୍ଚ କରେ ଏବଂ ୱେବସାଇଟ୍ କେବେ ଖୋଲେ କିମ୍ବା ଲୋଡ୍ କରେ ନାହିଁ।',
      'କେବଳ ଲିଙ୍କ୍ ପାଠ୍ୟରୁ ଡୋମେନ୍ ମାଲିକାନା, ବୟସ କିମ୍ବା ବିଶ୍ୱସନୀୟତା ନିଶ୍ଚିତ କରାଯାଇପାରିବ ନାହିଁ।',
    ],
    unknownUrlWhatToVerify: [
      'ଲିଙ୍କ୍ କ୍ଲିକ୍ କରିବା ବଦଳରେ ସରକାରୀ ଆପ୍, ମୁଦ୍ରିତ କାଗଜପତ୍ର କିମ୍ବା ନିଜ ବୁକମାର୍କ ମାଧ୍ୟମରେ ଡୋମେନ୍ ଯାଞ୍ଚ କରନ୍ତୁ।',
      'ୱେବପୃଷ୍ଠାର ପାଠ୍ୟ ଥିଲେ ସମ୍ପୂର୍ଣ୍ଣ ଯାଞ୍ଚ ପାଇଁ ୱେବସାଇଟ୍ ଯାଞ୍ଚରେ URL ସହିତ ପେଷ୍ଟ କରନ୍ତୁ।',
      'ଅଯାଞ୍ଚିତ ଠିକଣାରେ ପାସୱାର୍ଡ, OTP, କାର୍ଡ ବିବରଣୀ କିମ୍ବା UPI PIN କେବେ ଦିଅନ୍ତୁ ନାହିଁ।',
    ],
    unknownUrlSteps: [
      'ଠିକଣା ଅଲଗା ଭାବରେ ନିଶ୍ଚିତ ନ ହେବା ପର୍ଯ୍ୟନ୍ତ ଲିଙ୍କ୍ ଖୋଲନ୍ତୁ ନାହିଁ ଏବଂ ଲଗଇନ୍, OTP ବା ପେମେଣ୍ଟ ତଥ୍ୟ ଦିଅନ୍ତୁ ନାହିଁ।',
      'ସମ୍ପୃକ୍ତ ସଂସ୍ଥାର ସରକାରୀ ଆପ୍ କିମ୍ବା ଜଣାଶୁଣା ୱେବ୍ ଠିକଣା ନିଜେ ଟାଇପ୍ କରି ବ୍ୟବହାର କରନ୍ତୁ।',
      'ଅଚାନକ ଏହି ଲିଙ୍କ୍ ଆସିଥିଲେ ଅନ୍ୟ ଏକ ବିଶ୍ୱସନୀୟ ମାଧ୍ୟମରେ ନିଶ୍ଚିତ ହୁଅନ୍ତୁ।',
    ],
    cappedAt100Suffix: '100 ରେ ସୀମିତ',
    pointsShort: 'ଅଙ୍କ',
    maskKindLabels: {
      email: 'ଇମେଲ୍ ଠିକଣା',
      id_number: 'ପରିଚୟ ନମ୍ବର',
      phone: 'ଫୋନ୍ ନମ୍ବର',
      account: 'ଖାତା ନମ୍ବର',
      otp_code: 'OTP/PIN କୋଡ୍',
    },
    inspectEvidencePrefix: 'ହାଇଲାଇଟ୍ ହୋଇଥିବା ପ୍ରମାଣ ଦେଖନ୍ତୁ',
    xrayKeyboardHint:
      'କିବୋର୍ଡ ଟିପ୍: ହାଇଲାଇଟ୍ ମଧ୍ୟରେ ଯିବାକୁ ବାମ/ଡାହାଣ ତୀର ଚାବି ଦବାନ୍ତୁ, କିମ୍ବା ଆଗକୁ ଯିବାକୁ Tab ଦବାନ୍ତୁ।',
    samplesCountTemplate: '{count} ଉଦାହରଣ',
    sampleLanguagePrefix: 'ନମୁନା ପାଠ୍ୟ',
    sampleSwitchesUiPrefix: 'ଇଣ୍ଟରଫେସ୍ ଭାଷା ବଦଳିବ',
    sampleLanguageNames: {
      english: 'ଇଂରାଜୀ',
      hinglish: 'ହିଙ୍ଗଲିଶ୍',
      telugu: 'ତେଲୁଗୁ',
    },
    newSampleLabels: {
      'sample-hinglish-kyc': {
        label: 'ହିଙ୍ଗଲିଶ୍ KYC ସତର୍କତା (WhatsApp)',
        note: 'ବ୍ୟାଙ୍କ ଖାତା ବନ୍ଦ ହେବାର ଭୟ ଦେଖାଇ OTP ମାଗୁଥିବା କାଳ୍ପନିକ ହିଙ୍ଗଲିଶ୍ WhatsApp ବାର୍ତ୍ତା।',
      },
      'sample-telugu-sms': {
        label: 'ତେଲୁଗୁ ବ୍ୟାଙ୍କ ସତର୍କତା (SMS)',
        note: 'ତୁରନ୍ତ KYC ଅପଡେଟ୍, OTP ଏବଂ ଗୋପନୀୟତା ଦାବି କରୁଥିବା କାଳ୍ପନିକ ତେଲୁଗୁ SMS ବାର୍ତ୍ତା।',
      },
    },
    textOnlyScopeHeading: 'ପାଠ୍ୟ ଓ ଗଠନ ପରିସର (ଏହି ଟୁଲ୍ କ’ଣ ଯାଞ୍ଚ କରେ)',
    textOnlyScopeBody:
      'ବିଶ୍ଳେଷଣ ପାଇଁ ବାର୍ତ୍ତା, ଇମେଲ୍, ଲିଙ୍କ୍ କିମ୍ବା ୱେବପୃଷ୍ଠାର ପାଠ୍ୟ ପେଷ୍ଟ କରନ୍ତୁ। ଦିଆଯାଇଥିବା ଲିଙ୍କ୍ ଓ ୱେବସାଇଟ୍ କେବେ ଖୋଲାଯାଏ ନାହିଁ। ସ୍କ୍ରିନସଟ୍/ଛବି OCR ଏବଂ QR କୋଡ୍ ସ୍କାନିଂ ବର୍ତ୍ତମାନ ଉପଲବ୍ଧ ନୁହେଁ; ଏଗୁଡ଼ିକ ଭବିଷ୍ୟତର ସମ୍ଭାବ୍ୟ କାର୍ଯ୍ୟ ଭାବେ ରଖାଯାଇଛି।',
    server: {
      rateLimitedPrefix: 'ଅତ୍ୟଧିକ ଅନୁରୋଧ ପଠାଯାଇଛି। ପୁଣି ଯାଞ୍ଚ କରିବା ପୂର୍ବରୁ ଦୟାକରି',
      rateLimitedSuffix: 'ସେକେଣ୍ଡ ଅପେକ୍ଷା କରନ୍ତୁ।',
      invalidPayload: 'ଅନୁରୋଧ ତଥ୍ୟ ଅମାନ୍ୟ।',
      invalidMode: 'ଅମାନ୍ୟ ଇନପୁଟ୍ ମୋଡ୍।',
      unsupportedLanguage: 'ଅସମର୍ଥିତ ଭାଷା।',
      emptyContent: 'ଯାଞ୍ଚ ପାଇଁ ବିଷୟବସ୍ତୁ ଖାଲି ହୋଇପାରିବ ନାହିଁ।',
      contentTooLong: 'ବିଷୟବସ୍ତୁ 4,000 ଅକ୍ଷର ସୀମା ଅତିକ୍ରମ କରିଛି।',
      websiteUrlTooLong: 'ୱେବସାଇଟ୍ URL 500 ଅକ୍ଷର ସୀମା ଅତିକ୍ରମ କରିଛି।',
      emailSenderTooLong: 'ଇମେଲ୍ ପ୍ରେରକ 300 ଅକ୍ଷର ସୀମା ଅତିକ୍ରମ କରିଛି।',
      emailSubjectTooLong: 'ଇମେଲ୍ ବିଷୟ 300 ଅକ୍ଷର ସୀମା ଅତିକ୍ରମ କରିଛି।',
      malformedJson: 'ଅନୁରୋଧ ତ୍ରୁଟିପୂର୍ଣ୍ଣ କିମ୍ବା ଅତ୍ୟଧିକ ବଡ଼।',
      internalError: 'ବର୍ତ୍ତମାନ ବିଶ୍ଳେଷଣ ସମ୍ପୂର୍ଣ୍ଣ ହୋଇପାରିଲା ନାହିଁ।',
      endpointNotFound: 'API ଠିକଣା ମିଳିଲା ନାହିଁ।',
      aiNotConfigured: 'AI ସେବା ବର୍ତ୍ତମାନ କନଫିଗର ହୋଇନାହିଁ।',
      aiTimeout: 'AI ସମୀକ୍ଷା ସମୟ ଶେଷ ହେଲା — କେବଳ ନିୟମ-ଆଧାରିତ ଫଳାଫଳ ଦେଖାଯାଉଛି।',
      aiQuotaExceeded: 'AI ସେବା ଅସ୍ଥାୟୀ ଭାବେ ବ୍ୟସ୍ତ ଅଛି (କୋଟା ସୀମା ପୂରଣ ହେଲା)।',
      aiInvalidCredentials: 'AI ସେବା ପ୍ରମାଣପତ୍ର ବର୍ତ୍ତମାନ ଯାଞ୍ଚ ହୋଇପାରିଲା ନାହିଁ।',
      aiUnreachable: 'AI ସେବା ସହିତ ବର୍ତ୍ତମାନ ଯୋଗାଯୋଗ ହୋଇପାରିଲା ନାହିଁ।',
      aiEmptyResponse: 'AI ରୁ ଖାଲି ଉତ୍ତର ଆସିଲା।',
      aiInvalidResponse: 'AI ଉତ୍ତର ସୁରକ୍ଷିତ ଭାବେ ଯାଞ୍ଚ ହୋଇପାରିଲା ନାହିଁ।',
      aiUnexpectedError: 'AI ସେବାରେ ଅପ୍ରତ୍ୟାଶିତ ତ୍ରୁଟି — କେବଳ ନିୟମ-ଆଧାରିତ ଫଳାଫଳ ଦେଖାଯାଉଛି।',
      aiNetworkError: 'AI ସମୀକ୍ଷା ପାଇଁ ସର୍ଭର ସହିତ ଯୋଗାଯୋଗ ହୋଇପାରିଲା ନାହିଁ — କେବଳ ନିୟମ-ଆଧାରିତ ଫଳାଫଳ ଦେଖାଯାଉଛି।',
      disagreementDowngradeNote:
        'ନିୟମ-ଯାଞ୍ଚ ତୁଳନାରେ AI ସମୀକ୍ଷା କମ୍ ବିପଦ ଦେଖିଲା। ଆପଣଙ୍କ ସୁରକ୍ଷା ପାଇଁ କଠୋର ନିୟମ-ଆଧାରିତ ନିଷ୍ପତ୍ତି ରଖାଯାଇଛି ଏବଂ ଉଭୟ ମତ ଦେଖାଯାଇଛି।',
      disagreementRaiseNote:
        'ନିୟମ ସ୍କୋର ବାହାରେ AI ସମୀକ୍ଷା ସମ୍ଭାବ୍ୟ ବିପଦ ଦେଖିଛି, ତେଣୁ ଉଭୟ ମତ ତଳେ ଦେଖାଯାଇଛି।',
    },
  },

  ml: {
    unknownUrlDecision:
      'ഈ URL-ൽ ഘടനാപരമായ മുന്നറിയിപ്പ് സൂചനകൾ കണ്ടില്ല (0/100), എന്നാൽ ഈ ആപ്പ് URL ഘടന മാത്രമാണ് പരിശോധിക്കുന്നത് — സൈറ്റിന്റെ ഉടമസ്ഥത, വിശ്വാസ്യത, അല്ലെങ്കിൽ ലൈവ് പേജിലെ ഉള്ളടക്കം സ്ഥിരീകരിക്കാൻ കഴിയില്ല. തുറക്കുന്നതിന് മുമ്പ് വിലാസം പ്രത്യേകം ഉറപ്പാക്കുക.',
    unknownUrlConfidenceReason:
      'നിയമ സ്കോർ 0/100 ആണ് കാരണം ഘടനാപരമായ തന്ത്രങ്ങൾ കണ്ടില്ല, എന്നാൽ ആത്മവിശ്വാസം കുറവാണ് കാരണം ഈ ആപ്പ് URL ടെക്സ്റ്റ് ഘടന മാത്രമേ പരിശോധിക്കൂ; ഡൊമെയ്ൻ ഉടമസ്ഥതയോ ലൈവ് പേജോ പരിശോധിക്കുന്നില്ല.',
    unknownUrlCannotDetermine: [
      'ഈ ആപ്പ് URL ഘടന മാത്രമാണ് പരിശോധിക്കുന്നത്; വെബ്സൈറ്റ് ഒരിക്കലും തുറക്കുകയോ ലോഡ് ചെയ്യുകയോ ചെയ്യുന്നില്ല.',
      'ലിങ്ക് ടെക്സ്റ്റിൽ നിന്ന് മാത്രം ഡൊമെയ്ൻ ഉടമസ്ഥത, പഴക്കം, അല്ലെങ്കിൽ വിശ്വാസ്യത ഉറപ്പിക്കാൻ കഴിയില്ല.',
    ],
    unknownUrlWhatToVerify: [
      'ലിങ്കിൽ ക്ലിക്ക് ചെയ്യാതെ ഔദ്യോഗിക ആപ്പ്, അച്ചടിച്ച രേഖകൾ, അല്ലെങ്കിൽ സുരക്ഷിത ബുക്ക്‌മാർക്ക് വഴി ഡൊമെയ്ൻ ഉറപ്പാക്കുക.',
      'വെബ്‌പേജിലെ ടെക്സ്റ്റ് ലഭ്യമാണെങ്കിൽ പൂർണ്ണ പരിശോധനയ്ക്ക് വെബ്‌സൈറ്റ് പരിശോധനയിൽ URL-നോടൊപ്പം ഒട്ടിക്കുക.',
      'സ്ഥിരീകരിക്കാത്ത വിലാസത്തിൽ പാസ്‌വേഡ്, OTP, കാർഡ് വിവരങ്ങൾ, അല്ലെങ്കിൽ UPI PIN നൽകരുത്.',
    ],
    unknownUrlSteps: [
      'വിലാസം പ്രത്യേകം ഉറപ്പാക്കുന്നത് വരെ ലിങ്ക് തുറക്കുകയോ ലോഗിൻ, OTP, പണമടയ്ക്കൽ വിവരങ്ങൾ നൽകുകയോ ചെയ്യരുത്.',
      'ബന്ധപ്പെട്ട സ്ഥാപനത്തിന്റെ ഔദ്യോഗിക ആപ്പ് അല്ലെങ്കിൽ അറിയാവുന്ന വെബ് വിലാസം സ്വയം ടൈപ്പ് ചെയ്ത് ഉപയോഗിക്കുക.',
      'അപ്രതീക്ഷിതമായി ലഭിച്ച ലിങ്കാണെങ്കിൽ മറ്റൊരു വിശ്വസനീയ മാർഗ്ഗത്തിലൂടെ സ്ഥിരീകരിക്കുക.',
    ],
    cappedAt100Suffix: '100-ൽ പരിമിതപ്പെടുത്തി',
    pointsShort: 'പോയിന്റ്',
    maskKindLabels: {
      email: 'ഇമെയിൽ വിലാസം',
      id_number: 'ഐഡി നമ്പർ',
      phone: 'ഫോൺ നമ്പർ',
      account: 'അക്കൗണ്ട് നമ്പർ',
      otp_code: 'OTP/PIN കോഡ്',
    },
    inspectEvidencePrefix: 'ഹൈലൈറ്റ് ചെയ്ത തെളിവ് പരിശോധിക്കുക',
    xrayKeyboardHint:
      'കീബോർഡ് സൂചന: ഹൈലൈറ്റുകൾക്കിടയിൽ നീങ്ങാൻ ഇടത്/വലത് ആരോ കീകൾ അമർത്തുക, അല്ലെങ്കിൽ തുടരാൻ Tab അമർത്തുക.',
    samplesCountTemplate: '{count} ഉദാഹരണങ്ങൾ',
    sampleLanguagePrefix: 'മാതൃക ടെക്സ്റ്റ്',
    sampleSwitchesUiPrefix: 'ഇന്റർഫേസ് ഭാഷ മാറും',
    sampleLanguageNames: {
      english: 'ഇംഗ്ലീഷ്',
      hinglish: 'ഹിംഗ്ലീഷ്',
      telugu: 'തെലുങ്ക്',
    },
    newSampleLabels: {
      'sample-hinglish-kyc': {
        label: 'ഹിംഗ്ലീഷ് KYC മുന്നറിയിപ്പ് (WhatsApp)',
        note: 'ബാങ്ക് അക്കൗണ്ട് ബ്ലോക്ക് ആകുമെന്ന് ഭീഷണിപ്പെടുത്തി OTP ചോദിക്കുന്ന സാങ്കൽപ്പിക ഹിംഗ്ലീഷ് WhatsApp സന്ദേശം.',
      },
      'sample-telugu-sms': {
        label: 'തെലുങ്ക് ബാങ്ക് മുന്നറിയിപ്പ് (SMS)',
        note: 'അടിയന്തര KYC അപ്‌ഡേറ്റ്, OTP, രഹസ്യസ്വഭാവം ആവശ്യപ്പെടുന്ന സാങ്കൽപ്പിക തെലുങ്ക് SMS സന്ദേശം.',
      },
    },
    textOnlyScopeHeading: 'ടെക്സ്റ്റ് & ഘടനാ പരിധി (ഈ ടൂൾ പരിശോധിക്കുന്നത്)',
    textOnlyScopeBody:
      'പരിശോധനയ്ക്കായി സന്ദേശം, ഇമെയിൽ, ലിങ്ക് അല്ലെങ്കിൽ വെബ്‌പേജ് ടെക്സ്റ്റ് ഒട്ടിക്കുക. നൽകുന്ന ലിങ്കുകളും വെബ്സൈറ്റുകളും ഒരിക്കലും തുറക്കുകയോ ലോഡ് ചെയ്യുകയോ ചെയ്യുന്നില്ല. സ്‌ക്രീൻഷോട്ട്/ചിത്രം OCR, QR കോഡ് സ്കാനിംഗ് എന്നിവ നിലവിൽ ലഭ്യമല്ല; അവ ഭാവിയിലെ സാധ്യമായ വികസനമായി കണക്കാക്കുന്നു.',
    server: {
      rateLimitedPrefix: 'വളരെയധികം അഭ്യർത്ഥനകൾ അയച്ചു. വീണ്ടും പരിശോധിക്കുന്നതിന് മുമ്പ് ദയവായി',
      rateLimitedSuffix: 'സെക്കൻഡ് കാത്തിരിക്കുക.',
      invalidPayload: 'അഭ്യർത്ഥന ഡാറ്റ അസാധുവാണ്.',
      invalidMode: 'അസാധുവായ ഇൻപുട്ട് മോഡ്.',
      unsupportedLanguage: 'പിന്തുണയില്ലാത്ത ഭാഷ.',
      emptyContent: 'പരിശോധിക്കാൻ ഉള്ളടക്കം ശൂന്യമായിരിക്കരുത്.',
      contentTooLong: 'ഉള്ളടക്കം 4,000 അക്ഷര പരിധി കവിഞ്ഞു.',
      websiteUrlTooLong: 'വെബ്സൈറ്റ് URL 500 അക്ഷര പരിധി കവിഞ്ഞു.',
      emailSenderTooLong: 'ഇമെയിൽ അയച്ചയാൾ 300 അക്ഷര പരിധി കവിഞ്ഞു.',
      emailSubjectTooLong: 'ഇമെയിൽ വിഷയം 300 അക്ഷര പരിധി കവിഞ്ഞു.',
      malformedJson: 'തെറ്റായ അല്ലെങ്കിൽ വളരെ വലിയ അഭ്യർത്ഥന.',
      internalError: 'ഇപ്പോൾ വിശകലനം പൂർത്തിയാക്കാനായില്ല.',
      endpointNotFound: 'API വിലാസം കണ്ടെത്തിയില്ല.',
      aiNotConfigured: 'AI സേവനം നിലവിൽ ക്രമീകരിച്ചിട്ടില്ല.',
      aiTimeout: 'AI അവലോകന സമയം കഴിഞ്ഞു — നിയമ-അടിസ്ഥാന ഫലങ്ങൾ മാത്രം കാണിക്കുന്നു.',
      aiQuotaExceeded: 'AI സേവനം താൽക്കാലികമായി തിരക്കിലാണ് (ക്വോട്ട പരിധി എത്തി).',
      aiInvalidCredentials: 'AI സേവന യോഗ്യതകൾ ഇപ്പോൾ സ്ഥിരീകരിക്കാനായില്ല.',
      aiUnreachable: 'AI സേവനത്തിലേക്ക് ഇപ്പോൾ എത്താനായില്ല.',
      aiEmptyResponse: 'AI-യിൽ നിന്ന് ശൂന്യമായ മറുപടി ലഭിച്ചു.',
      aiInvalidResponse: 'AI മറുപടി സുരക്ഷിതമായി സ്ഥിരീകരിക്കാനായില്ല.',
      aiUnexpectedError: 'AI സേവനത്തിൽ അപ്രതീക്ഷിത പിശക് — നിയമ-അടിസ്ഥാന ഫലങ്ങൾ മാത്രം കാണിക്കുന്നു.',
      aiNetworkError: 'AI അവലോകനത്തിനായി സെർവറിലേക്ക് എത്താനായില്ല — നിയമ-അടിസ്ഥാന ഫലങ്ങൾ മാത്രം കാണിക്കുന്നു.',
      disagreementDowngradeNote:
        'നിയമ പരിശോധനകളേക്കാൾ കുറഞ്ഞ അപകടസാധ്യതയാണ് AI അവലോകനം കണ്ടത്. നിങ്ങളുടെ സുരക്ഷയ്ക്കായി കർശനമായ നിയമ വിധി നിലനിർത്തുകയും ഇരു കാഴ്ചപ്പാടുകളും കാണിക്കുകയും ചെയ്യുന്നു.',
      disagreementRaiseNote:
        'നിയമ സ്കോറിന് പുറമേയുള്ള സാധ്യമായ അപകടസാധ്യത AI അവലോകനം ചൂണ്ടിക്കാട്ടി; ഇരു കാഴ്ചപ്പാടുകളും താഴെ കാണിച്ചിരിക്കുന്നു.',
    },
  },

  pa: {
    unknownUrlDecision:
      'ਇਸ URL ਵਿੱਚ ਕੋਈ ਢਾਂਚਾਗਤ ਚੇਤਾਵਨੀ ਸੰਕੇਤ ਨਹੀਂ ਮਿਲੇ (0/100), ਪਰ ਇਹ ਐਪ ਸਿਰਫ਼ URL ਦੀ ਬਣਤਰ ਜਾਂਚਦੀ ਹੈ — ਇਹ ਸਾਈਟ ਦੇ ਮਾਲਕ, ਭਰੋਸੇਯੋਗਤਾ ਜਾਂ ਲਾਈਵ ਪੰਨੇ ਦੀ ਸਮੱਗਰੀ ਦੀ ਪੁਸ਼ਟੀ ਨਹੀਂ ਕਰ ਸਕਦੀ। ਖੋਲ੍ਹਣ ਤੋਂ ਪਹਿਲਾਂ ਪਤਾ ਵੱਖਰੇ ਤੌਰ ਤੇ ਜਾਂਚੋ।',
    unknownUrlConfidenceReason:
      'ਨਿਯਮ ਸਕੋਰ 0/100 ਹੈ ਕਿਉਂਕਿ ਕੋਈ ਢਾਂਚਾਗਤ ਚਾਲ ਨਹੀਂ ਮਿਲੀ, ਪਰ ਭਰੋਸਾ ਪੱਧਰ ਘੱਟ ਹੈ ਕਿਉਂਕਿ ਇਹ ਐਪ ਸਿਰਫ਼ URL ਟੈਕਸਟ ਦੀ ਬਣਤਰ ਜਾਂਚਦੀ ਹੈ ਅਤੇ ਡੋਮੇਨ ਮਾਲਕੀ ਜਾਂ ਲਾਈਵ ਵੈੱਬਪੇਜ ਦੀ ਜਾਂਚ ਨਹੀਂ ਕਰਦੀ।',
    unknownUrlCannotDetermine: [
      'ਇਹ ਐਪ ਸਿਰਫ਼ URL ਦੀ ਬਣਤਰ ਜਾਂਚਦੀ ਹੈ ਅਤੇ ਵੈੱਬਸਾਈਟ ਕਦੇ ਖੋਲ੍ਹਦੀ ਜਾਂ ਲੋਡ ਨਹੀਂ ਕਰਦੀ।',
      'ਸਿਰਫ਼ ਲਿੰਕ ਟੈਕਸਟ ਤੋਂ ਡੋਮੇਨ ਦੀ ਮਾਲਕੀ, ਉਮਰ ਜਾਂ ਭਰੋਸੇਯੋਗਤਾ ਸਾਬਤ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ।',
    ],
    unknownUrlWhatToVerify: [
      'ਲਿੰਕ ਤੇ ਕਲਿੱਕ ਕਰਨ ਦੀ ਬਜਾਏ ਅਧਿਕਾਰਤ ਐਪ, ਛਪੇ ਕਾਗਜ਼ਾਂ ਜਾਂ ਆਪਣੇ ਸੁਰੱਖਿਅਤ ਬੁੱਕਮਾਰਕ ਤੋਂ ਡੋਮੇਨ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ।',
      'ਜੇ ਵੈੱਬਪੇਜ ਦਾ ਟੈਕਸਟ ਉਪਲਬਧ ਹੈ, ਤਾਂ ਪੂਰੀ ਜਾਂਚ ਲਈ ਉਸ ਨੂੰ ਵੈੱਬਸਾਈਟ ਜਾਂਚ ਵਿੱਚ URL ਨਾਲ ਪੇਸਟ ਕਰੋ।',
      'ਗੈਰ-ਤਸਦੀਕਸ਼ੁਦਾ ਪਤੇ ਤੇ ਕਦੇ ਪਾਸਵਰਡ, OTP, ਕਾਰਡ ਵੇਰਵੇ ਜਾਂ UPI PIN ਨਾ ਭਰੋ।',
    ],
    unknownUrlSteps: [
      'ਪਤੇ ਦੀ ਵੱਖਰੇ ਤੌਰ ਤੇ ਪੁਸ਼ਟੀ ਹੋਣ ਤੱਕ ਲਿੰਕ ਨਾ ਖੋਲ੍ਹੋ ਅਤੇ ਲੌਗਇਨ, OTP ਜਾਂ ਭੁਗਤਾਨ ਵੇਰਵੇ ਨਾ ਦਿਓ।',
      'ਸੰਬੰਧਿਤ ਸੰਸਥਾ ਦੀ ਅਧਿਕਾਰਤ ਐਪ ਵਰਤੋ ਜਾਂ ਜਾਣਿਆ-ਪਛਾਣਿਆ ਵੈੱਬ ਪਤਾ ਖ਼ੁਦ ਟਾਈਪ ਕਰੋ।',
      'ਜੇ ਕਿਸੇ ਨੇ ਇਹ ਲਿੰਕ ਅਚਾਨਕ ਭੇਜਿਆ ਹੈ, ਤਾਂ ਕਿਸੇ ਹੋਰ ਭਰੋਸੇਯੋਗ ਤਰੀਕੇ ਨਾਲ ਪੁਸ਼ਟੀ ਕਰੋ।',
    ],
    cappedAt100Suffix: '100 ਤੱਕ ਸੀਮਤ',
    pointsShort: 'ਅੰਕ',
    maskKindLabels: {
      email: 'ਈਮੇਲ ਪਤਾ',
      id_number: 'ਪਛਾਣ ਨੰਬਰ',
      phone: 'ਫ਼ੋਨ ਨੰਬਰ',
      account: 'ਖਾਤਾ ਨੰਬਰ',
      otp_code: 'OTP/PIN ਕੋਡ',
    },
    inspectEvidencePrefix: 'ਹਾਈਲਾਈਟ ਕੀਤੇ ਸਬੂਤ ਦੀ ਜਾਂਚ ਕਰੋ',
    xrayKeyboardHint:
      'ਕੀਬੋਰਡ ਸੁਝਾਅ: ਹਾਈਲਾਈਟਸ ਵਿਚਕਾਰ ਜਾਣ ਲਈ ਖੱਬੀ/ਸੱਜੀ ਤੀਰ ਕੁੰਜੀ ਦਬਾਓ, ਜਾਂ ਅੱਗੇ ਵਧਣ ਲਈ Tab ਦਬਾਓ।',
    samplesCountTemplate: '{count} ਉਦਾਹਰਣਾਂ',
    sampleLanguagePrefix: 'ਨਮੂਨਾ ਟੈਕਸਟ',
    sampleSwitchesUiPrefix: 'ਇੰਟਰਫੇਸ ਭਾਸ਼ਾ ਬਦਲੇਗੀ',
    sampleLanguageNames: {
      english: 'ਅੰਗਰੇਜ਼ੀ',
      hinglish: 'ਹਿੰਗਲਿਸ਼',
      telugu: 'ਤੇਲਗੂ',
    },
    newSampleLabels: {
      'sample-hinglish-kyc': {
        label: 'ਹਿੰਗਲਿਸ਼ KYC ਚੇਤਾਵਨੀ (WhatsApp)',
        note: 'ਕਾਲਪਨਿਕ ਹਿੰਗਲਿਸ਼ WhatsApp ਸੁਨੇਹਾ ਜੋ ਬੈਂਕ ਖਾਤਾ ਬੰਦ ਹੋਣ ਦਾ ਡਰ ਦਿਖਾ ਕੇ OTP ਮੰਗਦਾ ਹੈ।',
      },
      'sample-telugu-sms': {
        label: 'ਤੇਲਗੂ ਬੈਂਕ ਚੇਤਾਵਨੀ (SMS)',
        note: 'ਕਾਲਪਨਿਕ ਤੇਲਗੂ SMS ਸੁਨੇਹਾ ਜੋ ਤੁਰੰਤ KYC ਅਪਡੇਟ, OTP ਅਤੇ ਗੁਪਤਤਾ ਦੀ ਮੰਗ ਕਰਦਾ ਹੈ।',
      },
    },
    textOnlyScopeHeading: 'ਟੈਕਸਟ ਅਤੇ ਬਣਤਰ ਦਾਇਰਾ (ਇਹ ਟੂਲ ਕੀ ਜਾਂਚਦਾ ਹੈ)',
    textOnlyScopeBody:
      'ਜਾਂਚ ਲਈ ਸੁਨੇਹਾ, ਈਮੇਲ, ਲਿੰਕ ਜਾਂ ਵੈੱਬਪੇਜ ਦਾ ਟੈਕਸਟ ਪੇਸਟ ਕਰੋ। ਦਿੱਤੇ ਲਿੰਕ ਅਤੇ ਵੈੱਬਸਾਈਟਾਂ ਕਦੇ ਖੋਲ੍ਹੀਆਂ ਜਾਂ ਲੋਡ ਨਹੀਂ ਕੀਤੀਆਂ ਜਾਂਦੀਆਂ। ਸਕ੍ਰੀਨਸ਼ੌਟ/ਤਸਵੀਰ OCR ਅਤੇ QR ਕੋਡ ਸਕੈਨਿੰਗ ਫਿਲਹਾਲ ਉਪਲਬਧ ਨਹੀਂ ਹਨ; ਇਹ ਭਵਿੱਖ ਦੇ ਸੰਭਾਵੀ ਕੰਮ ਵਜੋਂ ਰੱਖੇ ਗਏ ਹਨ।',
    server: {
      rateLimitedPrefix: 'ਬਹੁਤ ਜ਼ਿਆਦਾ ਬੇਨਤੀਆਂ ਭੇਜੀਆਂ ਗਈਆਂ ਹਨ। ਦੁਬਾਰਾ ਜਾਂਚਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਰਪਾ ਕਰਕੇ',
      rateLimitedSuffix: 'ਸਕਿੰਟ ਉਡੀਕ ਕਰੋ।',
      invalidPayload: 'ਬੇਨਤੀ ਦਾ ਡਾਟਾ ਅਵੈਧ ਹੈ।',
      invalidMode: 'ਅਵੈਧ ਇਨਪੁਟ ਮੋਡ।',
      unsupportedLanguage: 'ਗੈਰ-ਸਮਰਥਿਤ ਭਾਸ਼ਾ।',
      emptyContent: 'ਜਾਂਚ ਲਈ ਸਮੱਗਰੀ ਖਾਲੀ ਨਹੀਂ ਹੋ ਸਕਦੀ।',
      contentTooLong: 'ਸਮੱਗਰੀ 4,000 ਅੱਖਰਾਂ ਦੀ ਸੀਮਾ ਤੋਂ ਵੱਧ ਹੈ।',
      websiteUrlTooLong: 'ਵੈੱਬਸਾਈਟ URL 500 ਅੱਖਰਾਂ ਦੀ ਸੀਮਾ ਤੋਂ ਵੱਧ ਹੈ।',
      emailSenderTooLong: 'ਈਮੇਲ ਭੇਜਣ ਵਾਲਾ 300 ਅੱਖਰਾਂ ਦੀ ਸੀਮਾ ਤੋਂ ਵੱਧ ਹੈ।',
      emailSubjectTooLong: 'ਈਮੇਲ ਵਿਸ਼ਾ 300 ਅੱਖਰਾਂ ਦੀ ਸੀਮਾ ਤੋਂ ਵੱਧ ਹੈ।',
      malformedJson: 'ਬੇਨਤੀ ਗਲਤ ਜਾਂ ਬਹੁਤ ਵੱਡੀ ਹੈ।',
      internalError: 'ਇਸ ਵੇਲੇ ਵਿਸ਼ਲੇਸ਼ਣ ਪੂਰਾ ਨਹੀਂ ਹੋ ਸਕਿਆ।',
      endpointNotFound: 'API ਪਤਾ ਨਹੀਂ ਮਿਲਿਆ।',
      aiNotConfigured: 'AI ਸੇਵਾ ਇਸ ਵੇਲੇ ਕੌਂਫਿਗਰ ਨਹੀਂ ਹੈ।',
      aiTimeout: 'AI ਸਮੀਖਿਆ ਦਾ ਸਮਾਂ ਸਮਾਪਤ ਹੋ ਗਿਆ — ਸਿਰਫ਼ ਨਿਯਮ-ਆਧਾਰਿਤ ਨਤੀਜੇ ਦਿਖਾਏ ਜਾ ਰਹੇ ਹਨ।',
      aiQuotaExceeded: 'AI ਸੇਵਾ ਅਸਥਾਈ ਤੌਰ ਤੇ ਰੁੱਝੀ ਹੋਈ ਹੈ (ਕੋਟਾ ਸੀਮਾ ਪੂਰੀ ਹੋ ਗਈ)।',
      aiInvalidCredentials: 'AI ਸੇਵਾ ਦੇ ਪ੍ਰਮਾਣ-ਪੱਤਰ ਇਸ ਵੇਲੇ ਤਸਦੀਕ ਨਹੀਂ ਹੋ ਸਕੇ।',
      aiUnreachable: 'AI ਸੇਵਾ ਤੱਕ ਇਸ ਵੇਲੇ ਪਹੁੰਚ ਨਹੀਂ ਹੋ ਸਕੀ।',
      aiEmptyResponse: 'AI ਤੋਂ ਖਾਲੀ ਜਵਾਬ ਮਿਲਿਆ।',
      aiInvalidResponse: 'AI ਜਵਾਬ ਨੂੰ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਤਸਦੀਕ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ।',
      aiUnexpectedError: 'AI ਸੇਵਾ ਵਿੱਚ ਅਚਾਨਕ ਗਲਤੀ ਆਈ — ਸਿਰਫ਼ ਨਿਯਮ-ਆਧਾਰਿਤ ਨਤੀਜੇ ਦਿਖਾਏ ਜਾ ਰਹੇ ਹਨ।',
      aiNetworkError: 'AI ਸਮੀਖਿਆ ਲਈ ਸਰਵਰ ਤੱਕ ਪਹੁੰਚ ਨਹੀਂ ਹੋ ਸਕੀ — ਸਿਰਫ਼ ਨਿਯਮ-ਆਧਾਰਿਤ ਨਤੀਜੇ ਦਿਖਾਏ ਜਾ ਰਹੇ ਹਨ।',
      disagreementDowngradeNote:
        'AI ਸਮੀਖਿਆ ਨੇ ਨਿਯਮ-ਜਾਂਚ ਨਾਲੋਂ ਘੱਟ ਖ਼ਤਰਾ ਦੇਖਿਆ। ਤੁਹਾਡੀ ਸੁਰੱਖਿਆ ਲਈ ਸਖ਼ਤ ਨਿਯਮ-ਆਧਾਰਿਤ ਫ਼ੈਸਲਾ ਰੱਖਿਆ ਗਿਆ ਹੈ ਅਤੇ ਦੋਵੇਂ ਪੱਖ ਦਿਖਾਏ ਗਏ ਹਨ।',
      disagreementRaiseNote:
        'AI ਸਮੀਖਿਆ ਨੇ ਨਿਯਮ ਸਕੋਰ ਤੋਂ ਇਲਾਵਾ ਸੰਭਾਵੀ ਖ਼ਤਰਾ ਨੋਟ ਕੀਤਾ ਹੈ, ਇਸ ਲਈ ਦੋਵੇਂ ਪੱਖ ਹੇਠਾਂ ਦਿਖਾਏ ਗਏ ਹਨ।',
    },
  },

  as: {
    unknownUrlDecision:
      'এই URL-ত কোনো গঠনগত সতৰ্কতা চিহ্ন পোৱা নগ’ল (0/100), কিন্তু এই এপটোৱে কেৱল URL-ৰ গঠন পৰীক্ষা কৰে — ছাইটৰ মালিকীস্বত্ব, বিশ্বাসযোগ্যতা বা লাইভ পেজৰ বিষয়বস্তু নিশ্চিত কৰিব নোৱাৰে। খোলাৰ আগতে ঠিকনাটো বেলেগে যাচাই কৰক।',
    unknownUrlConfidenceReason:
      'নিয়ম স্ক’ৰ 0/100 কাৰণ কোনো গঠনগত কৌশল পোৱা নগ’ল, কিন্তু আস্থা কম কাৰণ এই এপটোৱে কেৱল URL টেক্সটৰ গঠন পৰীক্ষা কৰে আৰু ড’মেইন মালিকীস্বত্ব বা লাইভ পেজ যাচাই নকৰে।',
    unknownUrlCannotDetermine: [
      'এই এপটোৱে কেৱল URL-ৰ গঠন পৰীক্ষা কৰে আৰু ৱেবছাইট কেতিয়াও নোখোলে বা ল’ড নকৰে।',
      'কেৱল লিংক টেক্সট চাই ড’মেইনৰ মালিকীস্বত্ব, বয়স বা বিশ্বাসযোগ্যতা নিশ্চিত কৰিব নোৱাৰি।',
    ],
    unknownUrlWhatToVerify: [
      'লিংকত ক্লিক নকৰি চৰকাৰী এপ, ছপা কাগজ বা নিজৰ সুৰক্ষিত বুকমাৰ্কৰ পৰা ড’মেইনটো নিশ্চিত কৰক।',
      'ৱেবপেজৰ লিখা থাকিলে সম্পূৰ্ণ পৰীক্ষাৰ বাবে ৱেবছাইট পৰীক্ষাত URL-ৰ সৈতে পেষ্ট কৰক।',
      'অযাচাইকৃত ঠিকনাত কেতিয়াও পাছৱৰ্ড, OTP, কাৰ্ডৰ তথ্য বা UPI PIN নিদিব।',
    ],
    unknownUrlSteps: [
      'ঠিকনাটো বেলেগে নিশ্চিত নকৰালৈকে লিংক নোখোলিব আৰু লগইন, OTP বা পেমেণ্ট তথ্য নিদিব।',
      'সংশ্লিষ্ট প্ৰতিষ্ঠানৰ চৰকাৰী এপ বা চিনাকি ৱেব ঠিকনা নিজে টাইপ কৰি ব্যৱহাৰ কৰক।',
      'হঠাৎ কোনোবাই এই লিংক পঠিয়ালে আন এটা বিশ্বাসযোগ্য মাধ্যমৰ জৰিয়তে নিশ্চিত হওক।',
    ],
    cappedAt100Suffix: '100-ত সীমাবদ্ধ',
    pointsShort: 'পইণ্ট',
    maskKindLabels: {
      email: 'ইমেইল ঠিকনা',
      id_number: 'পৰিচয় নম্বৰ',
      phone: 'ফোন নম্বৰ',
      account: 'একাউণ্ট নম্বৰ',
      otp_code: 'OTP/PIN ক’ড',
    },
    inspectEvidencePrefix: 'হাইলাইট কৰা প্ৰমাণ চাওক',
    xrayKeyboardHint:
      'কীব’ৰ্ড পৰামৰ্শ: হাইলাইটসমূহৰ মাজত যাবলৈ বাওঁ/সোঁ কাঁড় চাবি টিপক, বা আগবাঢ়িবলৈ Tab টিপক।',
    samplesCountTemplate: '{count}টা উদাহৰণ',
    sampleLanguagePrefix: 'নমুনা লিখা',
    sampleSwitchesUiPrefix: 'ইণ্টাৰফেচ ভাষা সলনি হ’ব',
    sampleLanguageNames: {
      english: 'ইংৰাজী',
      hinglish: 'হিংলিছ',
      telugu: 'তেলেগু',
    },
    newSampleLabels: {
      'sample-hinglish-kyc': {
        label: 'হিংলিছ KYC সতৰ্কবাণী (WhatsApp)',
        note: 'বেংক একাউণ্ট বন্ধ কৰাৰ ভয় দেখুৱাই OTP বিচৰা কাল্পনিক হিংলিছ WhatsApp বাৰ্তা।',
      },
      'sample-telugu-sms': {
        label: 'তেলেগু বেংক সতৰ্কবাণী (SMS)',
        note: 'জৰুৰী KYC আপডেট, OTP আৰু গোপনীয়তা বিচৰা কাল্পনিক তেলেগু SMS বাৰ্তা।',
      },
    },
    textOnlyScopeHeading: 'লিখা আৰু গঠন পৰিসৰ (এই সঁজুলিয়ে কি পৰীক্ষা কৰে)',
    textOnlyScopeBody:
      'বিশ্লেষণৰ বাবে বাৰ্তা, ইমেইল, লিংক বা ৱেবপেজৰ লিখা পেষ্ট কৰক। দিয়া লিংক আৰু ৱেবছাইটসমূহ কেতিয়াও খোলা বা ল’ড কৰা নহয়। স্ক্ৰীনশ্বট/ছবি OCR আৰু QR ক’ড স্কেনিং বৰ্তমান সমৰ্থিত নহয়; এইবোৰ ভৱিষ্যতৰ সম্ভাৱ্য কাম হিচাপে ৰখা হৈছে।',
    server: {
      rateLimitedPrefix: 'অত্যধিক অনুৰোধ পঠিওৱা হৈছে। পুনৰ পৰীক্ষা কৰাৰ আগতে অনুগ্ৰহ কৰি',
      rateLimitedSuffix: 'ছেকেণ্ড অপেক্ষা কৰক।',
      invalidPayload: 'অনুৰোধৰ তথ্য অবৈধ।',
      invalidMode: 'অবৈধ ইনপুট ম’ড।',
      unsupportedLanguage: 'অসমৰ্থিত ভাষা।',
      emptyContent: 'পৰীক্ষাৰ বাবে বিষয়বস্তু খালী হ’ব নোৱাৰে।',
      contentTooLong: 'বিষয়বস্তু 4,000 আখৰৰ সীমা অতিক্ৰম কৰিছে।',
      websiteUrlTooLong: 'ৱেবছাইট URL 500 আখৰৰ সীমা অতিক্ৰম কৰিছে।',
      emailSenderTooLong: 'ইমেইল প্ৰেৰক 300 আখৰৰ সীমা অতিক্ৰম কৰিছে।',
      emailSubjectTooLong: 'ইমেইল বিষয় 300 আখৰৰ সীমা অতিক্ৰম কৰিছে।',
      malformedJson: 'অনুৰোধটো ত্ৰুটিপূৰ্ণ বা অতি ডাঙৰ।',
      internalError: 'এই মুহূৰ্তত বিশ্লেষণ সম্পূৰ্ণ কৰিব পৰা নগ’ল।',
      endpointNotFound: 'API ঠিকনা পোৱা নগ’ল।',
      aiNotConfigured: 'AI সেৱা বৰ্তমান কনফিগাৰ কৰা হোৱা নাই।',
      aiTimeout: 'AI পৰ্যালোচনাৰ সময় শেষ হ’ল — কেৱল নিয়ম-ভিত্তিক ফলাফল দেখুওৱা হৈছে।',
      aiQuotaExceeded: 'AI সেৱা সাময়িকভাৱে ব্যস্ত (ক’টা সীমা পূৰ্ণ হ’ল)।',
      aiInvalidCredentials: 'AI সেৱাৰ প্ৰমাণপত্ৰ বৰ্তমান যাচাই কৰিব পৰা নগ’ল।',
      aiUnreachable: 'AI সেৱালৈ বৰ্তমান সংযোগ স্থাপন কৰিব পৰা নগ’ল।',
      aiEmptyResponse: 'AI-ৰ পৰা খালী উত্তৰ আহিল।',
      aiInvalidResponse: 'AI উত্তৰ সুৰক্ষিতভাৱে যাচাই কৰিব পৰা নগ’ল।',
      aiUnexpectedError: 'AI সেৱাত অপ্ৰত্যাশিত ত্ৰুটি — কেৱল নিয়ম-ভিত্তিক ফলাফল দেখুওৱা হৈছে।',
      aiNetworkError: 'AI পৰ্যালোচনাৰ বাবে ছাৰ্ভাৰলৈ সংযোগ নহ’ল — কেৱল নিয়ম-ভিত্তিক ফলাফল দেখুওৱা হৈছে।',
      disagreementDowngradeNote:
        'নিয়ম-পৰীক্ষাতকৈ AI পৰ্যালোচনাই কম বিপদ দেখিলে। আপোনাৰ সুৰক্ষাৰ বাবে কঠোৰ নিয়ম-ভিত্তিক সিদ্ধান্ত ৰখা হৈছে আৰু দুয়োটা মত দেখুওৱা হৈছে।',
      disagreementRaiseNote:
        'নিয়ম স্ক’ৰৰ বাহিৰেও AI পৰ্যালোচনাই সম্ভাৱ্য বিপদ লক্ষ্য কৰিছে, সেয়ে দুয়োটা মত তলত দেখুওৱা হৈছে।',
    },
  },
};
