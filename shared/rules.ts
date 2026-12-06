import type {
  InputMode,
  ManipulationTactic,
  RuleFinding,
  ScamCategory,
} from './types.ts';

interface UrlCandidate {
  raw: string;
  startIndex: number;
  endIndex: number;
  normalized: string;
}

const URL_SHORTENERS = new Set([
  'bit.ly',
  'tinyurl.com',
  't.co',
  'rb.gy',
  'cutt.ly',
  'is.gd',
  'ow.ly',
  'shorturl.at',
  'rebrand.ly',
  'goo.gl',
  'tiny.cc',
  'lnkd.in',
]);

const HIGH_ABUSE_TLDS = new Set([
  'xyz',
  'top',
  'click',
  'tk',
  'ml',
  'ga',
  'cf',
  'gq',
  'buzz',
  'icu',
  'loan',
  'zip',
  'work',
  'cam',
  'rest',
  'monster',
]);

const FREEMAIL_DOMAINS = new Set([
  'gmail.com',
  'yahoo.com',
  'yahoo.co.in',
  'outlook.com',
  'hotmail.com',
  'live.com',
  'proton.me',
  'protonmail.com',
  'rediffmail.com',
]);

interface BrandEntry {
  keyword: string;
  label: string;
  officialDomains: string[];
}

const PROTECTED_BRANDS: BrandEntry[] = [
  { keyword: 'sbi', label: 'SBI', officialDomains: ['sbi.co.in', 'onlinesbi.sbi'] },
  { keyword: 'hdfc', label: 'HDFC Bank', officialDomains: ['hdfcbank.com'] },
  { keyword: 'icici', label: 'ICICI Bank', officialDomains: ['icicibank.com'] },
  { keyword: 'axisbank', label: 'Axis Bank', officialDomains: ['axisbank.com'] },
  { keyword: 'kotak', label: 'Kotak Bank', officialDomains: ['kotak.com'] },
  { keyword: 'paytm', label: 'Paytm', officialDomains: ['paytm.com'] },
  { keyword: 'phonepe', label: 'PhonePe', officialDomains: ['phonepe.com'] },
  { keyword: 'npci', label: 'NPCI', officialDomains: ['npci.org.in'] },
  { keyword: 'amazon', label: 'Amazon', officialDomains: ['amazon.in', 'amazon.com'] },
  { keyword: 'flipkart', label: 'Flipkart', officialDomains: ['flipkart.com'] },
  { keyword: 'irctc', label: 'IRCTC', officialDomains: ['irctc.co.in'] },
  { keyword: 'uidai', label: 'UIDAI', officialDomains: ['uidai.gov.in'] },
  { keyword: 'incometax', label: 'Income Tax India', officialDomains: ['incometax.gov.in'] },
  { keyword: 'indiapost', label: 'India Post', officialDomains: ['indiapost.gov.in'] },
  { keyword: 'epfo', label: 'EPFO', officialDomains: ['epfindia.gov.in'] },
  { keyword: 'rbi', label: 'RBI', officialDomains: ['rbi.org.in'] },
  { keyword: 'whatsapp', label: 'WhatsApp', officialDomains: ['whatsapp.com'] },
  { keyword: 'google', label: 'Google', officialDomains: ['google.com', 'google.co.in'] },
  { keyword: 'microsoft', label: 'Microsoft', officialDomains: ['microsoft.com'] },
];

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 99;
  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j += 1) prev[j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j += 1) prev[j] = curr[j];
  }
  return prev[b.length];
}

function isOfficialDomain(host: string, officialDomains: string[]): boolean {
  const clean = host.toLowerCase().replace(/^www\./, '');
  return officialDomains.some(
    (official) => clean === official || clean.endsWith(`.${official}`),
  );
}

/**
 * Extracts URLs and bare domains strictly as text (never fetches or opens them).
 */
