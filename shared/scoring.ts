import { mapMaskedSpanToOriginal, maskSensitiveData } from './masking.ts';
import { hasValidUrlCandidate, runDeterministicRules } from './rules.ts';
import { localizeRuleFinding } from './locales/ruleCopy.ts';
import {
  getExtraCopy,
  getLocalizedFallbackCopy,
  getStage1Copy,
} from './i18n.ts';
import { matchScamPlaybooks } from './playbooks.ts';
import { matchScamTypeLabels } from './scamLabels.ts';
import type {
  AiFinding,
  AnalysisRequest,
  AnalysisResponse,
  ConfidenceLevel,
  ManipulationTactic,
  MaskingResult,
  RawAiAssessment,
  RuleFinding,
  ScamCategory,
  ScoreThresholdBand,
  Verdict,
} from './types.ts';

export const SCORE_THRESHOLDS: ScoreThresholdBand[] = [
  {
    verdict: 'Likely scam',
    rangeLabel: '50 to 100 points',
    description:
      'Multiple strong warning indicators or high-risk requests were detected by deterministic rules.',
  },
  {
    verdict: 'Suspicious',
    rangeLabel: '20 to 49 points',
    description:
      'One or more concerning indicators were found. Pause and verify through an official channel before acting.',
  },
  {
    verdict: 'No strong warning signs',
    rangeLabel: '0 to 19 points (clear neutral context)',
    description:
      'No strong rule indicators appeared in the supplied text. This is not a guarantee of safety.',
  },
  {
    verdict: "Can't tell from this content",
    rangeLabel: '0 to 19 points (thin or unverified context)',
    description:
      'The supplied text is too brief or lacks verifiable details to judge risk reliably.',
  },
];

const VERDICT_RANK: Record<Verdict, number> = {
  'No strong warning signs': 0,
  "Can't tell from this content": 0,
  Suspicious: 1,
  'Likely scam': 2,
};

export const VALID_TACTICS = new Set<ManipulationTactic>([
  'Urgency',
  'Fear / Threat',
  'Fake Authority',
  'Reward Bait',
  'Secrecy / Isolation',
  'Credential Request',
  'Unusual Payment Request',
  'URL Deception',
  'Suspicious Attachment',
  'Sender Impersonation',
]);

/**
 * Verifies that a quote returned by AI exists verbatim as an exact substring
 * in the masked text that the AI analyzed. Returns start/end indices or null.
 */
export function verifyVerbatimQuote(
  quote: string | undefined,
  analyzedText: string,
): { start: number; end: number; exactQuote: string } | null {
  if (!quote || typeof quote !== 'string') return null;
  const trimmed = quote.trim();
  if (trimmed.length < 3) return null;
  const index = analyzedText.indexOf(trimmed);
  if (index === -1) return null;
  return {
    start: index,
    end: index + trimmed.length,
    exactQuote: trimmed,
  };
}

function inferPrimaryCategory(
  mode: AnalysisRequest['mode'],
  findings: RuleFinding[],
  verdict: Verdict,
): ScamCategory {
  if (verdict === "Can't tell from this content") {
    return 'Insufficient Information';
  }
  if (findings.length === 0) {
    return 'No Clear Scam Pattern';
  }

  // Score categories by summed points from matched rules
  const totals = new Map<ScamCategory, number>();
  for (const f of findings) {
    totals.set(f.categoryHint, (totals.get(f.categoryHint) ?? 0) + f.points);
  }

  // Mode-aware tie-breakers for clarity
  if (mode === 'link' || mode === 'website') {
    const urlPts = totals.get('Fraudulent Website / Link') ?? 0;
    if (urlPts > 0) return 'Fraudulent Website / Link';
  }
  if (mode === 'email') {
    const emailPts = totals.get('Suspicious Email') ?? 0;
    if (emailPts > 0) return 'Suspicious Email';
  }

  let bestCat: ScamCategory = findings[0].categoryHint;
  let bestScore = -1;
  for (const [cat, pts] of totals.entries()) {
    if (pts > bestScore) {
      bestScore = pts;
      bestCat = cat;
    }
  }
  return bestCat;
}

