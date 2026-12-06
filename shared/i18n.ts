import type {
  AnalysisResponse,
  LanguageCode,
  ScamCategory,
  Verdict,
} from './types.ts';
import { LOCALES_GROUP_A } from './locales/groupA.ts';
import { LOCALES_GROUP_B } from './locales/groupB.ts';
import { LOCALES_GROUP_C } from './locales/groupC.ts';
import { EXTRA_LOCALE_COPY, type ExtraLocaleCopy } from './locales/extraCopy.ts';
import {
  getStage1Copy,
  type PlaybookTextEntry,
  type Stage1CopyBundle,
} from './locales/stage1Copy.ts';
import {
  getLabelsCoverageCopy,
  type LabelsCoverageCopy,
  type LabelsCoverageCopyBundle,
} from './locales/labelsCoverageCopy.ts';
import type {
  FallbackCopyBundle,
  LocalePack,
  PrivacyDisclosure,
  UiStrings,
} from './locales/types.ts';

export type {
  ExtraLocaleCopy,
  FallbackCopyBundle,
  LabelsCoverageCopy,
  LabelsCoverageCopyBundle,
  LocalePack,
  PlaybookTextEntry,
  PrivacyDisclosure,
  Stage1CopyBundle,
  UiStrings,
};

export { getLabelsCoverageCopy, getStage1Copy };

export function getExtraCopy(lang: LanguageCode): ExtraLocaleCopy {
  return EXTRA_LOCALE_COPY[lang] ?? EXTRA_LOCALE_COPY.en;
}

export const LOCALES: Record<LanguageCode, LocalePack> = {
  ...LOCALES_GROUP_A,
  ...LOCALES_GROUP_B,
  ...LOCALES_GROUP_C,
};

export const UI_COPY: Record<LanguageCode, UiStrings> = {
  en: LOCALES.en.ui,
  hi: LOCALES.hi.ui,
  bn: LOCALES.bn.ui,
  mr: LOCALES.mr.ui,
  te: LOCALES.te.ui,
  ta: LOCALES.ta.ui,
  gu: LOCALES.gu.ui,
  ur: LOCALES.ur.ui,
  kn: LOCALES.kn.ui,
  or: LOCALES.or.ui,
  ml: LOCALES.ml.ui,
  pa: LOCALES.pa.ui,
  as: LOCALES.as.ui,
};

export const EMPOWER_EVERYONE_BY_LANG: Record<LanguageCode, string> = {
  en: 'Empower Everyone',
  hi: 'सबको सशक्त बनाएं',
  bn: 'সকলকে ক্ষমতায়িত করুন',
  mr: 'सर्वांना सक्षम करा',
  te: 'అందరినీ శక్తివంతం చేయండి',
  ta: 'அனைவரையும் வலுப்படுத்துங்கள்',
  gu: 'સૌને સશક્ત બનાવો',
  ur: 'سب کو بااختیار بنائیں',
  kn: 'ಎಲ್ಲರನ್ನೂ ಸಬಲಗೊಳಿಸಿ',
  or: 'ସମସ୍ତଙ୍କୁ ସଶକ୍ତ କରନ୍ତୁ',
  ml: 'എല്ലാവരെയും ശാക്തീകരിക്കുക',
  pa: 'ਸਭ ਨੂੰ ਸਸ਼ਕਤ ਬਣਾਓ',
  as: 'সকলোকে সশক্ত কৰক',
};

export const SKIP_TO_CONTENT_BY_LANG: Record<LanguageCode, string> = {
  en: 'Skip to main checker',
  hi: 'मुख्य जांच क्षेत्र पर जाएं',
  bn: 'মূল যাচাই অংশে যান',
  mr: 'मुख्य तपासणी भागावर जा',
  te: 'ప్రధాన తనిఖీ విభాగానికి వెళ్ళండి',
  ta: 'முக்கிய சரிபார்ப்பு பகுதிக்குச் செல்லவும்',
  gu: 'મુખ્ય તપાસ વિભાગ પર જાઓ',
  ur: 'مرکزی جانچ کے حصے پر جائیں',
  kn: 'ಮುಖ್ಯ ಪರಿಶೀಲನಾ ವಿಭಾಗಕ್ಕೆ ಹೋಗಿ',
  or: 'ମୁଖ୍ୟ ଯାଞ୍ଚ ବିଭାଗକୁ ଯାଆନ୍ତୁ',
  ml: 'പ്രധാന പരിശോധനാ ഭാഗത്തേക്ക് പോകുക',
  pa: 'ਮੁੱਖ ਜਾਂਚ ਭਾਗ ਤੇ ਜਾਓ',
  as: 'মূল পৰীক্ষা অংশলৈ যাওক',
};

export function getLocalizedFallbackCopy(
  lang: LanguageCode,
  verdict: Verdict,
  category: ScamCategory,
): FallbackCopyBundle {
  const fb = LOCALES[lang].fallback;
  const tip =
    category === 'Fraudulent Website / Link'
      ? fb.tipLink
      : verdict === "Can't tell from this content"
        ? fb.tipAmbiguous
        : fb.tipDefault;

  return {
    saferDecision: fb.decisions[verdict],
    preventIntro: fb.preventIntro,
    actionSteps: fb.steps[verdict],
    spotNextTimeTip: tip,
    cannotDetermine: fb.cannotDetermine,
    whatToVerify: fb.whatToVerify,
    limitationsNote: fb.limitationsNote,
    indiaActionPlan: fb.indiaActionPlan,
    confidenceReasons: fb.confidenceReasons,
  };
}

/**
 * Builds a plain-text, copy-only warning message users can paste into a family chat.
 * Contains no clickable links, no probability wording, and only verified India references.
 */
export function buildFamilyWarningText(result: AnalysisResponse): string {
  const pack = LOCALES[result.language];
  const fw = pack.fallback.familyWarning;
  const verdict = pack.ui.verdictLabels[result.detect.verdict];
  const category = pack.ui.categoryLabels[result.detect.category];

  return [
    fw.header,
    `${fw.assessmentPrefix} ${verdict} (${category})`,
    `${fw.decisionPrefix} ${result.detect.saferDecision}`,
    `${fw.tipPrefix} ${result.prevent.spotNextTimeTip}`,
    fw.supportLine,
    fw.noteLine,
  ].join('\n');
}
