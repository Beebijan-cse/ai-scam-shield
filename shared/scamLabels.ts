import {
  getLabelsCoverageCopy,
  type AiAssistedCoverageId,
  type CoveragePrimaryCategory,
  type NotCoveredCapabilityId,
} from './locales/labelsCoverageCopy.ts';
import { extractUrlCandidates } from './rules.ts';
import type {
  CoverageStatus,
  InputMode,
  LanguageCode,
  PlaybookMatch,
  RuleFinding,
  ScamTypeLabelId,
  ScamTypeLabelMatch,
  Verdict,
} from './types.ts';

export interface ScamTypeLabelInput {
  mode: InputMode;
  language: LanguageCode;
  verdict: Verdict;
  originalContent: string;
  websiteUrl?: string;
  emailSender?: string;
  emailSubject?: string;
  ruleFindings: RuleFinding[];
  playbookMatches?: PlaybookMatch[];
}

export const PASSED_SCAM_TYPE_LABEL_IDS: readonly ScamTypeLabelId[] = [
  'delivery_parcel',
  'job_task',
  'loan_credit',
  'investment_crypto_trading',
  'upi_payment_request',
  'impersonation',
  'account_block_kyc',
  'tech_support_remote_access',
  'utility_bill_disconnection',
  'government_tax_refund',
  'marketplace_rental_advance',
] as const;

export const DROPPED_CANDIDATE_LABELS = [
  {
    id: 'charity_donation' as const,
    name: 'Charity / Donation Scam',
    reason:
      'Reliably distinguishing fraudulent charity or disaster-relief appeals from genuine urgent community fundraisers requires checking external charity registries; keyword heuristics would risk false positives on legitimate appeals.',
  },
] as const;

export interface CoverageSpecItem {
  id: string;
  group: 'primary' | 'label' | 'ai_assisted' | 'not_covered';
  status: CoverageStatus;
  primaryCategory?: CoveragePrimaryCategory;
  labelId?: ScamTypeLabelId;
  aiAssistedId?: AiAssistedCoverageId;
  notCoveredId?: NotCoveredCapabilityId;
  /** Deterministic rule IDs in shared/rules.ts or matcher backing this coverage claim */
  backingRuleIds: readonly string[];
}

