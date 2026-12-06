export type InputMode = 'message' | 'link' | 'website' | 'email';

export type LanguageCode =
  | 'en'
  | 'hi'
  | 'bn'
  | 'mr'
  | 'te'
  | 'ta'
  | 'gu'
  | 'ur'
  | 'kn'
  | 'or'
  | 'ml'
  | 'pa'
  | 'as';

export interface LanguageMeta {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: readonly LanguageMeta[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', dir: 'ltr' },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali', dir: 'ltr' },
  { code: 'mr', nativeName: 'मराठी', englishName: 'Marathi', dir: 'ltr' },
  { code: 'te', nativeName: 'తెలుగు', englishName: 'Telugu', dir: 'ltr' },
  { code: 'ta', nativeName: 'தமிழ்', englishName: 'Tamil', dir: 'ltr' },
  { code: 'gu', nativeName: 'ગુજરાતી', englishName: 'Gujarati', dir: 'ltr' },
  { code: 'ur', nativeName: 'اردو', englishName: 'Urdu', dir: 'rtl' },
  { code: 'kn', nativeName: 'ಕನ್ನಡ', englishName: 'Kannada', dir: 'ltr' },
  { code: 'or', nativeName: 'ଓଡ଼ିଆ', englishName: 'Odia', dir: 'ltr' },
  { code: 'ml', nativeName: 'മലയാളം', englishName: 'Malayalam', dir: 'ltr' },
  { code: 'pa', nativeName: 'ਪੰਜਾਬੀ', englishName: 'Punjabi', dir: 'ltr' },
  { code: 'as', nativeName: 'অসমীয়া', englishName: 'Assamese', dir: 'ltr' },
] as const;

export const SUPPORTED_LANGUAGE_CODES: readonly LanguageCode[] =
  SUPPORTED_LANGUAGES.map((l) => l.code);

export function isRtlLanguage(lang: LanguageCode): boolean {
  return lang === 'ur';
}

export type Verdict =
  | 'Likely scam'
  | 'Suspicious'
  | 'No strong warning signs'
  | "Can't tell from this content";

export type ConfidenceLevel = 'Low' | 'Medium' | 'High';

export type ScamCategory =
  | 'Phishing Message'
  | 'Fraudulent Website / Link'
  | 'Fake Offer / Prize Scam'
  | 'Suspicious Email'
  | 'Social-Engineering Attempt'
  | 'No Clear Scam Pattern'
  | 'Insufficient Information';

export type ManipulationTactic =
  | 'Urgency'
  | 'Fear / Threat'
  | 'Fake Authority'
  | 'Reward Bait'
  | 'Secrecy / Isolation'
  | 'Credential Request'
  | 'Unusual Payment Request'
  | 'URL Deception'
  | 'Suspicious Attachment'
  | 'Sender Impersonation';

export type MaskKind = 'email' | 'id_number' | 'phone' | 'account' | 'otp_code';

export interface MaskReplacement {
  token: string;
  kind: MaskKind;
  original: string;
  originalStart: number;
  originalEnd: number;
  maskedStart: number;
  maskedEnd: number;
}

export interface MaskingResult {
  maskedText: string;
  replacements: MaskReplacement[];
  maskedCount: number;
  maskedKinds: MaskKind[];
}

export interface RuleFinding {
  id: string;
  ruleId: string;
  factorName: string;
  quote: string;
  originalQuote: string;
  startIndex: number;
  endIndex: number;
  points: number;
  tactic: ManipulationTactic;
  categoryHint: ScamCategory;
  explanation: string;
  source: 'rule';
}

export interface AiFinding {
  id: string;
  title: string;
  quote: string;
  originalQuote: string;
  startIndex: number;
  endIndex: number;
  tactic: ManipulationTactic;
  explanation: string;
  source: 'ai';
}

export interface ScoreThresholdBand {
  verdict: Verdict;
  rangeLabel: string;
  description: string;
}

export interface AnalysisRequest {
  mode: InputMode;
  content: string;
  websiteUrl?: string;
  emailSender?: string;
  emailSubject?: string;
  language: LanguageCode;
}

