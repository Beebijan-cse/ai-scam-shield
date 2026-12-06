import type {
  InputMode,
  ManipulationTactic,
  ScamCategory,
  Verdict,
} from '../types.ts';

export interface PrivacyDisclosure {
  heading: string;
  appStoresLabel: string;
  appStoresBody: string;
  sentToAiLabel: string;
  sentToAiBody: string;
  providerTermsLabel: string;
  providerTermsBody: string;
}

export interface UiStrings {
  appName: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  shieldPanelTitle: string;
  shieldModesLabel: string;
  shieldThreatsLabel: string;
  shieldSafeNote: string;
  navCheck: string;
  navSamples: string;
  navHowItWorks: string;
  newCheckBtn: string;
  languageLabel: string;
  modeLabels: Record<InputMode, string>;
  modeFullLabels: Record<InputMode, string>;
  modeNotes: Record<InputMode, string>;
  contentLabel: Record<InputMode, string>;
  contentPlaceholder: Record<InputMode, string>;
  websiteUrlLabel: string;
  websiteUrlPlaceholder: string;
  websiteUrlHelp: string;
  emailSenderLabel: string;
  emailSenderPlaceholder: string;
  emailSubjectLabel: string;
  emailSubjectPlaceholder: string;
  analyzeButton: string;
  analyzingButton: string;
  clearButton: string;
  privacyNotice: string;
  privacyDisclosure: PrivacyDisclosure;
  samplesHeading: string;
  samplesSubtext: string;
  sampleFictionalBadge: string;
  samplesCountLabel: string;
  sampleLabels: Record<string, { label: string; note: string }>;
  stageDetect: string;
  stageExplain: string;
  stagePrevent: string;
  stageDetectDesc: string;
  stageExplainDesc: string;
  stagePreventDesc: string;
  verdictLabels: Record<Verdict, string>;
  verdictLevelTags: Record<Verdict, string>;
  categoryLabel: string;
  categoryLabels: Record<ScamCategory, string>;
  detectedTacticsLabel: string;
  tacticLabels: Record<ManipulationTactic, string>;
  confidenceLabel: string;
  confidenceLevels: Record<'Low' | 'Medium' | 'High', string>;
  ruleScoreLabel: string;
  ruleScoreSubnote: string;
  howCalculatedToggle: string;
  ruleArithmeticHeading: string;
  ruleArithmeticSubtext: string;
  tableFactor: string;
  tableEvidence: string;
  tablePoints: string;
  tableTotal: string;
  rawSumCappedPrefix: string;
  zeroMatchedRules: string;
  thresholdsHeading: string;
  thresholdRanges: Record<Verdict, string>;
  thresholdDescriptions: Record<Verdict, string>;
  aiStatusActive: string;
  aiStatusLoading: string;
  aiStatusUnavailable: string;
  aiUnavailablePrefix: string;
  aiRaisedLabel: string;
  aiRaisedRuleWas: string;
  aiRaisedBecause: string;
  verifiedQuoteLabel: string;
  saferDecisionHeading: string;
  xrayHeading: string;
  xraySubtext: string;
  aiIntentHeading: string;
  legendRuleSolid: string;
  legendAiDashed: string;
  legendBoth: string;
  tacticPrefix: string;
  verifiedQuoteBadge: string;
  selectedEvidenceHeading: string;
  clickToInspectHint: string;
  websiteUrlShortLabel: string;
  emailFromLabel: string;
  emailSubjectShortLabel: string;
  ruleEvidenceHeading: string;
  aiEvidenceHeading: string;
  sourceRuleTag: string;
  sourceAiTag: string;
  noRuleEvidence: string;
  noAiEvidence: string;
  aiDisagreementHeading: string;
  cannotDetermineHeading: string;
  whatToVerifyHeading: string;
  preventStepsHeading: string;
  indiaHelpHeading: string;
  helplineLabel: string;
  portalLabel: string;
  spotNextTimeHeading: string;
  copyWarningBtn: string;
  copiedWarningBtn: string;
  howItWorksHeading: string;
  howItWorksSteps: Array<{ number: string; title: string; body: string }>;
  maskedNoticePrefix: string;
  maskedItemsSuffixSingular: string;
  maskedItemsSuffixPlural: string;
  emptyStateHint: string;
  validationEmpty: string;
  validationTooLong: string;
  footerLeft: string;
  footerRight: string;
}

export interface FallbackCopyBundle {
  saferDecision: string;
  preventIntro: string;
  actionSteps: string[];
  spotNextTimeTip: string;
  cannotDetermine: string[];
  whatToVerify: string[];
  limitationsNote: string;
  indiaActionPlan: {
    helpline: string;
    portal: string;
    bankAdvice: string;
    verifyNote: string;
  };
  confidenceReasons: {
    lowAmbiguous: string;
    mediumRuleOnlyStrong: string;
    highMultipleRules: string;
    mediumRuleOnly: string;
    lowNoSignals: string;
    mediumDisagreement: string;
    highHybridAgreement: string;
    mediumCleanHybrid: string;
  };
}

export interface FallbackLocaleData {
  decisions: Record<Verdict, string>;
  steps: Record<Verdict, string[]>;
  tipLink: string;
  tipAmbiguous: string;
  tipDefault: string;
  preventIntro: string;
  cannotDetermine: string[];
  whatToVerify: string[];
  limitationsNote: string;
  indiaActionPlan: {
    helpline: string;
    portal: string;
    bankAdvice: string;
    verifyNote: string;
  };
  confidenceReasons: FallbackCopyBundle['confidenceReasons'];
  familyWarning: {
    header: string;
    assessmentPrefix: string;
    decisionPrefix: string;
    tipPrefix: string;
    supportLine: string;
    noteLine: string;
  };
}

export interface LocalePack {
  ui: UiStrings;
  fallback: FallbackLocaleData;
}