export const COVERAGE_MAP_SPEC: readonly CoverageSpecItem[] = [
  // 5 official primary categories
  {
    id: 'primary-phishing',
    group: 'primary',
    status: 'checked_by_rules',
    primaryCategory: 'Phishing Message',
    backingRuleIds: [
      'phish_credential_request',
      'phish_kyc_account_lock',
      'upi_receive_pin_trap',
    ],
  },
  {
    id: 'primary-website-link',
    group: 'primary',
    status: 'checked_by_rules',
    primaryCategory: 'Fraudulent Website / Link',
    backingRuleIds: [
      'url_lookalike_brand',
      'url_odd_tld',
      'url_ip_host',
      'url_punycode',
      'url_shortener',
      'web_fake_login_form',
    ],
  },
  {
    id: 'primary-fake-offer',
    group: 'primary',
    status: 'checked_by_rules',
    primaryCategory: 'Fake Offer / Prize Scam',
    backingRuleIds: [
      'offer_advance_fee',
      'offer_prize_lottery',
      'offer_unrealistic_earning',
      'se_unusual_payment',
    ],
  },
  {
    id: 'primary-email',
    group: 'primary',
    status: 'checked_by_rules',
    primaryCategory: 'Suspicious Email',
    backingRuleIds: ['email_freemail_impersonation', 'email_risky_attachment'],
  },
  {
    id: 'primary-social-engineering',
    group: 'primary',
    status: 'checked_by_rules',
    primaryCategory: 'Social-Engineering Attempt',
    backingRuleIds: [
      'se_urgency',
      'se_fear_threat',
      'se_fake_authority',
      'se_secrecy_isolation',
      'phish_remote_app',
    ],
  },

  // 11 deterministic scam-type labels (each backed by rules + true/false-positive tests)
  {
    id: 'label-delivery_parcel',
    group: 'label',
    status: 'checked_by_rules',
    labelId: 'delivery_parcel',
    backingRuleIds: ['offer_advance_fee', 'se_urgency', 'url_odd_tld'],
  },
  {
    id: 'label-job_task',
    group: 'label',
    status: 'checked_by_rules',
    labelId: 'job_task',
    backingRuleIds: [
      'offer_unrealistic_earning',
      'offer_advance_fee',
      'se_unusual_payment',
    ],
  },
  {
    id: 'label-loan_credit',
    group: 'label',
    status: 'checked_by_rules',
    labelId: 'loan_credit',
    backingRuleIds: [
      'offer_advance_fee',
      'email_risky_attachment',
      'phish_credential_request',
    ],
  },
  {
    id: 'label-investment_crypto_trading',
    group: 'label',
    status: 'checked_by_rules',
    labelId: 'investment_crypto_trading',
    backingRuleIds: [
      'offer_unrealistic_earning',
      'se_unusual_payment',
      'se_secrecy_isolation',
    ],
  },
  {
    id: 'label-upi_payment_request',
    group: 'label',
    status: 'checked_by_rules',
    labelId: 'upi_payment_request',
    backingRuleIds: [
      'upi_receive_pin_trap',
      'se_unusual_payment',
      'phish_credential_request',
    ],
  },
  {
    id: 'label-impersonation',
    group: 'label',
    status: 'checked_by_rules',
    labelId: 'impersonation',
    backingRuleIds: [
      'se_fake_authority',
      'email_freemail_impersonation',
      'url_lookalike_brand',
    ],
  },
  {
    id: 'label-account_block_kyc',
    group: 'label',
    status: 'checked_by_rules',
    labelId: 'account_block_kyc',
    backingRuleIds: [
      'phish_kyc_account_lock',
      'phish_credential_request',
      'web_fake_login_form',
    ],
  },
  {
    id: 'label-tech_support_remote_access',
    group: 'label',
    status: 'checked_by_rules',
    labelId: 'tech_support_remote_access',
    backingRuleIds: ['phish_remote_app', 'se_fear_threat', 'se_secrecy_isolation'],
  },
  {
    id: 'label-utility_bill_disconnection',
    group: 'label',
    status: 'checked_by_rules',
    labelId: 'utility_bill_disconnection',
    backingRuleIds: ['se_fear_threat', 'se_urgency', 'se_unusual_payment'],
  },
  {
    id: 'label-government_tax_refund',
    group: 'label',
    status: 'checked_by_rules',
    labelId: 'government_tax_refund',
    backingRuleIds: [
      'se_fake_authority',
      'email_freemail_impersonation',
      'email_risky_attachment',
    ],
  },
  {
    id: 'label-marketplace_rental_advance',
    group: 'label',
    status: 'checked_by_rules',
    labelId: 'marketplace_rental_advance',
    backingRuleIds: [
      'offer_advance_fee',
      'upi_receive_pin_trap',
      'se_unusual_payment',
    ],
  },

  // AI-assisted (no dedicated rule)
  {
    id: 'ai-charity_donation',
    group: 'ai_assisted',
    status: 'ai_assisted',
    aiAssistedId: 'charity_donation',
    backingRuleIds: [],
  },
] as const;

interface SignalHit {
  key: string;
  quote: string;
}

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
  patterns: readonly RegExp[],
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

function addDistinctSignal(
  signals: SignalHit[],
  key: string,
  quote: string | null,
) {
  if (!quote) return;
  const norm = quote.trim().toLowerCase();
  if (!norm) return;
  if (signals.some((s) => s.key === key || s.quote.toLowerCase() === norm)) {
    return;
  }
  signals.push({ key, quote: quote.trim() });
}

// Flat, bounded regexes (no nested quantifiers, linear O(n) scan) for domain context signals
const DELIVERY_PARCEL_PATTERNS: readonly RegExp[] = [
  /\b(?:parcel|package|courier|redelivery|delivery\s+(?:failed|attempt|hold|notice|fee)|shipment|consignment|customs\s+hold|india\s+post)\b/i,
  /(?:पार्सल|कूरियर|डिलीवरी|పార్సెల్|కొరియర్|డెలివరీ)/iu,
];

