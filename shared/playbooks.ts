import { getStage1Copy } from './locales/stage1Copy.ts';
import { extractUrlCandidates } from './rules.ts';
import type {
  InputMode,
  LanguageCode,
  PlaybookId,
  PlaybookMatch,
  RuleFinding,
  Verdict,
} from './types.ts';

export interface PlaybookMatchInput {
  mode: InputMode;
  language: LanguageCode;
  verdict: Verdict;
  originalContent: string;
  websiteUrl?: string;
  emailSender?: string;
  emailSubject?: string;
  ruleFindings: RuleFinding[];
}

interface SignalHit {
  key: string;
  quote: string;
}

/**
 * Verifies a quote appears verbatim in the analyzed user-supplied surfaces
 * (content, websiteUrl, emailSender, or emailSubject). Mirrors verifyVerbatimQuote
 * so playbooks never display fabricated or paraphrased quotes.
 */
function verifyQuoteInSources(
  quote: string | undefined,
  sources: string[],
): string | null {
  if (!quote) return null;
  const trimmed = quote.trim();
  if (trimmed.length < 3) return null;
  for (const src of sources) {
    if (src && src.includes(trimmed)) {
      return trimmed;
    }
  }
  return null;
}

function findFirstVerifiedPatternQuote(
  patterns: RegExp[],
  sources: string[],
): string | null {
  for (const src of sources) {
    if (!src) continue;
    for (const pattern of patterns) {
      const m = pattern.exec(src);
      if (m && m[0]) {
        const verified = verifyQuoteInSources(m[0], sources);
        if (verified) return verified;
      }
    }
  }
  return null;
}

function dedupeQuotes(signals: SignalHit[]): string[] {
  const unique: string[] = [];
  const seen = new Set<string>();
  for (const s of signals) {
    const trimmed = s.quote.trim();
    const norm = trimmed.toLowerCase();
    if (!norm || seen.has(norm)) continue;
    seen.add(norm);
    unique.push(trimmed);
  }
  return unique.filter((quote, idx) => {
    const lower = quote.toLowerCase();
    return !unique.some(
      (other, otherIdx) =>
        otherIdx !== idx &&
        other.length > quote.length &&
        other.toLowerCase().includes(lower),
    );
  });
}

// Flat, bounded regexes (no nested quantifiers) for deterministic playbook signals
const REFUND_RECEIVE_PATTERNS: RegExp[] = [
  /\b(?:refund|cashback|prize|reward|money|amount)\b/i,
  /\b(?:receive|claim|credit|get)\s+(?:your\s+|the\s+|this\s+)?(?:money|refund|prize|cashback|reward|amount)\b/i,
  /(?:रिफंड|कैशबैक|इनाम|पैसे\s*(?:प्राप्त|पाने)|రిఫండ్|క్యాష్‌బ్యాక్|బహుమతి|డబ్బు\s*(?:పొందడానికి|పొందేందుకు))/iu,
];

const PIN_APPROVAL_PATTERNS: RegExp[] = [
  /\b(?:upi\s*pin|collect\s+request|payment\s+request|approve\s+(?:the\s+|this\s+)?(?:upi\s+)?(?:collect\s+)?request|scan\s+qr\s+to\s+receive|enter\s+(?:your\s+)?(?:upi\s*)?pin)\b/i,
  /(?:UPI\s*PIN|कलेक्ट\s*रिक्वेस्ट|अप्रूव|मंजूर|కలెక్ట్\s*అభ్యర్థన|ఆమోదించండి)/iu,
];

const OFFER_CONTEXT_PATTERNS: RegExp[] = [
  /\b(?:prize|lottery|jackpot|cashback|lucky\s+draw|job\s+offer|part[\s-]time\s+job|work\s+from\s+home|easy\s+home\s+tasks|instant\s+loan|loan\s+approval|investment\s+plan|guaranteed\s+(?:returns?|income|profit))\b/i,
  /(?:लॉटरी|इनाम|नौकरी|लोन|निवेश|लाटरी|లాటరీ|బహుమతి|ఉద్యోగం|లోన్|పెట్టుబడి)/iu,
];