export function extractUrlCandidates(text: string, mode: InputMode): UrlCandidate[] {
  const results: UrlCandidate[] = [];
  const seen = new Set<number>();

  // Match http://, https://, hxxp://, hxxps:// (including bracketed IPv6 hosts), or www. links
  const urlRegex = /(?:https?|hxxps?):\/\/\[[0-9a-fA-F:]+\](?::\d{1,5})?(?:\/[^\s<>"')\]}]{0,200})?|(?:https?|hxxps?):\/\/[^\s<>"')\]}]{3,300}|\bwww\.[A-Za-z0-9.-]{3,200}(?:\/[^\s<>"')\]}]{0,200})?/gi;
  let match: RegExpExecArray | null;
  while ((match = urlRegex.exec(text)) !== null) {
    const raw = match[0].replace(/[.,;:!?]+$/, '');
    const startIndex = match.index;
    const endIndex = startIndex + raw.length;
    if (seen.has(startIndex)) continue;
    seen.add(startIndex);
    const normalized = raw
      .replace(/^hxxps:\/\//i, 'https://')
      .replace(/^hxxp:\/\//i, 'http://')
      .replace(/\[\.\]/g, '.');
    results.push({
      raw,
      startIndex,
      endIndex,
      normalized: /^https?:\/\//i.test(normalized) ? normalized : `https://${normalized}`,
    });
  }

  // In Link or Website mode, also parse a bare domain if no scheme was included
  if ((mode === 'link' || mode === 'website') && results.length === 0) {
    const bareRegex = /\b([A-Za-z0-9-]{1,63}(?:\.[A-Za-z0-9-]{1,63}){1,6}(?:\/[^\s<>"')\]}]{0,200})?)\b/g;
    while ((match = bareRegex.exec(text)) !== null) {
      const raw = match[1].replace(/[.,;:!?]+$/, '');
      if (!raw.includes('.') || raw.includes('@')) continue;
      const startIndex = match.index;
      const endIndex = startIndex + raw.length;
      results.push({
        raw,
        startIndex,
        endIndex,
        normalized: `https://${raw}`,
      });
    }
  }

  return results;
}

export function parseUrlSafely(rawNormalized: string): URL | null {
  try {
    const parsed = new URL(rawNormalized);
    const rawHost = parsed.hostname.toLowerCase();
    // Strip a single trailing FQDN dot so valid DNS names like "example.xyz." cannot bypass URL rules
    const host = rawHost.endsWith('.') ? rawHost.slice(0, -1) : rawHost;
    // Require a valid domain with a dot (non-empty labels), a valid IPv4 host, or a bracketed IPv6 host
    const isIpv4 = /^\d{1,3}(?:\.\d{1,3}){3}$/.test(host);
    const isIpv6 = /^\[[0-9a-f:]+\]$/.test(host);
    const labels = host.split('.');
    const isDomain =
      labels.length >= 2 &&
      labels.every((l) => l.length > 0 && /^[a-z0-9-]+$/i.test(l));
    if (!isIpv4 && !isIpv6 && !isDomain) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function hasValidUrlCandidate(text: string, mode: InputMode): boolean {
  const candidates = extractUrlCandidates(text, mode);
  return candidates.some((cand) => parseUrlSafely(cand.normalized) !== null);
}

/**
 * Removes zero-width characters ONLY when inserted between ASCII/Latin letters or digits
 * (e.g. "O\u200BT\u200BP") while preserving legitimate Indic-script ZWNJ/ZWJ joiners.
 */
function stripAsciiZeroWidthWithMap(text: string): {
  cleaned: string;
  indexMap: number[];
  strippedCount: number;
  firstObfuscatedSpan: { start: number; end: number; quote: string } | null;
} {
  const isZeroWidth = (ch: string) =>
    ch === '\u200B' ||
    ch === '\u200C' ||
    ch === '\u200D' ||
    ch === '\uFEFF' ||
    ch === '\u00AD';
  const isAsciiWord = (ch: string | undefined) =>
    Boolean(ch && /[A-Za-z0-9]/.test(ch));

  const outChars: string[] = [];
  const indexMap: number[] = [];
  let strippedCount = 0;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (isZeroWidth(ch)) {
      // Look left for nearest non-zero-width char and right for nearest non-zero-width char
      let l = i - 1;
      while (l >= 0 && isZeroWidth(text[l])) l -= 1;
      let r = i + 1;
      while (r < text.length && isZeroWidth(text[r])) r += 1;
      if (isAsciiWord(text[l]) && isAsciiWord(text[r])) {
        strippedCount += 1;
        continue;
      }
    }
    outChars.push(ch);
    indexMap.push(i);
  }

  let firstObfuscatedSpan: { start: number; end: number; quote: string } | null = null;
  if (strippedCount > 0) {
    const obfMatch = /[A-Za-z0-9]+(?:[\u200B\u200C\u200D\uFEFF\u00AD]+[A-Za-z0-9]+)+/.exec(
      text,
    );
    if (obfMatch && obfMatch[0]) {
      firstObfuscatedSpan = {
        start: obfMatch.index,
        end: obfMatch.index + obfMatch[0].length,
        quote: obfMatch[0],
      };
    }
  }

  return {
    cleaned: outChars.join(''),
    indexMap,
    strippedCount,
    firstObfuscatedSpan,
  };
}

interface PatternRuleSpec {
  ruleId: string;
  factorName: string;
  points: number;
  tactic: ManipulationTactic;
  categoryHint: ScamCategory;
  explanation: string;
  patterns: RegExp[];
}

// Reusable high-precision Indic & Hinglish cue fragments (always paired with scam-action context to prevent false positives)
const REGIONAL_CREDENTIAL_NOUNS =
  '(?:otp|upi\\s*pin|mpin|atm\\s*pin|cvv|password|card\\s*number|ओटीपी|पिन|पासवर्ड|सीवीवी|ওটিপি|পিন|পাসওয়ার্ড|অ[\'’]?টিপি|ఓటీపీ|పిన్|పాస్‌వర్డ్|పాస్వర్డ్|ஓடிபி|பின்|கடவுச்சொல்|ઓટીપી|પિન|પાસવર્ડ|او\\s*ٹی\\s*پی|پن|پاس\\s*ورڈ|ಒಟಿಪಿ|ಪಿನ್|ಪಾಸ್‌ವರ್ಡ್|ଓଟିପି|ପିନ୍|ପାସୱାର୍ଡ|ഒടിപി|പിൻ|പാസ്‌വേഡ്|ਓਟੀਪੀ|ਪਿੰਨ|ਪਾਸਵਰਡ)';

const REGIONAL_CREDENTIAL_VERBS =
  '(?:bhejo|bhej\\s*do|bhejein|batao|bata\\s*do|bataiye|share\\s*karo|share\\s*karein|dalo|daalo|enter\\s*karo|verify\\s*karo|भेजें|भेजो|बताएं|बताओ|डालें|साझा\\s*करें|शेयर\\s*करें|शेअर\\s*करा|पाठवा|सांगा|দিন|পাঠান|শেয়ার\\s*করুন|పంపండి|చెప్పండి|నమోదు\\s*చేయండి|షేర్\\s*చేయండి|அனுப்புங்கள்|பகிரவும்|சொல்லுங்கள்|મોકલો|આપો|શેર\\s*કરો|بھیجیں|بتائیں|درج\\s*کریں|شیئر\\s*کریں|ಕಳುಹಿಸಿ|ತಿಳಿಸಿ|ಹಂಚಿಕೊಳ್ಳಿ|ପଠାନ୍ତୁ|ଦିଅନ୍ତୁ|କୁହନ୍ତୁ|ସେୟାର\\s*କରନ୍ତୁ|അയയ്ക്കുക|നൽകുക|പങ്കിടുക|ਭੇਜੋ|ਦੱਸੋ|ਸਾਂਝਾ\\s*ਕਰੋ|পঠিয়াওক|দিয়ক|জনাওক|শ্বেয়াৰ\\s*কৰক)';

const CONTENT_PATTERN_RULES: PatternRuleSpec[] = [
  // R4: Phishing messages (English + Hinglish + 12 regional scripts)
  {
    ruleId: 'phish_credential_request',
    factorName: 'Request for OTP, PIN, password, or bank card details',
    points: 35,
    tactic: 'Credential Request',
    categoryHint: 'Phishing Message',
    explanation:
      'Legitimate banks, apps, and government offices never ask you to share an OTP, UPI PIN, MPIN, CVV, ATM PIN, or password by message or reply.',
    patterns: [
      /\b(?:share|send|enter|provide|reply\s+with|confirm|verify)[^.\n]{0,45}\b(?:otp|upi\s*pin|mpin|atm\s*pin|cvv|password|card\s+number|bank\s+account\s+details|pan\s*(?:&|and)\s*bank)\b|\b(?:6-digit|4-digit)\s+otp\b/i,
      new RegExp(
        `(?:${REGIONAL_CREDENTIAL_NOUNS}[^.\\n।?!]{0,42}${REGIONAL_CREDENTIAL_VERBS}|${REGIONAL_CREDENTIAL_VERBS}[^.\\n।?!]{0,42}${REGIONAL_CREDENTIAL_NOUNS})`,
        'iu',
      ),
    ],
  },
  {
    ruleId: 'phish_remote_app',
    factorName: 'Request to install a remote-access or screen-sharing app',
    points: 35,
    tactic: 'Credential Request',
    categoryHint: 'Social-Engineering Attempt',
    explanation:
      'Scammers use remote-access apps like AnyDesk, TeamViewer, or QuickSupport to view your screen, read OTPs, and take control of banking apps.',
    patterns: [
      /\b(?:anydesk|teamviewer|quicksupport|rustdesk|remote\s*(?:access|support)\s*app|screen[\s-]*shar(?:e|ing)\s*app)\b/i,
      /(?:एनीडेस्क|टीमव्यूअर|क्विकसपोर्ट|स्क्रीन\s*शेयर\s*ऐप|এনিডেস্ক|ఎనీడెస్క్|எனிடெஸ்க்|એનીડેસ્ક|اینی\s*ڈیسک|ಎನಿಡೆಸ್ಕ್|ଏନିଡେସ୍କ|എനിഡെസ്ക്|ਐਨੀਡੈਸਕ|এনিডেস্ক)/iu,
    ],
  },
  {
    ruleId: 'phish_kyc_account_lock',
    factorName: 'KYC expiry or account suspension lure',
    points: 25,
    tactic: 'Fear / Threat',
    categoryHint: 'Phishing Message',
    explanation:
      'Threatening immediate KYC expiry or account blocking is a common tactic to rush you into clicking a fake link instead of checking your official app.',
    patterns: [
      /\b(?:kyc\s+(?:expires?|expired|pending|suspended|update|verification)|account\s+will\s+be\s+(?:blocked|suspended|frozen|deactivated)|permanent\s+account\s+(?:suspension|freeze|block)|sim\s+(?:will\s+be\s+)?(?:blocked|deactivated))\b/i,
      /\b(?:kyc\s+(?:band|block|karo|karao|karvao|karwaye|nahi\s+kiya|update\s+karo|update\s+karein)|(?:khata|account|sim)\s+(?:aaj\s+)?(?:band|block|freeze|suspend)\s+ho\s+jayeg[ai]|(?:khata|account)\s+block\s+kar\s+diya)\b/i,
      /(?:(?:केवाईसी|केवायसी|কেওয়াইসি|কেৱাইচি|కేవైసీ|கேஒய்சி|કેવાયસી|کے\s*وائی\s*سی|ಕೆವೈಸಿ|କେୱାଇସି|കെവൈസി|ਕੇਵਾਈਸੀ|KYC)[^.\n।?!]{0,35}(?:बंद|ब्लॉक|अपडेट|सत्यापन|निलंबित|समाप्त|বন্ধ|ব্লক|আপডেট|బ్లాక్|నిలిపివేయ|అప్‌డేట్|అప్డేట్|முடக்க|நிறுத்த|புதுப்பிக்க|બંધ|બ્લોક|અપડેટ|بند|بلاک|اپ\s*ڈیٹ|معطل|ಬ್ಲಾಕ್|ಸ್ಥಗಿತ|ಅಪ್‌ಡೇಟ್|ବନ୍ଦ|ବ୍ଲକ୍?|ଅପଡେଟ୍?|ബ്ലോക്ക്|താൽക്കാലികമായി|അപ്‌ഡേറ്റ്|ਬੰਦ|ਬਲਾਕ|ਅੱਪਡੇਟ)|(?:खाता|बैंक\s*खाता|सिम|अकाउंट|অ্যাকাউন্ট|একাউণ্ট|বেংক\s*একাউণ্ট|ఖాతా|బ్యాంక్\s*ఖాతా|கணக்கு|வங்கி\s*கணக்கு|ખાતું|બેંક\s*ખાતું|اکاؤنٹ|بینک\s*اکاؤنٹ|سم|ಖಾತೆ|ಬ್ಯಾಂಕ್\s*ಖಾತೆ|ଖାତା|ବ୍ୟାଙ୍କ\s*ଖାତା|അക്കൗണ്ട്|ബാങ്ക്\s*അക്കൗണ്ട്|ਖਾਤਾ|ਬੈਂਕ\s*ਖਾਤਾ)[^.\n।?!]{0,35}(?:बंद\s*हो|ब्लॉक\s*हो|निलंबित|फ्रीज|বন্ধ\s*হয়ে|ব্লক\s*হয়ে|బ్లాక్\s*అవుతుంది|నిలిపివేయబడుతుంది|முடக்கப்படும்|நிறுத்தப்படும்|બંધ\s*થઈ|બ્લોક\s*થઈ|بند\s*ہو\s*جائے|بلاک\s*ہو\s*جائے|معطل|ಬ್ಲಾಕ್\s*ಆಗುತ್ತದೆ|ಸ್ಥಗಿತ|ବନ୍ଦ\s*ହୋଇଯିବ|ବ୍ଲକ୍?\s*ହୋଇଯିବ|ബ്ലോക്ക്\s*ചെയ്യ(?:പ്പെടും|ും)|ਬੰਦ\s*ਹੋ\s*ਜਾਵੇਗਾ|ਬਲਾਕ\s*ਹੋ\s*ਜਾਵੇਗਾ|বন্ধ\s*হৈ\s*যাব|ব্লক\s*হৈ\s*যাব|বন্ধ\s*কৰা\s*হ['’]?ব|ব্লক\s*কৰা\s*হ['’]?ব))/iu,
    ],
  },
  {
    ruleId: 'web_fake_login_form',
    factorName: 'Webpage prompt asking for NetBanking login, Customer ID, or card credentials',
    points: 30,
    tactic: 'Credential Request',
    categoryHint: 'Fraudulent Website / Link',
    explanation:
      'Fake bank and KYC websites often ask you to type your Customer ID, NetBanking password, Card Number, CVV, and OTP all on one form to take over your account.',
    patterns: [
      /\b(?:customer\s+id[^.\n]{0,40}(?:password|pin|cvv|otp)|netbanking\s+(?:login|access|password)|enter\s+your\s+(?:card\s+number|cvv|netbanking|atm\s*pin))\b/i,
      /(?:नेटबैंकिंग\s*(?:लॉगिन|पासवर्ड)|কাস্টমার\s*আইডি|నెట్‌బ్యాంకింగ్|நெட்பேங்கிங்|નેટબેંકિંગ|نیٹ\s*بینکنگ|ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್|ନେଟବ୍ୟାଙ୍କିଂ|നെറ്റ്ബാങ്കിംഗ്|ਨੈੱਟਬੈਂਕਿੰਗ)/iu,
    ],
  },

  // R6: Fake offers (English + Hinglish + 12 regional scripts)
  {
    ruleId: 'offer_advance_fee',
    factorName: 'Upfront fee required to unlock a prize, refund, or job',
    points: 30,
    tactic: 'Unusual Payment Request',
    categoryHint: 'Fake Offer / Prize Scam',
    explanation:
      'Genuine rewards, cashbacks, and jobs never ask you to pay a verification, processing, or registration fee first to receive money.',
    patterns: [
      /\b(?:refundable\s+verification\s+fee|processing\s+fee|registration\s+fee|clearance\s+fee|pay\s+(?:₹|rs\.?|inr)\s*\d[\d,]{1,8}[^.\n]{0,40}\b(?:unlock|claim|receive|verify|fee))\b/i,
      /\b(?:(?:processing|verification|registration|clearance)\s*(?:fee|charge|shulk)[^.\n]{0,30}(?:bhejo|pay|jama|karo|dena)|(?:₹|rs\.?)\s*\d[\d,]{1,6}[^.\n]{0,30}(?:bhejo|jama\s*karo|pay\s*karo)[^.\n]{0,30}(?:inam|prize|lottery|refund|cashback|job))\b/i,
      /(?:प्रोसेसिंग\s*(?:फीस|शुल्क)|सत्यापन\s*शुल्क|रजिस्ट्रेशन\s*फीस|প্রসেসিং\s*ফি|যাচাইকরণ\s*ফি|प्रक्रिया\s*शुल्क|ప్రాసెసింగ్\s*ఫీజు|రిజిస్ట్రేషన్\s*ఫీజు|செயலாக்கக்\s*கட்டணம்|பதிவுக்\s*கட்டணம்|પ્રોસેસિંગ\s*ફી|પ્રાસેસિંગ\s*ફી|پروسیسنگ\s*فیس|تصدیقی\s*فیس|ಪ್ರೊಸೆಸಿಂಗ್\s*ಶುಲ್ಕ|ପ୍ରୋସେସିଂ\s*ଫି|പ്രോസസ്സിംഗ്\s*ഫീസ്|ਪ੍ਰੋਸੈਸਿੰਗ\s*ਫੀਸ|প্ৰচেছিং\s*মাচুল)/iu,
    ],
  },
  {
    ruleId: 'offer_prize_lottery',
    factorName: 'Unsolicited prize, lottery, or large cashback claim',
    points: 25,
    tactic: 'Reward Bait',
    categoryHint: 'Fake Offer / Prize Scam',
    explanation:
      'Unexpected announcements claiming you won a lottery, jackpot, or large festival cashback are frequently used as bait to steal money or personal details.',
    patterns: [
      /\b(?:selected\s+(?:by|for)[^.\n]{0,40}(?:cashback|prize|reward|lottery)|won\s+(?:a\s+)?(?:lottery|jackpot|prize)|festival\s+cashback|lucky\s+draw\s+winner)\b/i,
      /\b(?:(?:lottery|inam|inaam|jackpot|lucky\s*draw|bumper\s*prize|cashback)[^.\n]{0,30}(?:jeeta|jeete|jita|mila|nikla|winner)|aapne\s+[^.\n]{0,25}(?:inam|lottery|prize)\s+jeeta)\b/i,
      /(?:लॉटरी\s*(?:जीती|लगी|इनाम)|बंपर\s*इनाम|इनाम\s*जीता|লটারি\s*(?:জিতেছেন|পুরস্কার)|लॉटरी\s*जिंकली|बक्षीस\s*जिंकले|లాటరీ\s*(?:గెలుచుకున్నారు|బహుమతి)|బహుమతి\s*గెలుచుకున్నారు|லாட்டரி\s*(?:வென்றுள்ளீர்கள்|பரிசு)|பரிசு\s*வென்றுள்ளீர்கள்|લોટરી\s*(?:જીત્યા|ઇનામ)|ઇનામ\s*જીત્યા|لاٹری\s*(?:جیتی|جیتے|انعام)|انعام\s*جیتا|ಲಾಟರಿ\s*(?:ಗೆದ್ದಿದ್ದೀರಿ|ಬಹುಮಾನ)|ଲଟେରୀ\s*(?:ଜିତିଛନ୍ତି|ପୁରସ୍କାର)|ലോട്ടറി\s*(?:വിജയിച്ചു|സമ്മാനം)|ਲਾਟਰੀ\s*(?:ਜਿੱਤੀ|ਇਨਾਮ)|লটাৰী\s*(?:জিকিছে|পুৰস্কাৰ))/iu,
    ],
  },
  {
    ruleId: 'offer_unrealistic_earning',
    factorName: 'Unrealistic guaranteed daily income or easy task earnings',
    points: 25,
    tactic: 'Reward Bait',
    categoryHint: 'Fake Offer / Prize Scam',
    explanation:
      'Promises of unusually high daily payouts for simple home tasks or guaranteed investment returns are hallmarks of prepaid-task and fake-offer scams.',
    patterns: [
      /(?:₹|rs\.?|inr)\s*\d[\d,]{2,7}\s*\/\s*day|\b(?:easy\s+home\s+tasks|like\s+and\s+earn|guaranteed\s+(?:daily\s+)?(?:returns?|income|profit)|earn\s+(?:₹|rs\.?|inr)?\s*\d[\d,]{2,6}\s+daily)\b/i,
      /\b(?:ghar\s+baithe[^.\n]{0,30}(?:kamaye|kamao|kamai|income|paise)|rozana\s+(?:₹|rs\.?)?\s*\d[\d,]{2,6}\s*(?:kamaye|kamao))\b/i,
      /(?:घर\s*बैठे[^.\n।]{0,25}(?:कमाएं|कमाई|रुपये)|घरी\s*बसून[^.\n।]{0,25}(?:कमवा|उत्पन्न)|ঘরে\s*বসে[^.\n।]{0,25}(?:আয়|কামাই|টাকা)|ఇంటి\s*నుండే[^.\n]{0,25}(?:సంపాదించండి|ఆదాయం)|வீட்டில்\s*இருந்தே[^.\n]{0,25}(?:சம்பாதிக்க|வருமானம்)|ઘરે\s*બેઠા[^.\n]{0,25}(?:કમાઓ|આવક)|گھر\s*بیٹھے[^.\n]{0,25}(?:کمائیں|آمدنی)|ಮನೆಯಲ್ಲೇ\s*ಕುಳಿತು[^.\n]{0,25}(?:ಗಳಿಸಿ|ಆದಾಯ)|ଘରେ\s*ବସି[^.\n]{0,25}(?:ରୋଜଗାର|ଆୟ)|വീട്ടിലിരുന്ന്[^.\n]{0,25}(?:സമ്പാദിക്കൂ|വരുമാനം)|ਘਰ\s*ਬੈਠੇ[^.\n]{0,25}(?:ਕਮਾਓ|ਆਮਦਨ)|ঘৰতে\s*বহি[^.\n।]{0,25}(?:উপাৰ্জন|আয়))/iu,
    ],
  },

  // R7: Suspicious emails / attachment lures
  {
    ruleId: 'email_risky_attachment',
    factorName: 'Lure to download or open a high-risk file (.apk, .zip, .exe, .docm, .iso, .html)',
    points: 30,
    tactic: 'Suspicious Attachment',
    categoryHint: 'Suspicious Email',
    explanation:
      'Asking you to install an .apk app or open executable, macro, disk-image, or archive files (.exe, .docm, .iso, .zip, .html) sent by message or email can install malware that steals OTPs and banking logins.',
    patterns: [
      /\b[A-Za-z0-9_.-]{1,80}\.(?:apk|exe|scr|bat|cmd|msi|vbs|js|lnk|iso|docm|xlsm|zip|rar|7z|html?)\b/i,
    ],
  },

  // R8: Social-engineering manipulation tactics (English + Hinglish + 12 regional scripts)
  {
    ruleId: 'se_urgency',
    factorName: 'High-pressure time limit or urgency language',
    points: 15,
    tactic: 'Urgency',
    categoryHint: 'Social-Engineering Attempt',
    explanation:
      'Artificial deadlines like "within 2 hours", "within 30 minutes", or "final notice" are used to make you act quickly before you can pause and verify.',
    patterns: [
      /\b(?:within\s+\d{1,2}\s+(?:minutes?|mins?|hours?|hrs?)|final\s+notice|last\s+warning|expires?\s+(?:today|tonight|in\s+\d{1,2}\s+(?:minutes?|mins?|hours?|hrs?|days?))|act\s+immediately|urgent\s+notice)\b/i,
      /\b(?:aaj\s+raat\s+\d{1,2}\s*baje|\d{1,2}\s*(?:ghante|minute|min)\s*ke\s*andar|aakhri\s*(?:chetavni|mauka|notice)|turant\s+(?:call|click|update|verify|bhejo|pay))\b/i,
      /(?:अंतिम\s*(?:चेतावनी|सूचना|नोटिस)|आखिरी\s*मौका|\d{1,2}\s*घंटे\s*(?:में|के\s*अंदर)|तुरंत\s*(?:भेजें|क्लिक|अपडेट|कॉल|भुगतान)|तात्काळ\s*(?:पाठवा|अपडेट|क्लिक)|অবিলম্বে\s*(?:পাঠান|ক্লিক|আপডেট)|শেষ\s*সতর্কতা|చివరి\s*హెచ్చరిక|\d{1,2}\s*గంటల్లో|వెంటనే\s*(?:పంపండి|క్లిక్|అప్‌డేట్|కాల్)|இறுதி\s*எச்சரிக்கை|உடனடியாக\s*(?:அனுப்புங்கள்|கிளிக்|புதுப்பிக்க)|અંતિમ\s*ચેતવણી|તાત્કાલિક\s*(?:મોકલો|ક્લિક|અપડેટ)|آخری\s*(?:انتباہ|نوٹس)|\d{1,2}\s*گھنٹے\s*میں|فوری\s*طور\s*پر\s*(?:بھیجیں|کلک|اپ\s*ڈیٹ|رابطہ)|ಕೊನೆಯ\s*ಎಚ್ಚರಿಕೆ|ತಕ್ಷಣವೇ\s*(?:ಕಳುಹಿಸಿ|ಕ್ಲಿಕ್|ಅಪ್‌ಡೇಟ್)|ଶେଷ\s*ଚେତାବନୀ|ତୁରନ୍ତ\s*(?:ପଠାନ୍ତୁ|କ୍ଲିକ୍|ଅପଡେଟ୍)|അവസാന\s*മുന്നറിയിപ്പ്|ഉടൻ\s*തന്നെ\s*(?:അയയ്ക്കുക|ക്ലിക്ക്|അപ്‌ഡേറ്റ്)|ਆਖਰੀ\s*ਚੇਤਾਵਨੀ|ਤੁਰੰਤ\s*(?:ਭੇਜੋ|ਕਲਿੱਕ|ਅੱਪਡੇਟ)|শেষ\s*সতৰ্কবাণী|জৰুৰী\s*সতৰ্কবাণী|ততালিকে\s*(?:পঠিয়াওক|ক্লিক|আপডেট)|এতিয়াই\s*(?:পঠিয়াওক|ক্লিক|আপডেট|কেৱাইচি))/iu,
    ],
  },
  {
    ruleId: 'se_fear_threat',
    factorName: 'Threat of arrest, police action, or service disconnection',
    points: 20,
    tactic: 'Fear / Threat',
    categoryHint: 'Social-Engineering Attempt',
    explanation:
      'Threats of arrest warrants, illegal parcel cases, legal action, or sudden electricity/bank cutoffs are designed to trigger panic so you comply without checking.',
    patterns: [
      /\b(?:arrest\s+warrant|digital\s+arrest|illegal\s+parcel\s+case|police\s+case|legal\s+action|electricity\s+(?:will\s+be\s+)?disconnected|power\s+cut\s+tonight)\b/i,
      /\b(?:bijli\s+(?:connection|bill)?[^.\n]{0,25}(?:kat|cut|disconnect)|kanooni\s+karwai|giraftari\s+warrant|police\s+(?:complaint|fir|case)|jail\s+hogi)\b/i,
      /(?:डिजिटल\s*अरेस्ट|गिरफ्तारी\s*वारंट|कानूनी\s*कार्रवाई|बिजली\s*(?:कनेक्शन|लाइन)?[^.\n।]{0,20}(?:कट|काट|बंद)|वीज\s*(?:कनेक्शन|पुरवठा)?[^.\n।]{0,20}खंडित|अटक\s*वॉरंट|ডিজিটাল\s*অ্যারেস্ট|গ্রেপ্তারি\s*পরোয়ানা|বিদ্যুৎ\s*(?:সংযোগ)?[^.\n।]{0,20}বিচ্ছিন্ন|డిజిటల్\s*అరెస్ట్|అరెస్ట్\s*వారెంట్|విద్యుత్\s*(?:కనెక్షన్)?[^.\n]{0,20}(?:నిలిపివేయ|కట్)|పోలీస్\s*కేసు|டிஜிட்டல்\s*அரெஸ்ட்|கைது\s*வாரண்ட்|மின்சாரம்[^.\n]{0,20}துண்டிக்க|ડિજિટલ\s*અરેસ્ટ|ધરપકડ\s*વોરંટ|વીજળી[^.\n]{0,20}(?:કાપ|બંધ)|ڈیجیٹل\s*اریسٹ|گرفتاری\s*(?:کا\s*)?وارنٹ|قانونی\s*کارروائی|بجلی[^.\n]{0,20}(?:منقطع|کاٹ|بند)|ಡಿಜಿಟಲ್\s*ಅರೆಸ್ಟ್|ಬಂಧನ\s*ವಾರಂಟ್|ವಿದ್ಯುತ್[^.\n]{0,20}ಕಡಿತ|ଡିଜିଟାଲ୍\s*ଆରେଷ୍ଟ|ଗିରଫ\s*ୱାରେଣ୍ଟ|ବିଦ୍ୟୁତ୍[^.\n]{0,20}ବିଚ୍ଛିନ୍ନ|ഡിജിറ്റൽ\s*അറസ്റ്റ്|അറസ്റ്റ്\s*വാറണ്ട്|വൈദ്യുതി[^.\n]{0,20}വിച്ഛേദ|ਡਿਜੀਟਲ\s*ਅਰੈਸਟ|ਗ੍ਰਿਫਤਾਰੀ\s*ਵਾਰੰਟ|ਬਿਜਲੀ[^.\n]{0,20}(?:ਕੱਟ|ਬੰਦ)|ডিজিটেল\s*এৰেষ্ট|গ্ৰেপ্তাৰী\s*পৰোৱানা|বিদ্যুৎ[^.\n।]{0,20}বিচ্ছিন্ন)/iu,
    ],
  },
  {
    ruleId: 'se_fake_authority',
    factorName: 'Claim of government, law-enforcement, or regulator authority',
    points: 15,
    tactic: 'Fake Authority',
    categoryHint: 'Social-Engineering Attempt',
    explanation:
      'Scammers often invoke official names like Cyber Cell, Telecom Department, Police, RBI, or Income Tax to intimidate victims into obeying.',
    patterns: [
      /\b(?:national\s+telecom|cyber\s+cell|income\s+tax\s+refund\s+desk|income\s+tax\s+dept|reserve\s+bank\s+of\s+india|rbi\s+compliance|trai\s+department|customs\s+department|cbi\s+officer)\b/i,
      /\b(?:cbi\s+adhikari|cyber\s+police|trai\s+adhikari|income\s+tax\s+vibhag|customs\s+officer)\b/i,
      /(?:साइबर\s*सेल|सीबीआई\s*अधिकारी|इनकम\s*टैक्स\s*विभाग|ट्राई\s*विभाग|आरबीआई\s*अधिकारी|सायबर\s*सेल|प्राप्तिकर\s*विभाग|সাইবার\s*সেল|সিবিআই\s*অফিসার|আয়কর\s*দপ্তর|సైబర్\s*సెల్|సీబీఐ\s*అధికారి|ఆదాయపు\s*పన్ను\s*శాఖ|சைபர்\s*செல்|சிபிஐ\s*அதிகாரி|வருமான\s*வரித்\s*துறை|સાયબર\s*સેલ|સીબીઆઈ\s*અધિકારી|આવકવેરા\s*વિભાગ|سائبر\s*سیل|سی\s*بی\s*آئی\s*افسر|انکم\s*ٹیکس\s*محکمہ|پولیس\s*افسر|ಸೈಬರ್\s*ಸೆಲ್|ಸಿಬಿಐ\s*ಅಧಿಕಾರಿ|ಆದಾಯ\s*ತೆರಿಗೆ\s*ಇಲಾಖೆ|ସାଇବର\s*ସେଲ୍|ସିବିଆଇ\s*ଅଧିକାରୀ|ଆୟକର\s*ବିଭାଗ|സൈബർ\s*സെൽ|സിബിഐ\s*ഓഫീസർ|ആദായനികുതി\s*വകുപ്പ്|ਸਾਈਬਰ\s*ਸੈੱਲ|ਸੀਬੀਆਈ\s*ਅਧਿਕਾਰੀ|ਆਮਦਨ\s*ਕਰ\s*ਵਿਭਾਗ|চাইবাৰ\s*চেল|চিবিআই\s*বিষয়া|আয়কৰ\s*বিভাগ)/iu,
    ],
  },
  {
    ruleId: 'se_secrecy_isolation',
    factorName: 'Demand for secrecy or staying on a live call',
    points: 25,
    tactic: 'Secrecy / Isolation',
    categoryHint: 'Social-Engineering Attempt',
    explanation:
      'Asking you not to tell family members or to stay on a video call is a classic isolation tactic ("digital arrest" scam) meant to stop anyone from warning you.',
    patterns: [
      /\b(?:do\s+not\s+(?:inform|tell)\s+anyone|don't\s+(?:inform|tell)\s+anyone|keep\s+(?:this\s+)?confidential|stay\s+on\s+video\s+call|do\s+not\s+disconnect)\b/i,
      /\b(?:kisi\s+ko\s+(?:mat|na)\s+bata(?:na|ye|o)|video\s+call\s+(?:mat\s+katna|par\s+rahe|band\s+mat\s+karna)|parivar\s+ko\s+mat\s+batana)\b/i,
      /(?:किसी\s*को\s*(?:मत|न)\s*बता(?:ना|एं)|वीडियो\s*कॉल\s*(?:पर\s*बने\s*रहें|मत\s*काटें)|कोणालाही\s*सांगू\s*नका|व्हिडिओ\s*कॉल\s*बंद\s*करू\s*नका|কাউকে\s*বলবেন\s*না|ভিডিও\s*কল\s*কাটবেন\s*না|ఎవరికీ\s*చెప్పకండి|వీడియో\s*కాల్\s*(?:కట్\s*చేయకండి|లో\s*ఉండండి)|யாரிடமும்\s*சொல்லாதீர்கள்|வீடியோ\s*அழைப்பை\s*துண்டிக்காதீர்கள்|કોઈને\s*કહેશો\s*નહીં|વીડિયો\s*કોલ\s*બંધ\s*ન\s*કરો|کسی\s*کو\s*(?:نہ|مت)\s*بتائیں|ویڈیو\s*کال\s*(?:بند\s*نہ\s*کریں|پر\s*رہیں)|ಯಾರಿಗೂ\s*ಹೇಳಬೇಡಿ|ವೀಡಿಯೊ\s*ಕರೆ\s*ಕಡಿತಗೊಳಿಸಬೇಡಿ|କାହାକୁ\s*କୁହନ୍ତୁ\s*ନାହିଁ|ଭିଡିଓ\s*କଲ୍\s*କାଟନ୍ତୁ\s*ନାହିଁ|ആരോടും\s*പറയരുത്|വീഡിയോ\s*കോൾ\s*കട്ട്\s*ചെയ്യരുത്|ਕਿਸੇ\s*ਨੂੰ\s*ਨਾ\s*ਦੱਸੋ|ਵੀਡੀਓ\s*ਕਾਲ\s*ਨਾ\s*ਕੱਟੋ|কাকো\s*নক['’]?ব|কাকো\s*নজনাব|ভিডিঅ['’]?\s*কল\s*কাটি\s*নিদিব)/iu,
    ],
  },
  {
    ruleId: 'se_unusual_payment',
    factorName: 'Unusual payment instruction (personal UPI, QR to receive, or gift card)',
    points: 25,
    tactic: 'Unusual Payment Request',
    categoryHint: 'Fake Offer / Prize Scam',
    explanation:
      'You never need to scan a QR code, enter a UPI PIN, buy gift cards, or send money to a personal UPI ID to receive a refund or reward.',
    patterns: [
      /\b(?:scan\s+qr\s+to\s+receive|to\s+upi\s+[A-Za-z0-9._-]{2,40}@[A-Za-z]{2,20}|pay\s+via\s+upi|buy\s+gift\s+cards?)\b/i,
      /\b(?:qr\s*(?:code)?\s*scan\s*kar(?:o|ke)[^.\n]{0,30}(?:paise|refund|cashback|receive|milenge)|upi\s*pin\s*dal(?:o|ke)[^.\n]{0,25}(?:paise|refund|receive))\b/i,
      /(?:(?:QR|क्यूआर|کیو\s*آر|క్యూఆర్|க்யூஆர்|কিউআর|ક્યુઆર|ಕ್ಯೂಆರ್|କ୍ୟୁଆର୍|ക്യുആർ|ਕਿਊਆਰ)[^.\n।]{0,30}(?:स्कैन\s*करें|ஸ்கேன்\s*செய்து|స్కాన్\s*చేసి|স্ক্যান\s*করে|સ્કેન\s*કરીને|اسکین\s*کریں|ಸ್ಕ್ಯಾನ್\s*ಮಾಡಿ|ସ୍କାନ୍\s*କରି|സ്കാൻ\s*ചെയ്ത്|ਸਕੈਨ\s*ਕਰਕੇ|স্কেন\s*কৰি)[^.\n।]{0,35}(?:पैसे\s*पाएं|रिफंड|कैशबैक|টাকা\s*পান|డబ్బు\s*పొందండి|பணம்\s*பெற|પૈસા\s*મેળવો|رقم\s*حاصل|ಹಣ\s*ಪಡೆಯಿರಿ|ଟଙ୍କା\s*ପାଆନ୍ତୁ|പണം\s*ലഭിക്കാൻ|ਪੈਸੇ\s*ਪ੍ਰਾਪਤ|টকা\s*পাবলৈ))/iu,
    ],
  },
];

export function runDeterministicRules(params: {
  mode: InputMode;
  content: string;
  websiteUrl?: string;
  emailSender?: string;
  emailSubject?: string;
}): RuleFinding[] {
  const { mode, content, websiteUrl, emailSender, emailSubject } = params;
  const findings: RuleFinding[] = [];
  const addedRuleIds = new Set<string>();

  const pushFinding = (f: Omit<RuleFinding, 'id' | 'source'>) => {
    if (addedRuleIds.has(f.ruleId)) return;
    addedRuleIds.add(f.ruleId);
    findings.push({
      ...f,
      id: `rule-${f.ruleId}-${findings.length + 1}`,
      source: 'rule',
    });
  };

  // --- A. URL & Website Structure Checks (R5, strictly text/structure, zero network calls) ---
  const websiteUrlTrimmed = (websiteUrl ?? '').trim();
  const websiteCandidates = websiteUrlTrimmed
    ? extractUrlCandidates(websiteUrlTrimmed, 'website').map((cand) => {
        const idxInContent = content.indexOf(cand.raw);
        return {
          ...cand,
          startIndex: idxInContent >= 0 ? idxInContent : -1,
          endIndex: idxInContent >= 0 ? idxInContent + cand.raw.length : -1,
        };
      })
    : [];
  const contentCandidates = extractUrlCandidates(content, mode);
  const urlCandidates = [...websiteCandidates, ...contentCandidates];

  // Check for mismatched link text in plain text (Markdown [label](url) or HTML <a href="url">label</a>)
  const mdLinkRegex = /\[([^\]]{3,120})\]\(((?:https?|hxxps?):\/\/[^\s)]{3,250})\)/gi;
  let mdMatch: RegExpExecArray | null;
  while ((mdMatch = mdLinkRegex.exec(content)) !== null) {
    const visible = mdMatch[1].trim().toLowerCase();
    const targetNorm = mdMatch[2]
      .replace(/^hxxps:\/\//i, 'https://')
      .replace(/^hxxp:\/\//i, 'http://');
    const parsedTarget = parseUrlSafely(targetNorm);
    const visibleDomainMatch = visible.match(/\b([a-z0-9-]+\.[a-z]{2,20})\b/);
    if (
      parsedTarget &&
      visibleDomainMatch &&
      !parsedTarget.hostname.toLowerCase().endsWith(visibleDomainMatch[1])
    ) {
      pushFinding({
        ruleId: 'url_mismatched_text',
        factorName: 'Visible link label does not match the actual destination domain',
        quote: mdMatch[0],
        originalQuote: mdMatch[0],
        startIndex: mdMatch.index,
        endIndex: mdMatch.index + mdMatch[0].length,
        points: 25,
        tactic: 'URL Deception',
        categoryHint: 'Fraudulent Website / Link',
        explanation:
          'The displayed website name is different from the real web address it points to, a common phishing disguise.',
      });
    }
  }

  for (const cand of urlCandidates) {
    const parsed = parseUrlSafely(cand.normalized);
    if (!parsed) continue;
    const rawHost = parsed.hostname.toLowerCase();
    const host = rawHost.endsWith('.') ? rawHost.slice(0, -1) : rawHost;
    const labels = host.split('.').filter(Boolean);
    const tld = labels[labels.length - 1] ?? '';

    // 1. Punycode homograph label
    if (host.includes('xn--')) {
      pushFinding({
        ruleId: 'url_punycode',
        factorName: 'Punycode (xn--) lookalike internationalized domain',
        quote: cand.raw,
        originalQuote: cand.raw,
        startIndex: cand.startIndex,
        endIndex: cand.endIndex,
        points: 25,
        tactic: 'URL Deception',
        categoryHint: 'Fraudulent Website / Link',
        explanation:
          'This web address uses "xn--" encoding, which scammers sometimes use to disguise lookalike characters as a familiar brand name.',
      });
    }

    // 2. Raw IP address host (IPv4 or bracketed IPv6)
    if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(host) || /^\[[0-9a-f:]+\]$/.test(host)) {
      pushFinding({
        ruleId: 'url_ip_host',
        factorName: 'Web address uses a raw numeric IP address instead of a domain name',
        quote: cand.raw,
        originalQuote: cand.raw,
        startIndex: cand.startIndex,
        endIndex: cand.endIndex,
        points: 30,
        tactic: 'URL Deception',
        categoryHint: 'Fraudulent Website / Link',
        explanation:
          'Official banks, stores, and government portals use recognized domain names, not raw numeric IP addresses.',
      });
    }

    // 3. URL shortener
    const baseHost = host.replace(/^www\./, '');
    if (URL_SHORTENERS.has(baseHost)) {
      pushFinding({
        ruleId: 'url_shortener',
        factorName: 'Shortened link hides the real destination website',
        quote: cand.raw,
        originalQuote: cand.raw,
        startIndex: cand.startIndex,
        endIndex: cand.endIndex,
        points: 20,
        tactic: 'URL Deception',
        categoryHint: 'Fraudulent Website / Link',
        explanation:
          'Shortened links conceal where they actually go, making it hard to verify whether the destination is trustworthy before clicking.',
      });
    }

    // 4. @ userinfo trick in URL authority
    if (cand.normalized.includes('@') && parsed.username) {
      pushFinding({
        ruleId: 'url_at_userinfo',
        factorName: 'Web address contains "@" symbol to disguise the true host',
        quote: cand.raw,
        originalQuote: cand.raw,
        startIndex: cand.startIndex,
        endIndex: cand.endIndex,
        points: 25,
        tactic: 'URL Deception',
        categoryHint: 'Fraudulent Website / Link',
        explanation:
          'In a URL, browsers ignore text before "@" and connect to the domain after it—a trick used to make fake links look official.',
      });
    }

    // 5. Lookalike or misspelled brand domain
    const hostTokens = host.split(/[.-]/).filter((t) => t.length >= 3);
    for (const brand of PROTECTED_BRANDS) {
      if (isOfficialDomain(host, brand.officialDomains)) continue;
      const directHit =
        host.includes(brand.keyword) ||
        hostTokens.some(
          (tok) =>
            brand.keyword.length >= 4 &&
            levenshtein(tok, brand.keyword) === 1,
        );
      if (directHit) {
        pushFinding({
          ruleId: 'url_lookalike_brand',
          factorName: `Lookalike or unofficial domain impersonating ${brand.label}`,
          quote: cand.raw,
          originalQuote: cand.raw,
          startIndex: cand.startIndex,
          endIndex: cand.endIndex,
          points: 30,
          tactic: 'URL Deception',
          categoryHint: 'Fraudulent Website / Link',
          explanation: `The address includes "${brand.keyword}" in an unofficial domain structure rather than the genuine ${brand.label} website.`,
        });
        break;
      }
    }

    // 6. Odd / high-abuse TLD (strictly real-world high-abuse TLDs)
    if (HIGH_ABUSE_TLDS.has(tld)) {
      pushFinding({
        ruleId: 'url_odd_tld',
        factorName: `Unusual or frequently abused domain ending (.${tld})`,
        quote: cand.raw,
        originalQuote: cand.raw,
        startIndex: cand.startIndex,
        endIndex: cand.endIndex,
        points: 18,
        tactic: 'URL Deception',
        categoryHint: 'Fraudulent Website / Link',
        explanation: `The ".${tld}" ending is rarely used by legitimate Indian banks, delivery services, or government agencies and is frequently seen in disposable scam links.`,
      });
    }

    // 7. Excessive subdomains (>= 4 labels ignoring www)
    const nonWwwLabels = labels[0] === 'www' ? labels.slice(1) : labels;
    if (nonWwwLabels.length >= 4) {
      pushFinding({
        ruleId: 'url_excessive_subdomains',
        factorName: 'Excessive chained subdomains in web address',
        quote: cand.raw,
        originalQuote: cand.raw,
        startIndex: cand.startIndex,
        endIndex: cand.endIndex,
        points: 15,
        tactic: 'URL Deception',
        categoryHint: 'Fraudulent Website / Link',
        explanation:
          'Stacking many words before the real domain name is often used to push the true website owner out of sight on a phone screen.',
      });
    }

    // 8. Insecure http:// paired with sensitive login/kyc/bank/upi/refund terms (including percent-decoded path)
    let decodedPath = parsed.pathname;
    try {
      decodedPath = decodeURIComponent(parsed.pathname);
    } catch {
      // keep raw pathname if malformed percent sequence
    }
    const sensitivePath = /(?:login|signin|verify|kyc|bank|upi|refund|account|secure|update|password)/i;
    if (
      parsed.protocol === 'http:' &&
      (sensitivePath.test(host) || sensitivePath.test(decodedPath))
    ) {
      pushFinding({
        ruleId: 'url_insecure_sensitive',
        factorName: 'Unencrypted http:// link asking for login, KYC, or payment action',
        quote: cand.raw,
        originalQuote: cand.raw,
        startIndex: cand.startIndex,
        endIndex: cand.endIndex,
        points: 15,
        tactic: 'URL Deception',
        categoryHint: 'Fraudulent Website / Link',
        explanation:
          'This link uses unencrypted "http://" alongside sensitive banking or verification wording, which legitimate financial portals do not do.',
      });
    }

    // 9. Percent-encoded URL obfuscation or encoded external open-redirect
    const rawPathAndQuery = `${parsed.pathname}${parsed.search}`;
    const encodedAsciiHits = (
      rawPathAndQuery.match(/%(?:2[fF]|3[aA]|40|[46][1-9a-fA-F]|[57][0-9aA])/g) ??
      []
    ).length;
    const hasEncodedAt = /%40/i.test(cand.raw);
    const redirectMatch = /https?%3A%2F%2F([A-Za-z0-9.-]{3,120})/i.exec(
      parsed.search,
    );
    const hasExternalEncodedRedirect = Boolean(
      redirectMatch &&
        redirectMatch[1].toLowerCase() !== host &&
        !redirectMatch[1].toLowerCase().endsWith(`.${host}`),
    );
    if (hasEncodedAt || encodedAsciiHits >= 3 || hasExternalEncodedRedirect) {
      pushFinding({
        ruleId: 'url_encoded_obfuscation',
        factorName: 'Heavily encoded or disguised link path or redirect destination',
        quote: cand.raw,
        originalQuote: cand.raw,
        startIndex: cand.startIndex,
        endIndex: cand.endIndex,
        points: 20,
        tactic: 'URL Deception',
        categoryHint: 'Fraudulent Website / Link',
        explanation:
          'This link hides readable words or an external redirect address behind percent-encoding (like "%6c%6f%67%69%6e" or "https%3A%2F%2F"), a common phishing disguise.',
      });
    }
  }

  // --- B0. Hidden Unicode / Bidi-override Obfuscation Check ---
  const bidiMatch = /[^\s]{0,24}[\u202A-\u202E\u2066-\u2069][^\s]{0,24}/.exec(content);
  const asciiZeroWidth = stripAsciiZeroWidthWithMap(content);
  if (bidiMatch && bidiMatch[0]) {
    pushFinding({
      ruleId: 'unicode_obfuscation',
      factorName: 'Hidden text-direction override characters disguising text or file names',
      quote: bidiMatch[0],
      originalQuote: bidiMatch[0],
      startIndex: bidiMatch.index,
      endIndex: bidiMatch.index + bidiMatch[0].length,
      points: 25,
      tactic: 'Suspicious Attachment',
      categoryHint: mode === 'email' ? 'Suspicious Email' : 'Phishing Message',
      explanation:
        'Invisible bidirectional override characters can reverse how a file extension or link looks (for example disguising a dangerous file as a harmless PDF).',
    });
  } else if (asciiZeroWidth.firstObfuscatedSpan) {
    pushFinding({
      ruleId: 'unicode_obfuscation',
      factorName: 'Invisible zero-width characters inserted inside words to evade filters',
      quote: asciiZeroWidth.firstObfuscatedSpan.quote,
      originalQuote: asciiZeroWidth.firstObfuscatedSpan.quote,
      startIndex: asciiZeroWidth.firstObfuscatedSpan.start,
      endIndex: asciiZeroWidth.firstObfuscatedSpan.end,
      points: 25,
      tactic: 'URL Deception',
      categoryHint: 'Phishing Message',
      explanation:
        'Hidden zero-width characters were placed inside ordinary letters (such as splitting "OTP" or "KYC"), a deliberate trick used by scammers to bypass scam filters.',
    });
  }

  // --- B. Message & Content Pattern Checks (R4, R6, R7, R8 — English, Hinglish & 12 regional scripts) ---
  const searchContent =
    asciiZeroWidth.strippedCount > 0 ? asciiZeroWidth.cleaned : content;
  for (const spec of CONTENT_PATTERN_RULES) {
    let matched: RegExpExecArray | null = null;
    for (const pattern of spec.patterns) {
      const m = pattern.exec(searchContent);
      if (m && m[0]) {
        matched = m;
        break;
      }
    }
    if (matched && matched[0]) {
      const origStart =
        asciiZeroWidth.strippedCount > 0
          ? (asciiZeroWidth.indexMap[matched.index] ?? matched.index)
          : matched.index;
      const lastCharCleanIdx = matched.index + matched[0].length - 1;
      const origEnd =
        asciiZeroWidth.strippedCount > 0
          ? (asciiZeroWidth.indexMap[lastCharCleanIdx] ?? lastCharCleanIdx) + 1
          : matched.index + matched[0].length;
      const origQuote = content.slice(origStart, origEnd);
      pushFinding({
        ruleId: spec.ruleId,
        factorName: spec.factorName,
        quote: origQuote,
        originalQuote: origQuote,
        startIndex: origStart,
        endIndex: origEnd,
        points: spec.points,
        tactic: spec.tactic,
        categoryHint: spec.categoryHint,
        explanation: spec.explanation,
      });
    }
  }

  // --- B2. Feature B: "Receive money" UPI PIN / OTP / approval trap (linear O(n) clause scan, zero backtracking) ---
  {
    const pinTrapAskRe =
      /\b(?:enter|type|input|share|send|provide|submit|confirm)\s+(?:your\s+|the\s+|a\s+)?(?:4-digit\s+|6-digit\s+)?(?:upi\s*pin|m-?pin|pin|otp)\b|\b(?:approve|accept|confirm|tap\s+approve|click\s+approve)\s+(?:the\s+|this\s+|your\s+)?(?:upi\s+)?(?:collect\s+|payment\s+|refund\s+|pay\s+)?(?:request|prompt)\b|(?:(?:UPI\s*PIN|पिन|ओटीपी|OTP|కలెక్ట్|పిన్|ఓటీపీ)\s*(?:डालें|डालो|दर्ज\s*करें|भेजें|बताएं|నమోదు\s*చేయండి|పంపండి|చెప్పండి|daalo|dalo|enter\s*karo|share\s*karo)|(?:कलेक्ट\s*रिक्वेस्ट|भुगतान\s*अनुरोध|UPI\s*अनुरोध|కలెక్ట్\s*అభ్యర్థన|చెల్లింపు\s*అభ్యర్థన)\s*(?:मंजूर\s*करें|अप्रूव\s*करें|ఆమోదించండి))/iu;
    const pinTrapReceiveRe =
      /\b(?:to\s+(?:receive|get|claim|credit)|receive\s+(?:your\s+|the\s+|this\s+)?(?:money|refund|prize|cashback|reward|amount|funds)|get\s+(?:your\s+|the\s+|this\s+)?(?:money|refund|prize|cashback|reward|amount)|claim\s+(?:your\s+|the\s+|this\s+)?(?:money|refund|prize|cashback|reward|amount)|credit\s+(?:your\s+|the\s+|this\s+)?(?:money|refund|prize|cashback|reward|amount)|refund\s+(?:money|amount|credit)|cashback\s+credit)\b|(?:(?:रिफंड|कैशबैक|इनाम|पैसे|राशि)\s*(?:पाने|प्राप्त\s*करने|लेने|क्रेडिट\s*करने)|(?:రిఫండ్|క్యాష్‌బ్యాక్|బహుమతి|డబ్బు)\s*(?:పొందడానికి|పొందేందుకు|క్రెడిట్)|(?:refund|cashback|prize|paise)\s*(?:paane|pane|receive|credit|claim))/iu;
    const pinTrapEducationalNegationRe =
      /\b(?:never(?:\s+(?:need|have|required)\s+to)?|do\s+not|don't|no\s+need\s+to)\s+(?:enter|share|approve)\s+(?:your\s+|a\s+)?(?:upi\s*pin|pin|otp|payment\s+request)\b/i;

    const clauseBoundaryRe = /[^.\n।?!]+/g;
    let clauseMatch: RegExpExecArray | null;
    while ((clauseMatch = clauseBoundaryRe.exec(searchContent)) !== null) {
      const clause = clauseMatch[0];
      const clauseOffset = clauseMatch.index;
      if (pinTrapEducationalNegationRe.test(clause)) continue;
      const askMatch = pinTrapAskRe.exec(clause);
      if (!askMatch || !askMatch[0]) continue;
      const receiveMatch = pinTrapReceiveRe.exec(clause);
      if (!receiveMatch || !receiveMatch[0]) continue;

      const spanStartClean =
        clauseOffset + Math.min(askMatch.index, receiveMatch.index);
      const spanEndClean =
        clauseOffset +
        Math.max(
          askMatch.index + askMatch[0].length,
          receiveMatch.index + receiveMatch[0].length,
        );
      const boundedEndClean =
        spanEndClean - spanStartClean <= 180
          ? spanEndClean
          : clauseOffset + askMatch.index + askMatch[0].length;
      const boundedStartClean =
        spanEndClean - spanStartClean <= 180
          ? spanStartClean
          : clauseOffset + askMatch.index;

      const origStart =
        asciiZeroWidth.strippedCount > 0
          ? (asciiZeroWidth.indexMap[boundedStartClean] ?? boundedStartClean)
          : boundedStartClean;
      const lastCharCleanIdx = boundedEndClean - 1;
      const origEnd =
        asciiZeroWidth.strippedCount > 0
          ? (asciiZeroWidth.indexMap[lastCharCleanIdx] ?? lastCharCleanIdx) + 1
          : boundedEndClean;
      const origQuote = content.slice(origStart, origEnd);

      pushFinding({
        ruleId: 'upi_receive_pin_trap',
        factorName: 'Request for UPI PIN, OTP, or approval to "receive" money',
        quote: origQuote,
        originalQuote: origQuote,
        startIndex: origStart,
        endIndex: origEnd,
        points: 35,
        tactic: 'Unusual Payment Request',
        categoryHint: 'Fake Offer / Prize Scam',
        explanation:
          'You never need to enter a UPI PIN to receive money. Entering it approves a payment OUT of your account.',
      });
      break;
    }
  }

  // --- C. Email Header Checks (R7) ---
  const combinedHeaderText = [emailSender ?? '', emailSubject ?? '']
    .join(' ')
    .trim();

  if (mode === 'email' || emailSender || emailSubject) {
    const senderDomainMatch = (emailSender ?? '').match(
      /@([A-Za-z0-9.-]{2,120})/,
    );
    const senderDomain = senderDomainMatch
      ? senderDomainMatch[1].toLowerCase()
      : '';

    const officialClaimRegex =
      /\b(?:bank|income\s+tax|tax\s+refund|government|rbi|uidai|aadhaar|police|cyber\s+cell|customs|irctc|epfo|hr\s+team|payroll|support\s+desk)\b/i;

    if (
      senderDomain &&
      FREEMAIL_DOMAINS.has(senderDomain) &&
      (officialClaimRegex.test(combinedHeaderText) ||
        officialClaimRegex.test(content))
    ) {
      const quote = emailSender?.trim() || senderDomain;
      const idxInContent = content.indexOf(quote);
      pushFinding({
        ruleId: 'email_freemail_impersonation',
        factorName: 'Free personal email domain claiming to be an official institution',
        quote,
        originalQuote: quote,
        startIndex: idxInContent >= 0 ? idxInContent : -1,
        endIndex: idxInContent >= 0 ? idxInContent + quote.length : -1,
        points: 25,
        tactic: 'Sender Impersonation',
        categoryHint: 'Suspicious Email',
        explanation: `Official banks, tax offices, and government agencies send from verified institutional domains, not free email services like "${senderDomain}".`,
      });
    }

    // Display name vs sender domain mismatch (e.g., "Income Tax Refund Desk <alerts@gmail.com>")
    if (emailSender && senderDomain) {
      const displayMatch = emailSender.match(/^([^<]{3,80})</);
      const displayName = displayMatch ? displayMatch[1].trim() : '';
      if (displayName) {
        const displayLower = displayName.toLowerCase();
        const isGovOrOrgIn =
          senderDomain.endsWith('.gov.in') || senderDomain.endsWith('.org.in');
        const matchedBrand = PROTECTED_BRANDS.find((b) =>
          displayLower.includes(b.keyword),
        );
        const matchesOfficialProtectedBrand = matchedBrand
          ? isOfficialDomain(senderDomain, matchedBrand.officialDomains)
          : PROTECTED_BRANDS.some((b) =>
              isOfficialDomain(senderDomain, b.officialDomains),
            );

        // Check if display name claims a protected brand while sending from an unrelated domain,
        // OR claims an institutional/official role from freemail or a domain that shares no institution token.
        const brandSpoof = Boolean(matchedBrand && !matchesOfficialProtectedBrand);
        const displayWords = displayLower
          .split(/[^a-z0-9]+/)
          .filter(
            (w) =>
              w.length >= 4 &&
              !['alerts', 'alert', 'support', 'desk', 'team', 'service', 'services', 'care', 'help', 'official', 'noreply', 'bank', 'india', 'refund', 'dept', 'department'].includes(w),
          );
        const senderRoot = senderDomain.split('.')[0] ?? '';
        const domainMatchesOrgWord =
          displayWords.length > 0 &&
          displayWords.some((w) => senderRoot.includes(w));

        const genericOfficialMismatch =
          officialClaimRegex.test(displayName) &&
          !isGovOrOrgIn &&
          !matchesOfficialProtectedBrand &&
          (FREEMAIL_DOMAINS.has(senderDomain) || !domainMatchesOrgWord);

        if (brandSpoof || genericOfficialMismatch) {
          const quote = emailSender.trim();
          const idxInContent = content.indexOf(quote);
          pushFinding({
            ruleId: 'email_display_domain_mismatch',
            factorName: 'Sender display name does not match the email domain',
            quote,
            originalQuote: quote,
            startIndex: idxInContent >= 0 ? idxInContent : -1,
            endIndex: idxInContent >= 0 ? idxInContent + quote.length : -1,
            points: 20,
            tactic: 'Sender Impersonation',
            categoryHint: 'Suspicious Email',
            explanation: `Anyone can type "${displayName}" as a display name, even when sending from an unrelated address ("${senderDomain}").`,
          });
        }
      }
    }

    // Check emailSubject for high-pressure urgency independently so Subject evidence always highlights in Email X-Ray
    if (emailSubject) {
      const urgencyRegex =
        /\b(?:final\s+notice|last\s+warning|urgent|immediate\s+(?:action|verification|attention)|account\s+suspended|action\s+required)\b/i;
      const sm = urgencyRegex.exec(emailSubject);
      if (sm && sm[0]) {
        pushFinding({
          ruleId: 'email_urgent_subject',
          factorName: 'High-pressure urgency in the email subject line',
          quote: sm[0],
          originalQuote: sm[0],
          startIndex: -1,
          endIndex: -1,
          points: 10,
          tactic: 'Urgency',
          categoryHint: 'Suspicious Email',
          explanation:
            'Urgent subject lines like "Final Notice" are used to create stress and rush you into opening risky attachments or links without checking the sender.',
        });
      }
    }
  }

  return findings;
}
