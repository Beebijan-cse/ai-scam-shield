import { Play } from 'lucide-react';
import { UI_SAMPLE_CASES } from '../../shared/samples.ts';
import {
  SUPPORTED_LANGUAGES,
  type LanguageCode,
  type SampleCase,
} from '../../shared/types.ts';
import {
  getExtraCopy,
  getLabelsCoverageCopy,
  getStage1Copy,
  type UiStrings,
} from '../../shared/i18n.ts';

interface SampleLibraryProps {
  copy: UiStrings;
  language: LanguageCode;
  activeSampleId: string | null;
  onSelectSample: (sample: SampleCase) => void;
}

export function SampleLibrary({
  copy,
  language,
  activeSampleId,
  onSelectSample,
}: SampleLibraryProps) {
  const extra = getExtraCopy(language);
  const stage1 = getStage1Copy(language);
  const labelsCov = getLabelsCoverageCopy(language);
  const countLabel = extra.samplesCountTemplate.replace(
    '{count}',
    String(UI_SAMPLE_CASES.length),
  );

  return (
    <section
      id="sample-examples"
      aria-labelledby="samples-heading"
      className="scroll-mt-24 rounded-2xl border border-[#B8CBE6] bg-gradient-to-br from-[#E4EEF9] via-[#EEF3FA] to-[#E2ECF8] p-5 shadow-md sm:p-7"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h2
          id="samples-heading"
          className="text-xl font-bold text-[#0F172A]"
        >
          {copy.samplesHeading}
        </h2>
        <span className="text-sm font-semibold text-[#1E3A8A]">
          {copy.sampleFictionalBadge} · {countLabel}
        </span>
      </div>
      <p className="mt-1.5 text-base text-[#1E293B]">{copy.samplesSubtext}</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {UI_SAMPLE_CASES.map((sample) => {
          const isSelected = activeSampleId === sample.id;
          const isStage1Sample = sample.id in stage1.copy.stage1SampleLabels;
          const isLabelSample = sample.id in labelsCov.copy.labelSampleCopy;
          const isNewEnglishFallbackSample = isStage1Sample || isLabelSample;
          const localized =
            copy.sampleLabels[sample.id] ??
            (sample.id in extra.newSampleLabels
              ? extra.newSampleLabels[
                  sample.id as keyof typeof extra.newSampleLabels
                ]
              : isStage1Sample
                ? stage1.copy.stage1SampleLabels[
                    sample.id as keyof typeof stage1.copy.stage1SampleLabels
                  ]
                : isLabelSample
                  ? labelsCov.copy.labelSampleCopy[
                      sample.id as keyof typeof labelsCov.copy.labelSampleCopy
                    ]
                  : undefined);
          const isLegit = sample.id === 'sample-legitimate';
          const isAmbig = sample.id === 'sample-ambiguous';
          const isMultilingualSample = Boolean(sample.switchLanguage);
          const switchTargetMeta = sample.switchLanguage
            ? SUPPORTED_LANGUAGES.find((l) => l.code === sample.switchLanguage)
            : undefined;
          const sampleLangLabel = `${extra.sampleLanguagePrefix}: ${extra.sampleLanguageNames[sample.contentLanguage]}`;
          const switchHint = switchTargetMeta
            ? ` · ${extra.sampleSwitchesUiPrefix} ${switchTargetMeta.nativeName}`
            : '';

          const idleCardClass = isLegit
            ? 'border-[#B6CEE8] bg-gradient-to-br from-[#F3F8FF] via-white to-[#EAF2FE] hover:border-[#1D4ED8]'
            : isAmbig
              ? 'border-[#C4CCE4] bg-gradient-to-br from-[#F4F5FA] via-white to-[#ECEFF9] hover:border-[#4338CA]'
              : isMultilingualSample
                ? 'border-[#C4B5FD] bg-gradient-to-br from-[#F5F3FF] via-white to-[#FFF4ED] hover:border-[#6D28D9]'
                : 'border-[#E6C5BC] bg-gradient-to-br from-[#FFF9F7] via-white to-[#FFF2EE] hover:border-[#C2410C]';
          const idleAccentText = isLegit
            ? 'text-[#0F3275]'
            : isAmbig
              ? 'text-[#3730A3]'
              : isMultilingualSample
                ? 'text-[#5B21B6]'
                : 'text-[#9A3412]';
          return (
            <button
              key={sample.id}
              type="button"
              data-testid={sample.id}
              onClick={() => onSelectSample(sample)}
              aria-pressed={isSelected}
              className={`group flex min-h-[44px] flex-col justify-between rounded-xl border p-4 text-start transition-all ${
                isSelected
                  ? 'border-[#0F3275] bg-gradient-to-br from-[#0A1A44] via-[#153478] to-[#1D4ED8] text-white shadow-md ring-2 ring-[#7DD3FC]'
                  : `${idleCardClass} text-[#0F172A] shadow-2xs`
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`text-base font-bold ${
                      isSelected ? 'text-white' : 'text-[#0F172A]'
                    }`}
                  >
                    {localized?.label ?? sample.label}
                  </span>
                  <Play
                    className={`mt-1 h-4 w-4 shrink-0 transition-colors rtl:scale-x-[-1] ${
                      isSelected ? 'text-[#7DD3FC]' : idleAccentText
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <p
                  className={`mt-1.5 text-sm leading-snug ${
                    isSelected ? 'text-[#E6F0FF]' : 'text-[#334155]'
                  }`}
                >
                  {localized?.note ?? sample.expectedNote}
                </p>
              </div>
              <div className="mt-3 space-y-1">
                <p
                  className={`text-xs font-semibold ${
                    isSelected ? 'text-[#BAE6FD]' : idleAccentText
                  }`}
                >
                  {copy.modeLabels[sample.mode]} · {copy.sampleFictionalBadge}
                </p>
                <p
                  className={`text-xs ${
                    isSelected ? 'text-[#DCEBFF]' : 'text-[#475569]'
                  }`}
                >
                  {sampleLangLabel}
                  {switchHint}
                  {isNewEnglishFallbackSample && stage1.shownInEnglish
                    ? ` · ${stage1.shownInEnglishLabel}`
                    : ''}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