function collectUniqueTactics(
  ruleFindings: RuleFinding[],
  aiFindings: AiFinding[],
): ManipulationTactic[] {
  const seen = new Set<ManipulationTactic>();
  for (const rf of ruleFindings) seen.add(rf.tactic);
  for (const af of aiFindings) seen.add(af.tactic);
  return Array.from(seen);
}

function isUrlOnlyWithoutPageText(request: AnalysisRequest): boolean {
  if (request.mode === 'link') return true;
  if (request.mode === 'website') {
    const body = request.content.trim();
    const url = (request.websiteUrl ?? '').trim();
    return Boolean(url) && (body.length === 0 || body === url);
  }
  return false;
}

function isAmbiguousLowSignalContent(
  request: AnalysisRequest,
  findings: RuleFinding[],
  rawRuleScore: number,
): boolean {
  if (rawRuleScore >= 20) return false;
  const text = request.content.trim();
  const websiteUrl = (request.websiteUrl ?? '').trim();
  const hasUrl =
    hasValidUrlCandidate(text, request.mode) ||
    (websiteUrl ? hasValidUrlCandidate(websiteUrl, 'website') : false);

  // Link/Website mode without any valid parsed domain/IP structure cannot be judged
  if ((request.mode === 'link' || request.mode === 'website') && !hasUrl) {
    return true;
  }

  // Requirement 1: A clean-looking URL with 0 rule points in Link Check or URL-only Website Check
  // cannot be verified by structure alone (domain ownership, reputation, and live page are not checked).
  if (isUrlOnlyWithoutPageText(request)) {
    return true;
  }

  // Very short message without enough context
  if (request.mode !== 'link' && request.mode !== 'website' && text.length < 55) {
    return true;
  }

  // Unverified payment, delivery, parcel, balance, or action request from unknown context
  const hasUnverifiedActionAsk =
    /\b(?:pending\s+balance|balance\s+of|amount\s+due|payment\s+due|parcel|delivery|order\s*#?\d+|confirm\s+if\s+someone|confirm\s+your|pay\s+on\s+delivery|due\s+today|call\s+back|reply\s+yes)\b/i.test(
      text,
    ) || /(?:₹|rs\.?|inr)\s*\d+/i.test(text);

  // Neutral self-verifying reminder markers (no payment ask, explicit no-reply or official card check)
  const hasCalmSelfVerifyAnchor =
    /\b(?:no\s+reply\s+is\s+required|printed\s+on\s+your|appointment\s+card|checkup|reminder\s+for\s+your)\b/i.test(
      text,
    );

  if (hasUnverifiedActionAsk && !hasCalmSelfVerifyAnchor) {
    return true;
  }

  // If 1 small weak rule fired (<20 pts) with no other evidence, remain cautious/ambiguous
  if (findings.length > 0 && rawRuleScore < 20) {
    return true;
  }

  return false;
}

