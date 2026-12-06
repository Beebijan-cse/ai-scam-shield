import type { LanguageCode, RuleFinding } from '../types.ts';
import { RULE_COPY_A, type LocalizedRuleText, type RuleCopyMap } from './ruleCopyA.ts';
import { RULE_COPY_B } from './ruleCopyB.ts';
import { RULE_COPY_C } from './ruleCopyC.ts';
import { getStage1Copy } from './stage1Copy.ts';

const EXTRA_RULE_COPY_BY_LANG: Record<LanguageCode, RuleCopyMap> = {
  en: {
    url_encoded_obfuscation: {
      factorName: 'Heavily encoded or disguised link path or redirect destination',
      explanation:
        'This link hides readable words or an external redirect address behind percent-encoding, a common phishing disguise.',
    },
    unicode_obfuscation: {
      factorName: 'Hidden invisible or text-direction characters disguising text',
      explanation:
        'Invisible characters or text-direction overrides were inserted to disguise words or file names and bypass scam checks.',
    },
    email_urgent_subject: {
      factorName: 'High-pressure urgency in the email subject line',
      explanation:
        'Urgent subject lines like "Final Notice" are used to create stress and rush you into opening risky attachments or links without checking the sender.',
    },
  },
  hi: {
    url_encoded_obfuscation: {
      factorName: 'लिंक का पता या रीडायरेक्ट छिपाने के लिए जटिल एन्कोडिंग',
      explanation:
        'इस लिंक में असली शब्द या बाहरी वेबसाइट का पता प्रतिशत-एन्कोडिंग के पीछे छिपाया गया है, जो फ़िशिंग का सामान्य तरीका है।',
    },
    unicode_obfuscation: {
      factorName: 'शब्दों या फ़ाइल नाम को छिपाने के लिए अदृश्य वर्णों का उपयोग',
      explanation:
        'जाँच से बचने के लिए शब्दों या फ़ाइल नाम में अदृश्य अक्षर या दिशा बदलने वाले चिह्न डाले गए हैं।',
    },
    email_urgent_subject: {
      factorName: 'ईमेल के विषय (Subject) में अत्यधिक जल्दबाज़ी का दबाव',
      explanation:
        '"Final Notice" जैसे दबाव वाले विषय आपको घबराकर बिना जांच किए लिंक या अटैचमेंट खोलने के लिए मजबूर करने को लिखे जाते हैं।',
    },
  },
  bn: {
    url_encoded_obfuscation: {
      factorName: 'লিঙ্কের পথ বা রিডাইরেক্ট লুকাতে জটিল এনকোডিং',
      explanation:
        'এই লিঙ্কটি আসল শব্দ বা বাহ্যিক ওয়েবসাইটের ঠিকানা পার্সেন্ট-এনকোডিংয়ের আড়ালে লুকিয়েছে, যা ফিশিংয়ের পরিচিত কৌশল।',
    },
    unicode_obfuscation: {
      factorName: 'লেখা বা ফাইলের নাম আড়াল করতে অদৃশ্য অক্ষরের ব্যবহার',
      explanation:
        'সতর্কতা এড়াতে শব্দের ভেতর অদৃশ্য অক্ষর বা টেক্সট-ডিরেকশন নিয়ন্ত্রণ চিহ্ন বসানো হয়েছে।',
    },
    email_urgent_subject: {
      factorName: 'ইমেলের বিষয়ে (Subject) তীব্র তাড়াহুড়োর চাপ',
      explanation:
        '"Final Notice"-এর মতো জরুরি বিষয় ব্যবহার করে আতঙ্ক তৈরি করা হয় যাতে আপনি প্রেরক যাচাই না করেই ফাইল বা লিংক খোলেন।',
    },
  },
  mr: {
    url_encoded_obfuscation: {
      factorName: 'लिंकचा पत्ता किंवा रीडायरेक्ट लपवण्यासाठी गुंतागुंतीचे एन्कोडिंग',
      explanation:
        'या लिंकमध्ये खरे शब्द किंवा बाहेरील वेब पत्ता पर्सेंट-एन्कोडिंगमागे लपवला आहे, जो फिशिंगचा सामान्य मार्ग आहे.',
    },
    unicode_obfuscation: {
      factorName: 'शब्द किंवा फाइलचे नाव लपवण्यासाठी अदृश्य अक्षरांचा वापर',
      explanation:
        'तपासणी टाळण्यासाठी शब्दांमध्ये अदृश्य अक्षरे किंवा मजकूर दिशा बदलणारी चिन्हे घातली आहेत.',
    },
    email_urgent_subject: {
      factorName: 'ईमेलच्या विषयात (Subject) तातडीचा दबाव',
      explanation:
        '"Final Notice" सारखे दबावाचे विषय घाई निर्माण करून प्रेषक न तपासता लिंक किंवा फाइल उघडण्यास प्रवृत्त करतात.',
    },
  },
  te: {
    url_encoded_obfuscation: {
      factorName: 'లింక్ మార్గం లేదా రీడైరెక్ట్ దాచడానికి సంక్లిష్ట ఎన్కోడింగ్',
      explanation:
        'ఈ లింక్ అసలు పదాలు లేదా మరొక వెబ్‌సైట్ చిరునామాను పర్సెంట్-ఎన్కోడింగ్ వెనుక దాచింది; ఇది ఫిషింగ్‌లో సాధారణ మోసం.',
    },
    unicode_obfuscation: {
      factorName: 'పదాలు లేదా ఫైల్ పేరును దాచడానికి అదృశ్య అక్షరాల వినియోగం',
      explanation:
        'తనిఖీలను తప్పించుకోవడానికి పదాల మధ్య అదృశ్య అక్షరాలు లేదా దిశ మార్చే సంకేతాలు చొప్పించబడ్డాయి.',
    },
    email_urgent_subject: {
      factorName: 'ఇమెయిల్ సబ్జెక్ట్‌లో అత్యవసర ఒత్తిడి',
      explanation:
        '"Final Notice" వంటి అత్యవసర శీర్షికలు ఆందోళన కలిగించి, పంపినవారిని సరిచూడకుండానే అటాచ్‌మెంట్ లేదా లింక్ తెరిచేలా చేస్తాయి.',
    },
  },
  ta: {
    url_encoded_obfuscation: {
      factorName: 'இணைப்பு பாதை அல்லது திசைமாற்றலை மறைக்கும் குறியாக்கம்',
      explanation:
        'இந்த இணைப்பு உண்மையான சொற்கள் அல்லது வெளி இணைய முகவரியை சதவீத-குறியாக்கத்தின் பின்னால் மறைக்கிறது; இது பொதுவான ஃபிஷிங் தந்திரம்.',
    },
    unicode_obfuscation: {
      factorName: 'சொற்கள் அல்லது கோப்புப் பெயரை மறைக்கும் கண்ணுக்குத் தெரியாத எழுத்துகள்',
      explanation:
        'சோதனையைத் தவிர்க்க சொற்கள் அல்லது கோப்புப் பெயர்களில் கண்ணுக்குத் தெரியாத எழுத்துகள் சேர்க்கப்பட்டுள்ளன.',
    },
    email_urgent_subject: {
      factorName: 'மின்னஞ்சல் தலைப்பில் (Subject) அவசர அழுத்தம்',
      explanation:
        '"Final Notice" போன்ற அவசரத் தலைப்புகள் பதற்றத்தை உருவாக்கி அனுப்புநரைச் சரிபார்க்காமல் கோப்பு அல்லது இணைப்பைத் திறக்கத் தூண்டுகின்றன.',
    },
  },
  gu: {
    url_encoded_obfuscation: {
      factorName: 'લિંકનો માર્ગ અથવા રીડાયરેક્ટ છુપાવવા માટે જટિલ એન્કોડિંગ',
      explanation:
        'આ લિંક અસલી શબ્દો અથવા બહારના વેબ સરનામાને પર્સેન્ટ-એન્કોડિંગ પાછળ છુપાવે છે, જે ફિશિંગની સામાન્ય રીત છે.',
    },
    unicode_obfuscation: {
      factorName: 'શબ્દો અથવા ફાઇલનું નામ છુપાવવા અદૃશ્ય અક્ષરોનો ઉપયોગ',
      explanation:
        'તપાસથી બચવા માટે શબ્દોમાં અદૃશ્ય અક્ષરો અથવા દિશા બદલતા ચિહ્નો મૂકવામાં આવ્યા છે.',
    },
    email_urgent_subject: {
      factorName: 'ઇમેઇલ વિષયમાં (Subject) તાત્કાલિક દબાણ',
      explanation:
        '"Final Notice" જેવા ઉતાવળિયા વિષયો ગભરાટ ઊભો કરીને મોકલનારની તપાસ કર્યા વિના ફાઇલ કે લિંક ખોલાવવા માટે વપરાય છે.',
    },
  },
  ur: {
    url_encoded_obfuscation: {
      factorName: 'لنک کا راستہ یا ری ڈائریکٹ چھپانے کے لیے پیچیدہ انکوڈنگ',
      explanation:
        'یہ لنک اصل الفاظ یا کسی بیرونی ویب پتے کو پرسنٹ انکوڈنگ کے پیچھے چھپاتا ہے، جو فشنگ کی عام چال ہے۔',
    },
    unicode_obfuscation: {
      factorName: 'الفاظ یا فائل کا نام چھپانے کے لیے پوشیدہ حروف کا استعمال',
      explanation:
        'جانچ سے بچنے کے لیے الفاظ یا فائل کے نام میں پوشیدہ حروف یا سمت بدلنے والی علامات شامل کی گئی ہیں۔',
    },
    email_urgent_subject: {
      factorName: 'ای میل کے موضوع (Subject) میں شدید عجلت کا دباؤ',
      explanation:
        '"Final Notice" جیسے فوری موضوعات گھبراہٹ پیدا کرنے کے لیے استعمال ہوتے ہیں تاکہ آپ بھیجنے والے کی جانچ کیے بغیر فائل یا لنک کھول لیں۔',
    },
  },
  kn: {
    url_encoded_obfuscation: {
      factorName: 'ಲಿಂಕ್ ಮಾರ್ಗ ಅಥವಾ ಮರುನಿರ್ದೇಶನವನ್ನು ಮರೆಮಾಡುವ ಎನ್ಕೋಡಿಂಗ್',
      explanation:
        'ಈ ಲಿಂಕ್ ನಿಜವಾದ ಪದಗಳು ಅಥವಾ ಬಾಹ್ಯ ವೆಬ್ ವಿಳಾಸವನ್ನು ಪರ್ಸೆಂಟ್-ಎನ್ಕೋಡಿಂಗ್ ಹಿಂದೆ ಮರೆಮಾಡುತ್ತದೆ; ಇದು ಫಿಶಿಂಗ್ ತಂತ್ರವಾಗಿದೆ.',
    },
    unicode_obfuscation: {
      factorName: 'ಪದಗಳು ಅಥವಾ ಫೈಲ್ ಹೆಸರನ್ನು ಮರೆಮಾಡುವ ಅದೃಶ್ಯ ಅಕ್ಷರಗಳು',
      explanation:
        'ಪರಿಶೀಲನೆಯನ್ನು ತಪ್ಪಿಸಲು ಪದಗಳು ಅಥವಾ ಫೈಲ್ ಹೆಸರುಗಳ ನಡುವೆ ಅದೃಶ್ಯ ಅಕ್ಷರಗಳನ್ನು ಸೇರಿಸಲಾಗಿದೆ.',
    },
    email_urgent_subject: {
      factorName: 'ಇಮೇಲ್ ವಿಷಯದಲ್ಲಿ (Subject) ತೀವ್ರ ತುರ್ತು ಒತ್ತಡ',
      explanation:
        '"Final Notice" ನಂತಹ ತುರ್ತು ಶೀರ್ಷಿಕೆಗಳು ಆತಂಕ ಹುಟ್ಟಿಸಿ, ಕಳುಹಿಸುವವರನ್ನು ಪರಿಶೀಲಿಸದೆ ಅಪಾಯಕಾರಿ ಫೈಲ್ ಅಥವಾ ಲಿಂಕ್ ತೆರೆಯುವಂತೆ ಒತ್ತಾಯಿಸುತ್ತವೆ.',
    },
  },
  or: {
    url_encoded_obfuscation: {
      factorName: 'ଲିଙ୍କ୍ ପଥ କିମ୍ବା ରିଡାଇରେକ୍ଟ ଲୁଚାଇବା ପାଇଁ ଜଟିଳ ଏନକୋଡିଂ',
      explanation:
        'ଏହି ଲିଙ୍କ୍ ପ୍ରକୃତ ଶବ୍ଦ କିମ୍ବା ବାହ୍ୟ ୱେବ୍ ଠିକଣାକୁ ପର୍ସେଣ୍ଟ-ଏନକୋଡିଂ ପଛରେ ଲୁଚାଇଛି, ଯାହା ଫିସିଂର ଏକ ସାଧାରଣ କୌଶଳ।',
    },
    unicode_obfuscation: {
      factorName: 'ଶବ୍ଦ କିମ୍ବା ଫାଇଲ୍ ନାମ ଲୁଚାଇବା ପାଇଁ ଅଦୃଶ୍ୟ ଅକ୍ଷରର ବ୍ୟବହାର',
      explanation:
        'ଯାଞ୍ଚରୁ ବଞ୍ଚିବା ପାଇଁ ଶବ୍ଦ କିମ୍ବା ଫାଇଲ୍ ନାମ ଭିତରେ ଅଦୃଶ୍ୟ ଅକ୍ଷର କିମ୍ବା ଦିଗ ବଦଳାଇବା ଚିହ୍ନ ଦିଆଯାଇଛି।',
    },
    email_urgent_subject: {
      factorName: 'ଇମେଲ୍ ବିଷୟରେ (Subject) ଅତ୍ୟଧିକ ତତ୍କାଳ ଚାପ',
      explanation:
        '"Final Notice" ପରି ଜରୁରୀ ବିଷୟ ବ୍ୟବହାର କରି ଭୟ ସୃଷ୍ଟି କରାଯାଏ ଯାହାଦ୍ୱାରା ଆପଣ ପ୍ରେରକ ଯାଞ୍ଚ ନ କରି ଫାଇଲ୍ ବା ଲିଙ୍କ୍ ଖୋଲନ୍ତି।',
    },
  },
  ml: {
    url_encoded_obfuscation: {
      factorName: 'ലിങ്ക് പാതയോ റീഡയറക്‌ടോ മറയ്ക്കാൻ സങ്കീർണ്ണ എൻകോഡിംഗ്',
      explanation:
        'ഈ ലിങ്ക് യഥാർത്ഥ വാക്കുകളോ മറ്റൊരു വെബ് വിലാസമോ പെർസെന്റ്-എൻകോഡിംഗിന് പിന്നിൽ മറയ്ക്കുന്നു; ഇത് സാധാരണ ഫിഷിംഗ് തന്ത്രമാണ്.',
    },
    unicode_obfuscation: {
      factorName: 'വാക്കുകളോ ഫയൽ പേരോ മറയ്ക്കാൻ അദൃശ്യ അക്ഷരങ്ങളുടെ ഉപയോഗം',
      explanation:
        'പരിശോധന മറികടക്കാൻ വാക്കുകളിലോ ഫയൽ പേരുകളിലോ അദൃശ്യ അക്ഷരങ്ങളോ ദിശ മാറ്റുന്ന ചിഹ്നങ്ങളോ ചേർത്തിട്ടുണ്ട്.',
    },
    email_urgent_subject: {
      factorName: 'ഇമെയിൽ വിഷയത്തിൽ (Subject) അടിയന്തര സമ്മർദ്ദം',
      explanation:
        '"Final Notice" പോലുള്ള അടിയന്തര തലക്കെട്ടുകൾ ആശങ്കയുണ്ടാക്കി അയച്ചയാളെ പരിശോധിക്കാതെ ഫയലോ ലിങ്കോ തുറക്കാൻ പ്രേരിപ്പിക്കുന്നു.',
    },
  },
  pa: {
    url_encoded_obfuscation: {
      factorName: 'ਲਿੰਕ ਦਾ ਰਾਹ ਜਾਂ ਰੀਡਾਇਰੈਕਟ ਲੁਕਾਉਣ ਲਈ ਗੁੰਝਲਦਾਰ ਐਨਕੋਡਿੰਗ',
      explanation:
        'ਇਹ ਲਿੰਕ ਅਸਲੀ ਸ਼ਬਦਾਂ ਜਾਂ ਬਾਹਰੀ ਵੈੱਬ ਪਤੇ ਨੂੰ ਪਰਸੈਂਟ-ਐਨਕੋਡਿੰਗ ਪਿੱਛੇ ਲੁਕਾਉਂਦਾ ਹੈ, ਜੋ ਫਿਸ਼ਿੰਗ ਦੀ ਆਮ ਚਾਲ ਹੈ।',
    },
    unicode_obfuscation: {
      factorName: 'ਸ਼ਬਦਾਂ ਜਾਂ ਫ਼ਾਈਲ ਦੇ ਨਾਮ ਨੂੰ ਲੁਕਾਉਣ ਲਈ ਅਦਿੱਖ ਅੱਖਰਾਂ ਦੀ ਵਰਤੋਂ',
      explanation:
        'ਜਾਂਚ ਤੋਂ ਬਚਣ ਲਈ ਸ਼ਬਦਾਂ ਜਾਂ ਫ਼ਾਈਲ ਦੇ ਨਾਮ ਵਿੱਚ ਅਦਿੱਖ ਅੱਖਰ ਜਾਂ ਦਿਸ਼ਾ ਬਦਲਣ ਵਾਲੇ ਚਿੰਨ੍ਹ ਪਾਏ ਗਏ ਹਨ।',
    },
    email_urgent_subject: {
      factorName: 'ਈਮੇਲ ਦੇ ਵਿਸ਼ੇ (Subject) ਵਿੱਚ ਤੁਰੰਤ ਦਬਾਅ',
      explanation:
        '"Final Notice" ਵਰਗੇ ਜ਼ਰੂਰੀ ਵਿਸ਼ੇ ਘਬਰਾਹਟ ਪੈਦਾ ਕਰਨ ਲਈ ਵਰਤੇ ਜਾਂਦੇ ਹਨ ਤਾਂ ਜੋ ਤੁਸੀਂ ਭੇਜਣ ਵਾਲੇ ਦੀ ਜਾਂਚ ਕੀਤੇ ਬਿਨਾਂ ਫ਼ਾਈਲ ਜਾਂ ਲਿੰਕ ਖੋਲ੍ਹ ਲਵੋ।',
    },
  },
  as: {
    url_encoded_obfuscation: {
      factorName: 'লিংকৰ পথ বা ৰিডাইৰেক্ট লুকুৱাবলৈ জটিল এনক’ডিং',
      explanation:
        'এই লিংকটোৱে আচল শব্দ বা বাহ্যিক ৱেব ঠিকনা পাৰ্চেণ্ট-এনক’ডিঙৰ আঁৰত লুকুৱাইছে, যি ফিশিঙৰ সাধাৰণ কৌশল।',
    },
    unicode_obfuscation: {
      factorName: 'শব্দ বা ফাইলৰ নাম লুকুৱাবলৈ অদৃশ্য আখৰৰ ব্যৱহাৰ',
      explanation:
        'পৰীক্ষা এৰাই চলিবলৈ শব্দ বা ফাইলৰ নামত অদৃশ্য আখৰ বা দিশ সলনি কৰা চিহ্ন সুমুৱাই দিয়া হৈছে।',
    },
    email_urgent_subject: {
      factorName: 'ইমেইলৰ বিষয়ত (Subject) তীব্ৰ জৰুৰী চাপ',
      explanation:
        '"Final Notice"-ৰ দৰে জৰুৰী বিষয় ব্যৱহাৰ কৰি আতংক সৃষ্টি কৰা হয় যাতে আপুনি প্ৰেৰক পৰীক্ষা নকৰাকৈয়ে ফাইল বা লিংক খোলে।',
    },
  },
};