export interface RawAiAssessment {
  category: ScamCategory;
  intentSummary: string;
  aiVerdict: Verdict;
  raiseVerdictReason?: string;
  raiseVerdictQuote?: string;
  disagreesWithRules: boolean;
  disagreementNote?: string;
  aiFindings: Array<{
    title: string;
    quote: string;
    tactic: ManipulationTactic;
    explanation: string;
  }>;
  ruleExplanations?: Array<{
    ruleId: string;
    plainExplanation: string;
  }>;
  saferDecision: string;
  actionSteps: string[];
  spotNextTimeTip: string;
  cannotDetermine?: string[];
  whatToVerify?: string[];
}

export type PlaybookId =
  | 'refund_pin_trap'
  | 'kyc_account_block'
  | 'upfront_fee_offer'
  | 'authority_fear_secrecy'
  | 'parcel_delivery_fee'
  | 'family_friend_emergency';

export interface PlaybookMatch {
  id: PlaybookId;
  name: string;
  matchedQuotes: string[];
  signalCount: number;
  whatUsuallyComesNext: string[];
  safeStopPoint: string;
  shownInEnglish: boolean;
}

export type ScamTypeLabelId =
  | 'delivery_parcel'
  | 'job_task'
  | 'loan_credit'
  | 'investment_crypto_trading'
  | 'upi_payment_request'
  | 'impersonation'
  | 'account_block_kyc'
  | 'tech_support_remote_access'
  | 'utility_bill_disconnection'
  | 'government_tax_refund'
  | 'marketplace_rental_advance';

export interface ScamTypeLabelMatch {
  id: ScamTypeLabelId;
  name: string;
  matchedQuotes: string[];
  signalCount: number;
  shownInEnglish: boolean;
}

export type CoverageStatus = 'checked_by_rules' | 'ai_assisted' | 'not_covered';

export interface AnalysisResponse {
  mode: InputMode;
  language: LanguageCode;
  originalContent: string;
  websiteUrl?: string;
  emailSender?: string;
  emailSubject?: string;
  maskedSummary: {
    maskedCount: number;
    maskedKinds: MaskKind[];
  };
  detect: {
    verdict: Verdict;
    baseRuleVerdict: Verdict;
    aiRaised: boolean;
    aiRaisedReason?: string;
    aiRaisedQuote?: string;
    aiRaisedEvidenceCount?: number;
    category: ScamCategory;
    detectedTactics: ManipulationTactic[];
    scamTypeLabels?: ScamTypeLabelMatch[];
    confidence: ConfidenceLevel;
    confidenceReason: string;
    ruleScore: number;
    rawRuleScore: number;
    scoreCapped: boolean;
    thresholds: ScoreThresholdBand[];
    saferDecision: string;
  };
  explain: {
    intentSummary?: string;
    ruleFindings: RuleFinding[];
    aiFindings: AiFinding[];
    aiDisagreesWithRules: boolean;
    aiDisagreementNote?: string;
    cannotDetermine: string[];
    whatToVerify: string[];
    droppedAiQuoteCount: number;
    playbookMatches?: PlaybookMatch[];
  };
  prevent: {
    intro: string;
    steps: string[];
    indiaActionPlan: {
      helpline: string;
      portal: string;
      bankAdvice: string;
      verifyNote: string;
    };
    spotNextTimeTip: string;
  };
  aiStatus: 'active' | 'unavailable' | 'loading';
  aiUnavailableReason?: string;
  limitationsNote: string;
}

export interface SampleCase {
  id: string;
  label: string;
  shortTag: string;
  mode: InputMode;
  content: string;
  websiteUrl?: string;
  emailSender?: string;
  emailSubject?: string;
  expectedNote: string;
  contentLanguage: 'english' | 'hinglish' | 'telugu';
  switchLanguage?: LanguageCode;
}

export const INPUT_LIMITS = {
  maxContentLength: 4000,
  maxWebsiteUrlLength: 500,
  maxHeaderFieldLength: 300,
} as const;