export function buildRuleOnlyResponse(
  request: AnalysisRequest,
  aiStatus: 'loading' | 'unavailable',
  aiUnavailableReason?: string,
): { response: AnalysisResponse; masking: MaskingResult } {
  const websiteUrl = request.websiteUrl?.trim() || undefined;
  const rawBodyTrimmed = request.content.trim();
  const isUrlOnly =
    request.mode === 'link' ||
    (request.mode === 'website' &&
      Boolean(websiteUrl) &&
      (rawBodyTrimmed.length === 0 || rawBodyTrimmed === websiteUrl));
  const effectiveContent =
    rawBodyTrimmed || (request.mode === 'website' && websiteUrl ? websiteUrl : '');
  const effectiveRequest: AnalysisRequest = {
    ...request,
    content: effectiveContent,
    websiteUrl,
  };

  const masking = maskSensitiveData(effectiveContent);
  const rawRuleFindings = runDeterministicRules({
    mode: effectiveRequest.mode,
    content: effectiveContent,
    websiteUrl,
    emailSender: effectiveRequest.emailSender,
    emailSubject: effectiveRequest.emailSubject,
  });
  const ruleFindings = rawRuleFindings.map((rf) =>
    localizeRuleFinding(rf, effectiveRequest.language),
  );

  const rawRuleScore = ruleFindings.reduce((sum, item) => sum + item.points, 0);
  const ruleScore = Math.min(100, rawRuleScore);
  const scoreCapped = rawRuleScore > 100;

  const hasValidUrl =
    hasValidUrlCandidate(effectiveContent, effectiveRequest.mode) ||
    (websiteUrl ? hasValidUrlCandidate(websiteUrl, 'website') : false);
  const isUnknownCleanUrl = rawRuleScore === 0 && isUrlOnly && hasValidUrl;

  let baseRuleVerdict: Verdict;
  if (ruleScore >= 50) {
    baseRuleVerdict = 'Likely scam';
  } else if (ruleScore >= 20) {
    baseRuleVerdict = 'Suspicious';
  } else if (isAmbiguousLowSignalContent(effectiveRequest, ruleFindings, rawRuleScore)) {
    baseRuleVerdict = "Can't tell from this content";
  } else {
    baseRuleVerdict = 'No strong warning signs';
  }

  const category = inferPrimaryCategory(
    effectiveRequest.mode,
    ruleFindings,
    baseRuleVerdict,
  );

  let confidence: ConfidenceLevel;
  let confidenceReason: string;
  const copy = getLocalizedFallbackCopy(
    effectiveRequest.language,
    baseRuleVerdict,
    category,
  );
  const extra = getExtraCopy(effectiveRequest.language);

  if (baseRuleVerdict === "Can't tell from this content") {
    confidence = 'Low';
    confidenceReason = isUnknownCleanUrl
      ? extra.unknownUrlConfidenceReason
      : copy.confidenceReasons.lowAmbiguous;
  } else if (ruleFindings.length >= 3 || rawRuleScore >= 70) {
    confidence = aiStatus === 'unavailable' ? 'Medium' : 'High';
    confidenceReason =
      aiStatus === 'unavailable'
        ? copy.confidenceReasons.mediumRuleOnlyStrong
        : copy.confidenceReasons.highMultipleRules;
  } else if (ruleFindings.length >= 1) {
    confidence = 'Medium';
    confidenceReason = copy.confidenceReasons.mediumRuleOnly;
  } else {
    confidence = aiStatus === 'unavailable' ? 'Low' : 'Medium';
    confidenceReason = copy.confidenceReasons.lowNoSignals;
  }

  const hasPinTrapRule = ruleFindings.some(
    (rf) => rf.ruleId === 'upi_receive_pin_trap',
  );
  const stage1 = getStage1Copy(effectiveRequest.language);
  const pinTrapSuffix = stage1.shownInEnglish
    ? ` (${stage1.shownInEnglishLabel})`
    : '';

  const saferDecision = hasPinTrapRule
    ? `${stage1.copy.pinTrapRule.saferDecision}${pinTrapSuffix}`
    : isUnknownCleanUrl
      ? extra.unknownUrlDecision
      : copy.saferDecision;
  const cannotDetermine =
    baseRuleVerdict === "Can't tell from this content"
      ? isUnknownCleanUrl
        ? extra.unknownUrlCannotDetermine
        : copy.cannotDetermine
      : [];
  const whatToVerify =
    baseRuleVerdict === "Can't tell from this content"
      ? isUnknownCleanUrl
        ? extra.unknownUrlWhatToVerify
        : copy.whatToVerify
      : [];
  const actionSteps = hasPinTrapRule
    ? stage1.copy.pinTrapRule.preventSteps.map((step, idx) =>
        idx === 0 && stage1.shownInEnglish
          ? `${step} (${stage1.shownInEnglishLabel})`
          : step,
      )
    : isUnknownCleanUrl
      ? extra.unknownUrlSteps
      : copy.actionSteps;

  const playbookMatches = matchScamPlaybooks({
    mode: effectiveRequest.mode,
    language: effectiveRequest.language,
    verdict: baseRuleVerdict,
    originalContent: effectiveContent,
    websiteUrl,
    emailSender: effectiveRequest.emailSender,
    emailSubject: effectiveRequest.emailSubject,
    ruleFindings,
  });

  const scamTypeLabels = matchScamTypeLabels({
    mode: effectiveRequest.mode,
    language: effectiveRequest.language,
    verdict: baseRuleVerdict,
    originalContent: effectiveContent,
    websiteUrl,
    emailSender: effectiveRequest.emailSender,
    emailSubject: effectiveRequest.emailSubject,
    ruleFindings,
    playbookMatches,
  });

  const response: AnalysisResponse = {
    mode: effectiveRequest.mode,
    language: effectiveRequest.language,
    originalContent: effectiveContent,
    websiteUrl,
    emailSender: effectiveRequest.emailSender,
    emailSubject: effectiveRequest.emailSubject,
    maskedSummary: {
      maskedCount: masking.maskedCount,
      maskedKinds: masking.maskedKinds,
    },
    detect: {
      verdict: baseRuleVerdict,
      baseRuleVerdict,
      aiRaised: false,
      category,
      detectedTactics: collectUniqueTactics(ruleFindings, []),
      scamTypeLabels,
      confidence,
      confidenceReason,
      ruleScore,
      rawRuleScore,
      scoreCapped,
      thresholds: SCORE_THRESHOLDS,
      saferDecision,
    },
    explain: {
      ruleFindings,
      aiFindings: [],
      aiDisagreesWithRules: false,
      cannotDetermine,
      whatToVerify,
      droppedAiQuoteCount: 0,
      playbookMatches,
    },
    prevent: {
      intro: copy.preventIntro,
      steps: actionSteps,
      indiaActionPlan: copy.indiaActionPlan,
      spotNextTimeTip: copy.spotNextTimeTip,
    },
    aiStatus,
    aiUnavailableReason,
    limitationsNote: copy.limitationsNote,
  };

  return { response, masking };
}