const JOB_TASK_PATTERNS: readonly RegExp[] = [
  /\b(?:job\s+offer|part[\s-]time\s+job|work\s+from\s+home|easy\s+home\s+tasks|like\s+and\s+earn|prepaid\s+tasks?|telegram\s+tasks?|review\s+tasks?|home\s+tasks?|hiring\s+fee|online\s+task\s+job)\b/i,
  /(?:नौकरी|पार्ट\s*टाइम|टास्क|घर\s*बैठे|ఉద్యోగం|పార్ట్\s*టైమ్|టాస్క్|ఇంటి\s*నుండే)/iu,
];

const LOAN_CREDIT_PATTERNS: readonly RegExp[] = [
  /\b(?:instant\s+loan|pre[\s-]?approved\s+loan|personal\s+loan|loan\s+approval|loan\s+app|loan\s+disbursal|credit\s+limit\s+(?:increase|upgrade)|zero\s+cibil\s+loan|fast\s+loan)\b/i,
  /(?:तुरंत\s*लोन|पर्सनल\s*लोन|लोन\s*अप्रूवल|క्रेडिट\s*లిమిట్|తక్షణ\s*లోన్|లోన్\s*యాప్)/iu,
];

const INVESTMENT_CRYPTO_PATTERNS: readonly RegExp[] = [
  /\b(?:crypto(?:currency)?|bitcoin|usdt|forex\s+trading|vip\s+(?:crypto|trading|stock)|insider\s+(?:group|tip|signal|trading)|trading\s+(?:group|signal|platform|tip)|stock\s+(?:tips?|insider)|investment\s+(?:plan|scheme|group)|double\s+your\s+money)\b/i,
  /(?:क्रिप्टो|ट्रेडिंग|इनसाइडर|निवेश\s*योजना|క్రిప్టో|ట్రేడింగ్|ఇన్‌సైడర్|పెట్టుబడి\s*పథకం)/iu,
];

const UPI_CONTEXT_PATTERNS: readonly RegExp[] = [
  /\b(?:upi\s*pin|upi\s+collect\s+request|collect\s+request|payment\s+request|scan\s+qr\s+to\s+receive|to\s+upi\s+[A-Za-z0-9._-]{2,40}@[A-Za-z]{2,20}|pay\s+via\s+upi|upi\s+id)\b/i,
  /(?:UPI\s*PIN|कलेक्ट\s*रिक्वेस्ट|यूपीआई|కలెక్ట్\s*అభ్యర్థన|యూపీఐ)/iu,
];

const FAMILY_IMPERSONATION_PATTERNS: readonly RegExp[] = [
  /\b(?:new\s+number|changed\s+my\s+number|unknown\s+number|lost\s+my\s+phone|phone\s+(?:is\s+)?broken|hi\s+(?:mom|mum|dad|papa|mummy)|hey\s+(?:mom|mum|dad|papa|mummy)|this\s+is\s+your\s+(?:son|daughter|brother|sister))\b/i,
  /(?:नया\s*नंबर|फ़ोन\s*(?:खो|टूट)|मम्मी|पापा|కొత్త\s*నంబర్|ఫోన్\s*(?:పోయింది|పాడైంది)|అమ్మా|నాన్న)/iu,
];

const BANK_IMPERSONATION_PATTERNS: readonly RegExp[] = [
  /\b(?:sbi\s+bank|hdfc\s+bank|icici\s+bank|axis\s+bank|kotak\s+bank|reserve\s+bank|rbi\s+compliance|bank\s+kyc|netbanking)\b/i,
  /(?:बैंक\s*खाता|एसबीआई|एचडीएफसी|బ్యాంక్\s*ఖాతా|ఎస్బీఐ|హెచ్‌డీఎఫ్‌సీ)/iu,
];

const TECH_SUPPORT_PATTERNS: readonly RegExp[] = [
  /\b(?:tech(?:nical)?\s+support|customer\s+support\s+desk|device\s+(?:hacked|infected|compromised)|virus\s+detected|malware\s+detected|remote\s+(?:support|access)\s+session|install\s+quicksupport|install\s+anydesk|install\s+teamviewer)\b/i,
  /(?:टेक\s*सपोर्ट|रिमोट\s*सपोर्ट|डिवाइस\s*हैक|టెక్\s*సపోర్ట్|రిమోట్\s*సపోర్ట్)/iu,
];