const TRANSFER_OR_SAFE_ACCOUNT_PATTERNS: RegExp[] = [
  /\b(?:safe\s+account|verification\s+account|transfer\s+(?:the\s+)?(?:money|funds|amount)|bank\s+transfer|rtgs|neft|imps|pay\s+via\s+upi)\b/i,
  /(?:वेरिफिकेशन\s*खाते|पैसे\s*(?:ट्रांसफर|भेजें)|బదిలీ|ఖాతాకు\s*పంపండి)/iu,
];

const PARCEL_CONTEXT_PATTERNS: RegExp[] = [
  /\b(?:parcel|package|courier|redelivery|delivery\s+(?:failed|attempt|hold|notice|fee)|shipment|consignment|customs\s+hold)\b/i,
  /(?:पार्सल|कूरियर|डिलीवरी|పార్సెల్|కొరియర్|డెలివరీ)/iu,
];

const PARCEL_FEE_PATTERNS: RegExp[] = [
  /\b(?:redelivery\s+(?:processing\s+)?fee|delivery\s+fee|customs\s+fee|handling\s+fee|shipping\s+fee|address\s+update\s+fee|pay\s+(?:a\s+)?(?:₹|rs\.?|inr)\s*\d[\d,]{0,6})\b/i,
  /(?:डिलीवरी\s*शुल्क|री-?डिलीवरी\s*शुल्क|డెలివరీ\s*రుసుము|రీడెలివరీ\s*రుసుము)/iu,
];

const FAMILY_UNKNOWN_NUMBER_PATTERNS: RegExp[] = [
  /\b(?:new\s+number|changed\s+my\s+number|unknown\s+number|lost\s+my\s+phone|phone\s+(?:is\s+)?broken|save\s+this\s+number|hi\s+(?:mom|mum|dad|papa|mummy)|hey\s+(?:mom|mum|dad|papa|mummy)|this\s+is\s+your\s+(?:son|daughter|brother|sister|friend))\b/i,
  /(?:नया\s*नंबर|फ़ोन\s*(?:खो|टूट)|मम्मी|पापा|కొత్త\s*నంబర్|ఫోన్\s*(?:పోయింది|పాడైంది)|అమ్మా|నాన్న)/iu,
];

const EMERGENCY_CUE_PATTERNS: RegExp[] = [
  /\b(?:emergency|hospital|accident|stranded|stuck\s+(?:at|in)|urgent\s+help|need\s+money\s+urgently|medical\s+bill|please\s+help\s+urgently)\b/i,
  /(?:आपात|अस्पताल|इमरजेंसी|तुरंत\s*मदद|అత్యవసర|ఆసుపత్రి|ఎమర్జెన్సీ|వెంటనే\s*సహాయం)/iu,
];

const FAMILY_TRANSFER_PATTERNS: RegExp[] = [
  /\b(?:transfer\s+(?:₹|rs\.?|inr)?\s*\d|send\s+(?:me\s+)?(?:₹|rs\.?|inr)\s*\d|send\s+money|pay\s+via\s+upi|to\s+upi\s+[A-Za-z0-9._-]{2,40}@[A-Za-z]{2,20})\b/i,
  /(?:पैसे\s*भेज|ट्रांसफर\s*कर|డబ్బు\s*పంప|బదిలీ\s*చేయ)/iu,
];

/**
 * Deterministically matches at most the six general scam playbooks using only
 * rule findings and verified verbatim quotes from user-supplied text.
 *
 * Hard invariants:
 * - Returns [] for "Can't tell from this content" and "No strong warning signs".
 * - Requires at least 2 distinct matched playbook signals for every match.
 * - Never consults AI output, never alters scores, never makes network calls.
 */