export function stripLeadingStepNumber(step: string): string {
  return step.replace(/^(?:step\s*)?\d+\s*[.):-]\s*/i, '').trim();
}

const PROBABILITY_WORDING_REGEX =
  /\b(?:\d{1,3}\s*%\s*(?:safe|scam|legit|legitimate|fraud|risk|chance|probability|certain|sure|likely|fake|trustworthy)|zero\s+risk|guaranteed\s+safe|100\s*%)\b/i;

function containsProbabilityWording(text: string): boolean {
  return PROBABILITY_WORDING_REGEX.test(text);
}

function sanitizeNoProbabilityWording(
  text: string | undefined,
  fallback: string,
): string {
  const trimmed = (text ?? '').trim();
  if (!trimmed) return fallback;
  if (containsProbabilityWording(trimmed)) {
    return fallback;
  }
  return trimmed;
}

/**
 * Merges validated AI output onto the deterministic rule assessment while enforcing
 * all hard invariants:
 * 1. AI NEVER adds, removes, or changes ruleScore points.
 * 2. Every AI quote must exist verbatim in maskedText (or masked websiteUrl) or is dropped.
 * 3. AI can NEVER lower the verdict below baseRuleVerdict (nor replace safe advice when attempting to downgrade).
 * 4. Verdict escalation guardrails:
 *    - 0 verified verbatim quotes (or missing reason) => AI CANNOT raise the verdict.
 *    - 1 verified verbatim quote (or single tactic) => AI may raise by at most ONE level (+1).
 *    - Strong multi-evidence verbatim escalation: ONLY when AI outputs "Likely scam" backed by
 *      >= 2 distinct verified verbatim quotes spanning >= 2 distinct manipulation tactics plus a
 *      plain-language reason, AI may raise a rule-missed verdict directly to "Likely scam" while
 *      keeping baseRuleVerdict and ruleScore strictly unchanged and visibly disclosed.
 * 5. If AI disagrees with rules, both perspectives are preserved and flagged.
 */