const UTILITY_BILL_PATTERNS: readonly RegExp[] = [
  /\b(?:electricity\s+(?:bill|connection|supply|will\s+be\s+disconnected)|power\s+(?:cut|supply|disconnection)|utility\s+bill|water\s+bill|gas\s+(?:bill|connection)|meter\s+(?:disconnect|update)|bijli\s+(?:bill|connection))\b/i,
  /(?:बिजली\s*(?:बिल|कनेक्शन|लाइन)|पानी\s*बिल|गैस\s*कनेक्शन|విద్యుత్\s*(?:బిల్లు|కనెక్షన్)|కరెంట్\s*బిల్లు)/iu,
];

const GOV_TAX_REFUND_PATTERNS: readonly RegExp[] = [
  /\b(?:income\s+tax|tax\s+refund|itr\s+refund|gst\s+(?:notice|refund)|government\s+(?:subsidy|grant|scheme)|pm\s+(?:kisan|yojana|subsidy)|epfo\s+(?:claim|refund)|aadhaar[\s-]pan\s+(?:link|penalty)|customs\s+department|national\s+telecom|cyber\s+cell)\b/i,
  /(?:इनकम\s*टैक्स|टैक्स\s*रिफंड|सरकारी\s*सब्सिडी|आधार\s*पैन|ఆదాయపు\s*పన్ను|ట్యాక్స్\s*రిఫండ్|ప్రభుత్వ\s*సబ్సిడీ)/iu,
];

const MARKETPLACE_RENTAL_PATTERNS: readonly RegExp[] = [
  /\b(?:flat\s+for\s+rent|apartment\s+for\s+rent|room\s+for\s+rent|house\s+for\s+rent|rental\s+(?:deposit|advance|listing)|visiting\s+(?:fee|pass)|gate\s+pass\s+fee|booking\s+token|olx\s+(?:buyer|listing)|marketplace\s+(?:buyer|listing)|used\s+(?:sofa|bike|bicycle|phone|furniture)\s+(?:listed|listing)|buy\s+your\s+listed)\b/i,
  /(?:किराए\s*का\s*फ्लैट|रेंटल\s*एडवांस|गेट\s*पास\s*फीस|అద్దె\s*ఫ్లాట్|అద్దె\s*అడ్వాన్స్|గేట్\s*పాస్\s*ఫీజు)/iu,
];

/**
 * Deterministically assigns zero, one, or more specific scam-type labels using ONLY
 * rule findings, playbook signals, and verified verbatim quotes from user-supplied text.
 *
 * Hard invariants:
 * - Returns [] for "Can't tell from this content" and "No strong warning signs".
 * - Requires at least 2 distinct matched signals per label.
 * - Never changes score, verdict, confidence, or primary category.
 * - Never consults AI output; AI cannot add or remove labels.
 */