export function matchScamPlaybooks(input: PlaybookMatchInput): PlaybookMatch[] {
  if (input.verdict !== 'Likely scam' && input.verdict !== 'Suspicious') {
    return [];
  }

  const sources = [
    input.originalContent,
    input.websiteUrl ?? '',
    input.emailSender ?? '',
    input.emailSubject ?? '',
  ].filter(Boolean);

  const byRuleId = new Map<string, RuleFinding>();
  for (const rf of input.ruleFindings) {
    if (!byRuleId.has(rf.ruleId)) {
      byRuleId.set(rf.ruleId, rf);
    }
  }

  const ruleQuote = (ruleId: string): string | null => {
    const rf = byRuleId.get(ruleId);
    if (!rf) return null;
    return verifyQuoteInSources(rf.originalQuote, sources);
  };

  const firstUrlFinding = input.ruleFindings.find((rf) =>
    rf.ruleId.startsWith('url_'),
  );
  const urlCandidates = [
    ...(input.websiteUrl
      ? extractUrlCandidates(input.websiteUrl, 'website')
      : []),
    ...extractUrlCandidates(input.originalContent, input.mode),
  ];
  const verifiedUrlQuote =
    (firstUrlFinding
      ? verifyQuoteInSources(firstUrlFinding.originalQuote, sources)
      : null) ??
    (urlCandidates[0]
      ? verifyQuoteInSources(urlCandidates[0].raw, sources)
      : null);

  const { copy: s1, shownInEnglish } = getStage1Copy(input.language);
  const matches: PlaybookMatch[] = [];

  const pushMatch = (id: PlaybookId, signals: SignalHit[]) => {
    if (signals.length < 2) return;
    const matchedQuotes = dedupeQuotes(signals);
    if (matchedQuotes.length === 0) return;
    const entry = s1.playbooks[id];
    matches.push({
      id,
      name: entry.name,
      matchedQuotes,
      signalCount: signals.length,
      whatUsuallyComesNext: [...entry.whatUsuallyComesNext],
      safeStopPoint: entry.safeStopPoint,
      shownInEnglish,
    });
  };

  // 1. Refund or prize that asks you to "receive" money through a payment approval or PIN
  {
    const signals: SignalHit[] = [];
    const pinTrapQ = ruleQuote('upi_receive_pin_trap');
    const unusualPayQ = ruleQuote('se_unusual_payment');
    const refundBaitQ =
      ruleQuote('offer_prize_lottery') ??
      findFirstVerifiedPatternQuote(REFUND_RECEIVE_PATTERNS, sources);
    const pinApprovalQ =
      ruleQuote('phish_credential_request') ??
      findFirstVerifiedPatternQuote(PIN_APPROVAL_PATTERNS, sources);
    const urgencyQ = ruleQuote('se_urgency');

    if (pinTrapQ) {
      signals.push({ key: 'pin_trap_rule', quote: pinTrapQ });
    }
    if (refundBaitQ) {
      signals.push({ key: 'refund_or_prize_cue', quote: refundBaitQ });
    }
    if (pinApprovalQ) {
      signals.push({ key: 'pin_or_approval_cue', quote: pinApprovalQ });
    } else if (unusualPayQ) {
      signals.push({ key: 'unusual_payment', quote: unusualPayQ });
    }
    if (urgencyQ) {
      signals.push({ key: 'urgency', quote: urgencyQ });
    }

    const hasCoreTrigger =
      Boolean(pinTrapQ) ||
      Boolean(unusualPayQ && refundBaitQ && pinApprovalQ);
    if (hasCoreTrigger && signals.length >= 2) {
      pushMatch('refund_pin_trap', signals);
    }
  }

  // 2. Account-block or KYC alert that pushes a link and an OTP
  {
    const signals: SignalHit[] = [];
    const kycQ = ruleQuote('phish_kyc_account_lock');
    const credQ =
      ruleQuote('phish_credential_request') ??
      ruleQuote('web_fake_login_form');
    const urgencyQ = ruleQuote('se_urgency');

    if (kycQ) signals.push({ key: 'kyc_block', quote: kycQ });
    if (credQ) signals.push({ key: 'otp_or_login', quote: credQ });
    if (verifiedUrlQuote) {
      signals.push({ key: 'link_or_url', quote: verifiedUrlQuote });
    }
    if (urgencyQ) signals.push({ key: 'urgency', quote: urgencyQ });

    if (kycQ && (credQ || verifiedUrlQuote) && signals.length >= 2) {
      pushMatch('kyc_account_block', signals);
    }
  }

  // 3. Upfront-fee offer (prize, job, loan, investment)
  {
    const signals: SignalHit[] = [];
    const feeQ = ruleQuote('offer_advance_fee');
    const offerQ =
      ruleQuote('offer_prize_lottery') ??
      ruleQuote('offer_unrealistic_earning') ??
      findFirstVerifiedPatternQuote(OFFER_CONTEXT_PATTERNS, sources);
    const payQ = ruleQuote('se_unusual_payment');
    const urgencyQ = ruleQuote('se_urgency');

    if (feeQ) signals.push({ key: 'advance_fee', quote: feeQ });
    if (offerQ) signals.push({ key: 'offer_bait', quote: offerQ });
    if (payQ) signals.push({ key: 'unusual_payment', quote: payQ });
    if (urgencyQ) signals.push({ key: 'urgency', quote: urgencyQ });

    if (feeQ && offerQ && signals.length >= 2) {
      pushMatch('upfront_fee_offer', signals);
    }
  }

  // 4. Authority impersonation with fear, secrecy and a remote-access app or transfer
  {
    const signals: SignalHit[] = [];
    const authQ = ruleQuote('se_fake_authority');
    const fearQ = ruleQuote('se_fear_threat');
    const secrecyQ = ruleQuote('se_secrecy_isolation');
    const remoteOrTransferQ =
      ruleQuote('phish_remote_app') ??
      ruleQuote('se_unusual_payment') ??
      findFirstVerifiedPatternQuote(TRANSFER_OR_SAFE_ACCOUNT_PATTERNS, sources);

    if (authQ) signals.push({ key: 'authority', quote: authQ });
    if (fearQ) signals.push({ key: 'fear_threat', quote: fearQ });
    if (secrecyQ) signals.push({ key: 'secrecy', quote: secrecyQ });
    if (remoteOrTransferQ) {
      signals.push({ key: 'remote_or_transfer', quote: remoteOrTransferQ });
    }

    if (
      authQ &&
      (fearQ || secrecyQ || remoteOrTransferQ) &&
      signals.length >= 2
    ) {
      pushMatch('authority_fear_secrecy', signals);
    }
  }

  // 5. Parcel or delivery fee link
  {
    const signals: SignalHit[] = [];
    const parcelQ = findFirstVerifiedPatternQuote(
      PARCEL_CONTEXT_PATTERNS,
      sources,
    );
    const parcelFeeQ =
      ruleQuote('offer_advance_fee') ??
      findFirstVerifiedPatternQuote(PARCEL_FEE_PATTERNS, sources);
    const urgencyQ = ruleQuote('se_urgency');

    if (parcelQ) signals.push({ key: 'parcel_context', quote: parcelQ });
    if (verifiedUrlQuote) {
      signals.push({ key: 'delivery_link', quote: verifiedUrlQuote });
    }
    if (parcelFeeQ) signals.push({ key: 'delivery_fee', quote: parcelFeeQ });
    if (urgencyQ) signals.push({ key: 'urgency', quote: urgencyQ });

    if (parcelQ && verifiedUrlQuote && signals.length >= 2) {
      pushMatch('parcel_delivery_fee', signals);
    }
  }

  // 6. Family or friend emergency money request from an unknown number
  {
    const signals: SignalHit[] = [];
    const familyQ = findFirstVerifiedPatternQuote(
      FAMILY_UNKNOWN_NUMBER_PATTERNS,
      sources,
    );
    const emergencyQ =
      findFirstVerifiedPatternQuote(EMERGENCY_CUE_PATTERNS, sources) ??
      ruleQuote('se_urgency');
    const transferQ =
      ruleQuote('se_unusual_payment') ??
      findFirstVerifiedPatternQuote(FAMILY_TRANSFER_PATTERNS, sources);
    const secrecyQ = ruleQuote('se_secrecy_isolation');

    if (familyQ) signals.push({ key: 'family_unknown_number', quote: familyQ });
    if (emergencyQ) signals.push({ key: 'emergency_cue', quote: emergencyQ });
    if (transferQ) signals.push({ key: 'money_transfer', quote: transferQ });
    if (secrecyQ) signals.push({ key: 'secrecy', quote: secrecyQ });

    if (familyQ && transferQ && signals.length >= 2) {
      pushMatch('family_friend_emergency', signals);
    }
  }

  return matches;
}