export const RULE_COPY_BY_LANG: Record<LanguageCode, RuleCopyMap> = {
  ...RULE_COPY_A,
  ...RULE_COPY_B,
  ...RULE_COPY_C,
};

export function getLocalizedRuleText(
  lang: LanguageCode,
  ruleId: string,
): LocalizedRuleText | undefined {
  if (ruleId === 'upi_receive_pin_trap') {
    const s1 = getStage1Copy(lang);
    return s1.shownInEnglish
      ? {
          factorName: `${s1.copy.pinTrapRule.factorName} (${s1.shownInEnglishLabel})`,
          explanation: `${s1.copy.pinTrapRule.explanation} (${s1.shownInEnglishLabel})`,
        }
      : {
          factorName: s1.copy.pinTrapRule.factorName,
          explanation: s1.copy.pinTrapRule.explanation,
        };
  }
  return (
    EXTRA_RULE_COPY_BY_LANG[lang]?.[ruleId] ??
    RULE_COPY_BY_LANG[lang]?.[ruleId] ??
    EXTRA_RULE_COPY_BY_LANG.en[ruleId] ??
    RULE_COPY_BY_LANG.en[ruleId]
  );
}

/**
 * Localizes deterministic rule factor names & fallback explanations for all 13 languages
 * while preserving exact ruleId, points, verbatim quotes, and character offsets.
 */
export function localizeRuleFinding(
  finding: RuleFinding,
  lang: LanguageCode,
): RuleFinding {
  if (lang === 'en') return finding;
  const localized = getLocalizedRuleText(lang, finding.ruleId);
  if (!localized) return finding;
  return {
    ...finding,
    factorName: localized.factorName,
    explanation: localized.explanation,
  };
}