export function matchScamTypeLabels(
  input: ScamTypeLabelInput,
): ScamTypeLabelMatch[] {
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

  const playbookIds = new Set((input.playbookMatches ?? []).map((p) => p.id));

  const { copy, shownInEnglish } = getLabelsCoverageCopy(input.language);
  const matches: ScamTypeLabelMatch[] = [];

  const pushLabel = (id: ScamTypeLabelId, signals: SignalHit[]) => {
    if (signals.length < 2) return;
    const matchedQuotes = dedupeQuotes(signals);
    if (matchedQuotes.length === 0) return;
    matches.push({
      id,
      name: copy.scamTypeLabels[id].name,
      matchedQuotes,
      signalCount: signals.length,
      shownInEnglish,
    });
  };

  // 1. Delivery / Parcel Scam
  {
    const signals: SignalHit[] = [];
    const parcelCtx = findFirstVerifiedPatternQuote(
      DELIVERY_PARCEL_PATTERNS,
      sources,
    );
    if (parcelCtx) {
      addDistinctSignal(signals, 'parcel_context', parcelCtx);
      addDistinctSignal(signals, 'url_signal', verifiedUrlQuote);
      addDistinctSignal(signals, 'advance_fee', ruleQuote('offer_advance_fee'));
      addDistinctSignal(signals, 'urgency', ruleQuote('se_urgency'));
      addDistinctSignal(signals, 'unusual_pay', ruleQuote('se_unusual_payment'));
      addDistinctSignal(signals, 'cred_ask', ruleQuote('phish_credential_request'));
      addDistinctSignal(signals, 'pin_trap', ruleQuote('upi_receive_pin_trap'));
      if (playbookIds.has('parcel_delivery_fee')) {
        const pbQuote = input.playbookMatches?.find(
          (p) => p.id === 'parcel_delivery_fee',
        )?.matchedQuotes[0];
        addDistinctSignal(
          signals,
          'playbook_parcel',
          verifyQuoteInSources(pbQuote, sources),
        );
      }
      pushLabel('delivery_parcel', signals);
    }
  }

  // 2. Job / Task Scam
  {
    const signals: SignalHit[] = [];
    const jobCtx = findFirstVerifiedPatternQuote(JOB_TASK_PATTERNS, sources);
    if (jobCtx) {
      addDistinctSignal(signals, 'job_context', jobCtx);
      addDistinctSignal(
        signals,
        'unrealistic_earning',
        ruleQuote('offer_unrealistic_earning'),
      );
      addDistinctSignal(signals, 'advance_fee', ruleQuote('offer_advance_fee'));
      addDistinctSignal(signals, 'unusual_pay', ruleQuote('se_unusual_payment'));
      addDistinctSignal(signals, 'pin_trap', ruleQuote('upi_receive_pin_trap'));
      addDistinctSignal(signals, 'urgency', ruleQuote('se_urgency'));
      addDistinctSignal(signals, 'cred_ask', ruleQuote('phish_credential_request'));
      addDistinctSignal(signals, 'url_signal', verifiedUrlQuote);
      pushLabel('job_task', signals);
    }
  }

  // 3. Loan / Credit Scam
  {
    const signals: SignalHit[] = [];
    const loanCtx = findFirstVerifiedPatternQuote(LOAN_CREDIT_PATTERNS, sources);
    if (loanCtx) {
      addDistinctSignal(signals, 'loan_context', loanCtx);
      addDistinctSignal(signals, 'advance_fee', ruleQuote('offer_advance_fee'));
      addDistinctSignal(
        signals,
        'risky_attachment',
        ruleQuote('email_risky_attachment'),
      );
      addDistinctSignal(signals, 'unusual_pay', ruleQuote('se_unusual_payment'));
      addDistinctSignal(signals, 'cred_ask', ruleQuote('phish_credential_request'));
      addDistinctSignal(signals, 'fake_login', ruleQuote('web_fake_login_form'));
      addDistinctSignal(signals, 'pin_trap', ruleQuote('upi_receive_pin_trap'));
      addDistinctSignal(signals, 'urgency', ruleQuote('se_urgency'));
      addDistinctSignal(signals, 'url_signal', verifiedUrlQuote);
      pushLabel('loan_credit', signals);
    }
  }

  // 4. Investment / Crypto / Trading Scam
  {
    const signals: SignalHit[] = [];
    const invCtx = findFirstVerifiedPatternQuote(
      INVESTMENT_CRYPTO_PATTERNS,
      sources,
    );
    if (invCtx) {
      addDistinctSignal(signals, 'investment_context', invCtx);
      addDistinctSignal(
        signals,
        'unrealistic_earning',
        ruleQuote('offer_unrealistic_earning'),
      );
      addDistinctSignal(signals, 'advance_fee', ruleQuote('offer_advance_fee'));
      addDistinctSignal(signals, 'unusual_pay', ruleQuote('se_unusual_payment'));
      addDistinctSignal(signals, 'secrecy', ruleQuote('se_secrecy_isolation'));
      addDistinctSignal(signals, 'urgency', ruleQuote('se_urgency'));
      addDistinctSignal(signals, 'cred_ask', ruleQuote('phish_credential_request'));
      addDistinctSignal(signals, 'url_signal', verifiedUrlQuote);
      pushLabel('investment_crypto_trading', signals);
    }
  }

  // 5. UPI / Payment Request Scam
  {
    const signals: SignalHit[] = [];
    const pinTrapQ = ruleQuote('upi_receive_pin_trap');
    const upiCtx =
      pinTrapQ ?? findFirstVerifiedPatternQuote(UPI_CONTEXT_PATTERNS, sources);
    if (upiCtx) {
      addDistinctSignal(signals, 'upi_context', upiCtx);
      addDistinctSignal(signals, 'unusual_pay', ruleQuote('se_unusual_payment'));
      addDistinctSignal(signals, 'cred_ask', ruleQuote('phish_credential_request'));
      addDistinctSignal(signals, 'advance_fee', ruleQuote('offer_advance_fee'));
      addDistinctSignal(signals, 'urgency', ruleQuote('se_urgency'));
      if (playbookIds.has('refund_pin_trap')) {
        const pbQuotes =
          input.playbookMatches?.find((p) => p.id === 'refund_pin_trap')
            ?.matchedQuotes ?? [];
        for (const q of pbQuotes) {
          addDistinctSignal(
            signals,
            'playbook_refund_pin',
            verifyQuoteInSources(q, sources),
          );
        }
      }
      pushLabel('upi_payment_request', signals);
    }
  }

  // 6. Impersonation (Family, Authority or Bank)
  {
    const signals: SignalHit[] = [];
    const authQ = ruleQuote('se_fake_authority');
    const freemailAuthQ = ruleQuote('email_freemail_impersonation');
    const lookalikeQ = ruleQuote('url_lookalike_brand');
    const familyQ = findFirstVerifiedPatternQuote(
      FAMILY_IMPERSONATION_PATTERNS,
      sources,
    );
    const bankQ = findFirstVerifiedPatternQuote(
      BANK_IMPERSONATION_PATTERNS,
      sources,
    );
    const impersonationAnchor =
      authQ ?? freemailAuthQ ?? lookalikeQ ?? familyQ ?? bankQ;

    if (impersonationAnchor) {
      addDistinctSignal(signals, 'impersonation_anchor', impersonationAnchor);
      addDistinctSignal(signals, 'fear_threat', ruleQuote('se_fear_threat'));
      addDistinctSignal(signals, 'secrecy', ruleQuote('se_secrecy_isolation'));
      addDistinctSignal(signals, 'remote_app', ruleQuote('phish_remote_app'));
      addDistinctSignal(signals, 'cred_ask', ruleQuote('phish_credential_request'));
      addDistinctSignal(signals, 'kyc_lock', ruleQuote('phish_kyc_account_lock'));
      addDistinctSignal(signals, 'fake_login', ruleQuote('web_fake_login_form'));
      addDistinctSignal(signals, 'unusual_pay', ruleQuote('se_unusual_payment'));
      addDistinctSignal(
        signals,
        'risky_attachment',
        ruleQuote('email_risky_attachment'),
      );
      addDistinctSignal(signals, 'urgency', ruleQuote('se_urgency'));
      pushLabel('impersonation', signals);
    }
  }

  // 7. Account Block / KYC Scam
  {
    const signals: SignalHit[] = [];
    const kycQ = ruleQuote('phish_kyc_account_lock');
    if (kycQ) {
      addDistinctSignal(signals, 'kyc_lock', kycQ);
      addDistinctSignal(signals, 'cred_ask', ruleQuote('phish_credential_request'));
      addDistinctSignal(signals, 'fake_login', ruleQuote('web_fake_login_form'));
      addDistinctSignal(signals, 'url_signal', verifiedUrlQuote);
      addDistinctSignal(signals, 'urgency', ruleQuote('se_urgency'));
      addDistinctSignal(signals, 'secrecy', ruleQuote('se_secrecy_isolation'));
      pushLabel('account_block_kyc', signals);
    }
  }

  // 8. Tech Support / Remote Access Scam
  {
    const signals: SignalHit[] = [];
    const remoteQ = ruleQuote('phish_remote_app');
    const techCtx =
      remoteQ ?? findFirstVerifiedPatternQuote(TECH_SUPPORT_PATTERNS, sources);
    if (techCtx) {
      addDistinctSignal(signals, 'remote_or_tech', techCtx);
      addDistinctSignal(signals, 'fake_authority', ruleQuote('se_fake_authority'));
      addDistinctSignal(signals, 'fear_threat', ruleQuote('se_fear_threat'));
      addDistinctSignal(signals, 'secrecy', ruleQuote('se_secrecy_isolation'));
      addDistinctSignal(signals, 'cred_ask', ruleQuote('phish_credential_request'));
      addDistinctSignal(signals, 'urgency', ruleQuote('se_urgency'));
      addDistinctSignal(signals, 'unusual_pay', ruleQuote('se_unusual_payment'));
      addDistinctSignal(
        signals,
        'risky_attachment',
        ruleQuote('email_risky_attachment'),
      );
      addDistinctSignal(signals, 'url_signal', verifiedUrlQuote);
      pushLabel('tech_support_remote_access', signals);
    }
  }

  // 9. Utility Bill / Disconnection Scam
  {
    const signals: SignalHit[] = [];
    const utilCtx = findFirstVerifiedPatternQuote(UTILITY_BILL_PATTERNS, sources);
    if (utilCtx) {
      addDistinctSignal(signals, 'utility_context', utilCtx);
      // Require a distinct corroborating signal (not identical to utility_context)
      addDistinctSignal(signals, 'urgency', ruleQuote('se_urgency'));
      addDistinctSignal(signals, 'fear_threat', ruleQuote('se_fear_threat'));
      addDistinctSignal(signals, 'unusual_pay', ruleQuote('se_unusual_payment'));
      addDistinctSignal(signals, 'remote_app', ruleQuote('phish_remote_app'));
      addDistinctSignal(signals, 'cred_ask', ruleQuote('phish_credential_request'));
      addDistinctSignal(signals, 'advance_fee', ruleQuote('offer_advance_fee'));
      addDistinctSignal(signals, 'url_signal', verifiedUrlQuote);
      pushLabel('utility_bill_disconnection', signals);
    }
  }

  // 10. Government / Tax Refund Scam
  {
    const signals: SignalHit[] = [];
    const govCtx = findFirstVerifiedPatternQuote(GOV_TAX_REFUND_PATTERNS, sources);
    if (govCtx) {
      addDistinctSignal(signals, 'gov_tax_context', govCtx);
      addDistinctSignal(
        signals,
        'freemail_auth',
        ruleQuote('email_freemail_impersonation'),
      );
      addDistinctSignal(
        signals,
        'risky_attachment',
        ruleQuote('email_risky_attachment'),
      );
      addDistinctSignal(signals, 'cred_ask', ruleQuote('phish_credential_request'));
      addDistinctSignal(signals, 'pin_trap', ruleQuote('upi_receive_pin_trap'));
      addDistinctSignal(signals, 'advance_fee', ruleQuote('offer_advance_fee'));
      addDistinctSignal(signals, 'fear_threat', ruleQuote('se_fear_threat'));
      addDistinctSignal(signals, 'secrecy', ruleQuote('se_secrecy_isolation'));
      addDistinctSignal(signals, 'remote_app', ruleQuote('phish_remote_app'));
      addDistinctSignal(signals, 'urgency', ruleQuote('se_urgency'));
      addDistinctSignal(signals, 'url_signal', verifiedUrlQuote);
      pushLabel('government_tax_refund', signals);
    }
  }

  // 11. Marketplace / Rental Advance Scam
  {
    const signals: SignalHit[] = [];
    const mktCtx = findFirstVerifiedPatternQuote(
      MARKETPLACE_RENTAL_PATTERNS,
      sources,
    );
    if (mktCtx) {
      addDistinctSignal(signals, 'marketplace_rental_context', mktCtx);
      addDistinctSignal(signals, 'advance_fee', ruleQuote('offer_advance_fee'));
      addDistinctSignal(signals, 'pin_trap', ruleQuote('upi_receive_pin_trap'));
      addDistinctSignal(signals, 'unusual_pay', ruleQuote('se_unusual_payment'));
      addDistinctSignal(signals, 'cred_ask', ruleQuote('phish_credential_request'));
      addDistinctSignal(signals, 'urgency', ruleQuote('se_urgency'));
      addDistinctSignal(signals, 'url_signal', verifiedUrlQuote);
      pushLabel('marketplace_rental_advance', signals);
    }
  }

  return matches;
}