export function applyAiGuardrails(
  ruleResponse: AnalysisResponse,
  masking: MaskingResult,
  aiOutput: RawAiAssessment,
  websiteUrlMasking?: MaskingResult,
  emailSubjectMasking?: MaskingResult,
): AnalysisResponse {
  const baseVerdict = ruleResponse.detect.baseRuleVerdict;
  const baseRank = VERDICT_RANK[baseVerdict];
  const aiRank = VERDICT_RANK[aiOutput.aiVerdict] ?? baseRank;
  const extra = getExtraCopy(ruleResponse.language);

  // 1. Verify every AI finding quote verbatim against maskedText, websiteUrl, or email headers
  let droppedAiQuoteCount = 0;
  const verifiedAiFindings: AiFinding[] = [];
  const websiteUrlText =
    websiteUrlMasking?.maskedText ?? ruleResponse.websiteUrl ?? '';
  const emailSenderText = ruleResponse.emailSender ?? '';
  const emailSubjectText =
    emailSubjectMasking?.maskedText ?? ruleResponse.emailSubject ?? '';

  for (const item of aiOutput.aiFindings ?? []) {
    const verifiedInBody = verifyVerbatimQuote(item.quote, masking.maskedText);
    const verifiedInUrl =
      !verifiedInBody && websiteUrlText
        ? verifyVerbatimQuote(item.quote, websiteUrlText)
        : null;
    const verifiedInSender =
      !verifiedInBody && !verifiedInUrl && emailSenderText
        ? verifyVerbatimQuote(item.quote, emailSenderText)
        : null;
    const verifiedInSubject =
      !verifiedInBody && !verifiedInUrl && !verifiedInSender && emailSubjectText
        ? verifyVerbatimQuote(item.quote, emailSubjectText)
        : null;

    if (
      !verifiedInBody &&
      !verifiedInUrl &&
      !verifiedInSender &&
      !verifiedInSubject
    ) {
      droppedAiQuoteCount += 1;
      continue;
    }

    const tactic: ManipulationTactic = VALID_TACTICS.has(item.tactic)
      ? item.tactic
      : 'Urgency';

    if (verifiedInBody) {
      const mapped = mapMaskedSpanToOriginal(
        ruleResponse.originalContent,
        masking.replacements,
        verifiedInBody.start,
        verifiedInBody.end,
      );
      verifiedAiFindings.push({
        id: `ai-finding-${verifiedAiFindings.length + 1}`,
        title: item.title.trim().slice(0, 140),
        quote: verifiedInBody.exactQuote,
        originalQuote: mapped.originalQuote,
        startIndex: mapped.startIndex,
        endIndex: mapped.endIndex,
        tactic,
        explanation: item.explanation.trim().slice(0, 500),
        source: 'ai',
      });
    } else if (verifiedInUrl) {
      const mappedUrlQuote = websiteUrlMasking
        ? mapMaskedSpanToOriginal(
            ruleResponse.websiteUrl ?? websiteUrlText,
            websiteUrlMasking.replacements,
            verifiedInUrl.start,
            verifiedInUrl.end,
          ).originalQuote
        : verifiedInUrl.exactQuote;
      verifiedAiFindings.push({
        id: `ai-finding-${verifiedAiFindings.length + 1}`,
        title: item.title.trim().slice(0, 140),
        quote: verifiedInUrl.exactQuote,
        originalQuote: mappedUrlQuote,
        startIndex: -1,
        endIndex: -1,
        tactic,
        explanation: item.explanation.trim().slice(0, 500),
        source: 'ai',
      });
    } else if (verifiedInSender) {
      verifiedAiFindings.push({
        id: `ai-finding-${verifiedAiFindings.length + 1}`,
        title: item.title.trim().slice(0, 140),
        quote: verifiedInSender.exactQuote,
        originalQuote: verifiedInSender.exactQuote,
        startIndex: -1,
        endIndex: -1,
        tactic,
        explanation: item.explanation.trim().slice(0, 500),
        source: 'ai',
      });
    } else if (verifiedInSubject) {
      const mappedSubjectQuote = emailSubjectMasking
        ? mapMaskedSpanToOriginal(
            ruleResponse.emailSubject ?? emailSubjectText,
            emailSubjectMasking.replacements,
            verifiedInSubject.start,
            verifiedInSubject.end,
          ).originalQuote
        : verifiedInSubject.exactQuote;
      verifiedAiFindings.push({
        id: `ai-finding-${verifiedAiFindings.length + 1}`,
        title: item.title.trim().slice(0, 140),
        quote: verifiedInSubject.exactQuote,
        originalQuote: mappedSubjectQuote,
        startIndex: -1,
        endIndex: -1,
        tactic,
        explanation: item.explanation.trim().slice(0, 500),
        source: 'ai',
      });
    }
  }

  // 2. Verdict raise check: NEVER lower; 0 verified quotes = no raise;
  // 1 quote/tactic = max +1 rank; >=2 distinct verified verbatim quotes across >=2 tactics + "Likely scam" = may escalate to "Likely scam"
  let finalVerdict: Verdict = baseVerdict;
  let aiRaised = false;
  let aiRaisedReason: string | undefined;
  let aiRaisedQuote: string | undefined;
  let aiRaisedEvidenceCount: number | undefined;

  if (aiRank > baseRank) {
    const verifiedRaiseBody = verifyVerbatimQuote(
      aiOutput.raiseVerdictQuote,
      masking.maskedText,
    );
    const verifiedRaiseUrl =
      !verifiedRaiseBody && websiteUrlText
        ? verifyVerbatimQuote(aiOutput.raiseVerdictQuote, websiteUrlText)
        : null;
    const fallbackRaiseQuote = verifiedAiFindings[0];
    const reasonText = aiOutput.raiseVerdictReason?.trim();

    if ((verifiedRaiseBody || verifiedRaiseUrl || fallbackRaiseQuote) && reasonText) {
      const uniqueAiQuotes = new Set(
        verifiedAiFindings.map((f) => f.quote.toLowerCase()),
      );
      const uniqueAiTactics = new Set(verifiedAiFindings.map((f) => f.tactic));
      const HIGH_SEVERITY_ESCALATION_TACTICS = new Set<ManipulationTactic>([
        'Credential Request',
        'Fear / Threat',
        'Secrecy / Isolation',
        'Reward Bait',
        'URL Deception',
        'Suspicious Attachment',
        'Fake Authority',
      ]);
      const hasHighSeverityAiTactic = verifiedAiFindings.some((f) =>
        HIGH_SEVERITY_ESCALATION_TACTICS.has(f.tactic),
      );
      const hasMultiEvidenceStrongEscalation =
        aiRank === 2 &&
        uniqueAiQuotes.size >= 2 &&
        uniqueAiTactics.size >= 2 &&
        hasHighSeverityAiTactic;

      const targetRank = hasMultiEvidenceStrongEscalation
        ? 2
        : Math.min(2, baseRank + 1);
      finalVerdict = targetRank === 2 ? 'Likely scam' : 'Suspicious';
      aiRaised = true;
      aiRaisedEvidenceCount = Math.max(1, uniqueAiQuotes.size);
      aiRaisedReason = reasonText.slice(0, 320);
      if (verifiedRaiseBody) {
        const mappedRaise = mapMaskedSpanToOriginal(
          ruleResponse.originalContent,
          masking.replacements,
          verifiedRaiseBody.start,
          verifiedRaiseBody.end,
        );
        aiRaisedQuote = mappedRaise.originalQuote;
      } else if (verifiedRaiseUrl) {
        aiRaisedQuote = websiteUrlMasking
          ? mapMaskedSpanToOriginal(
              ruleResponse.websiteUrl ?? websiteUrlText,
              websiteUrlMasking.replacements,
              verifiedRaiseUrl.start,
              verifiedRaiseUrl.end,
            ).originalQuote
          : verifiedRaiseUrl.exactQuote;
      } else if (fallbackRaiseQuote) {
        aiRaisedQuote = fallbackRaiseQuote.originalQuote;
      }
    }
  } else if (
    baseVerdict === 'No strong warning signs' &&
    aiOutput.aiVerdict === "Can't tell from this content" &&
    ((aiOutput.cannotDetermine && aiOutput.cannotDetermine.length > 0) ||
      (aiOutput.whatToVerify && aiOutput.whatToVerify.length > 0) ||
      Boolean(aiOutput.disagreesWithRules))
  ) {
    // Preserve honest AI uncertainty when deterministic rules had no signals (never weakens a Suspicious/Likely scam verdict)
    finalVerdict = "Can't tell from this content";
  }

  // 3. Disagreement tracking (if AI thinks lower than rules, or explicitly flagged disagreement)
  const aiTriedToDowngrade = aiRank < baseRank;
  const aiDisagreesWithRules =
    Boolean(aiOutput.disagreesWithRules) ||
    aiTriedToDowngrade ||
    (aiRank > baseRank && !aiRaised);

  const rawDisagreementNote = aiDisagreesWithRules
    ? aiOutput.disagreementNote?.trim() ||
      (aiTriedToDowngrade
        ? extra.server.disagreementDowngradeNote
        : extra.server.disagreementRaiseNote)
    : undefined;

  const aiDisagreementNote = rawDisagreementNote
    ? sanitizeNoProbabilityWording(
        rawDisagreementNote,
        extra.server.disagreementDowngradeNote,
      )
    : undefined;

  // 4. Optional localized plain explanations for existing rule findings (NEVER changes points or quotes)
  const ruleExplanationMap = new Map<string, string>();
  for (const re of aiOutput.ruleExplanations ?? []) {
    if (re.ruleId && re.plainExplanation?.trim()) {
      ruleExplanationMap.set(re.ruleId, re.plainExplanation.trim().slice(0, 420));
    }
  }

  const updatedRuleFindings = ruleResponse.explain.ruleFindings.map((rf) => ({
    ...rf,
    explanation:
      rf.ruleId === 'upi_receive_pin_trap'
        ? rf.explanation
        : (ruleExplanationMap.get(rf.ruleId) ?? rf.explanation),
  }));

  // 5. Confidence calibration (strictly Low/Medium/High, never a percentage)
  const copy = getLocalizedFallbackCopy(
    ruleResponse.language,
    finalVerdict,
    ruleResponse.detect.category,
  );
  const isUrlOnlyUnknown =
    finalVerdict === "Can't tell from this content" &&
    ruleResponse.detect.ruleScore === 0 &&
    (ruleResponse.mode === 'link' ||
      (ruleResponse.mode === 'website' &&
        Boolean(ruleResponse.websiteUrl) &&
        ruleResponse.originalContent.trim() === ruleResponse.websiteUrl?.trim()));

  let confidence: ConfidenceLevel;
  let confidenceReason: string;

  if (finalVerdict === "Can't tell from this content") {
    confidence = 'Low';
    confidenceReason = isUrlOnlyUnknown
      ? extra.unknownUrlConfidenceReason
      : copy.confidenceReasons.lowAmbiguous;
  } else if (aiDisagreesWithRules || (aiRaised && updatedRuleFindings.length === 0)) {
    confidence = 'Medium';
    confidenceReason = copy.confidenceReasons.mediumDisagreement;
  } else if (
    updatedRuleFindings.length >= 2 ||
    (updatedRuleFindings.length >= 1 && verifiedAiFindings.length >= 1)
  ) {
    confidence = 'High';
    confidenceReason = copy.confidenceReasons.highHybridAgreement;
  } else if (finalVerdict === 'No strong warning signs') {
    confidence = 'Medium';
    confidenceReason = copy.confidenceReasons.mediumCleanHybrid;
  } else {
    confidence = 'Medium';
    confidenceReason = copy.confidenceReasons.mediumRuleOnly;
  }

  // 6. Category: preserve authoritative mode/tactic-specific rule categories and never assign "Suspicious Email" to non-email modes
  const SPECIFIC_RULE_CATEGORIES = new Set<ScamCategory>([
    'Fraudulent Website / Link',
    'Suspicious Email',
    'Fake Offer / Prize Scam',
    'Social-Engineering Attempt',
  ]);
  const normalizedAiCategory: ScamCategory =
    aiOutput.category === 'Suspicious Email' && ruleResponse.mode !== 'email'
      ? ruleResponse.mode === 'link' || ruleResponse.mode === 'website'
        ? 'Fraudulent Website / Link'
        : 'Phishing Message'
      : aiOutput.category;
  const finalCategory: ScamCategory =
    finalVerdict === "Can't tell from this content"
      ? 'Insufficient Information'
      : updatedRuleFindings.length > 0 &&
          (normalizedAiCategory === 'No Clear Scam Pattern' ||
            SPECIFIC_RULE_CATEGORIES.has(ruleResponse.detect.category))
        ? ruleResponse.detect.category
        : normalizedAiCategory || ruleResponse.detect.category;

  const cannotDetermine =
    finalVerdict === "Can't tell from this content"
      ? isUrlOnlyUnknown
        ? extra.unknownUrlCannotDetermine
        : aiOutput.cannotDetermine && aiOutput.cannotDetermine.length > 0
          ? aiOutput.cannotDetermine.slice(0, 4)
          : copy.cannotDetermine
      : [];

  const whatToVerify =
    finalVerdict === "Can't tell from this content"
      ? isUrlOnlyUnknown
        ? extra.unknownUrlWhatToVerify
        : aiOutput.whatToVerify && aiOutput.whatToVerify.length > 0
          ? aiOutput.whatToVerify.slice(0, 4)
          : copy.whatToVerify
      : [];

  const cleanedAiSteps = (aiOutput.actionSteps ?? [])
    .map((s) => stripLeadingStepNumber(s))
    .filter((s) => s.length > 0 && !containsProbabilityWording(s));

  // If AI tried to downgrade below deterministic rules (e.g. prompt injection), OR if unknown clean URL structure-only,
  // OR if the receive-money UPI PIN trap fired, keep the deterministic protective guidance intact.
  const hasPinTrapRule = updatedRuleFindings.some(
    (rf) => rf.ruleId === 'upi_receive_pin_trap',
  );

  const safeSaferDecision =
    aiTriedToDowngrade || isUrlOnlyUnknown || hasPinTrapRule
      ? ruleResponse.detect.saferDecision
      : sanitizeNoProbabilityWording(
          aiOutput.saferDecision?.trim().slice(0, 260),
          ruleResponse.detect.saferDecision,
        );

  const safeSteps =
    !aiTriedToDowngrade &&
    !isUrlOnlyUnknown &&
    !hasPinTrapRule &&
    cleanedAiSteps.length >= 2
      ? cleanedAiSteps.slice(0, 5)
      : ruleResponse.prevent.steps;

  const safeSpotTip = aiTriedToDowngrade
    ? copy.spotNextTimeTip
    : sanitizeNoProbabilityWording(
        aiOutput.spotNextTimeTip?.trim().slice(0, 280),
        copy.spotNextTimeTip,
      );

  const safeIntentSummary = aiTriedToDowngrade
    ? undefined
    : sanitizeNoProbabilityWording(
        aiOutput.intentSummary?.trim().slice(0, 420),
        '',
      ) || undefined;

  return {
    ...ruleResponse,
    detect: {
      ...ruleResponse.detect,
      // Score fields remain 100% immutable from deterministic rules
      ruleScore: ruleResponse.detect.ruleScore,
      rawRuleScore: ruleResponse.detect.rawRuleScore,
      scoreCapped: ruleResponse.detect.scoreCapped,
      verdict: finalVerdict,
      aiRaised,
      aiRaisedReason,
      aiRaisedQuote,
      aiRaisedEvidenceCount,
      category: finalCategory,
      detectedTactics: collectUniqueTactics(updatedRuleFindings, verifiedAiFindings),
      // Scam-type labels remain strictly deterministic — AI can never add or remove a label
      scamTypeLabels: ruleResponse.detect.scamTypeLabels,
      confidence,
      confidenceReason,
      saferDecision: safeSaferDecision,
    },
    explain: {
      intentSummary: safeIntentSummary,
      ruleFindings: updatedRuleFindings,
      aiFindings: verifiedAiFindings,
      aiDisagreesWithRules,
      aiDisagreementNote,
      cannotDetermine,
      whatToVerify,
      droppedAiQuoteCount,
      // Playbook matches remain strictly deterministic — AI can never change a match
      playbookMatches: ruleResponse.explain.playbookMatches,
    },
    prevent: {
      intro: copy.preventIntro,
      steps: safeSteps,
      indiaActionPlan: copy.indiaActionPlan,
      spotNextTimeTip: safeSpotTip,
    },
    aiStatus: 'active',
    aiUnavailableReason: undefined,
  };
}
