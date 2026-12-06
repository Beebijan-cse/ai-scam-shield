import {
  AlertTriangle,
  Info,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  getLabelsCoverageCopy,
  type UiStrings,
} from '../../shared/i18n.ts';
import { COVERAGE_MAP_SPEC, type CoverageSpecItem } from '../../shared/scamLabels.ts';
import type {
  AnalysisResponse,
  CoverageStatus,
  LanguageCode,
  ScamTypeLabelId,
} from '../../shared/types.ts';

interface CoverageMapSectionProps {
  copy: UiStrings;
  language: LanguageCode;
  result: AnalysisResponse | null;
}

function StatusChip({
  status,
  label,
}: {
  status: CoverageStatus;
  label: string;
}) {
  if (status === 'checked_by_rules') {
    return (
      <span
        data-coverage-status="checked_by_rules"
        className="inline-flex items-center gap-1.5 rounded-md border border-[#1D4ED8]/35 bg-[#E0ECFF] px-2.5 py-1 text-xs font-bold text-[#0F3275]"
      >
        <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <span
      data-coverage-status="ai_assisted"
      className="inline-flex items-center gap-1.5 rounded-md border border-[#4338CA]/35 bg-[#EDE9FE] px-2.5 py-1 text-xs font-bold text-[#3730A3]"
    >
      <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function CoverageMapSection({
  copy,
  language,
  result,
}: CoverageMapSectionProps) {
  const lc = getLabelsCoverageCopy(language);
  const verdictAllowsLabels =
    result?.detect.verdict === 'Likely scam' ||
    result?.detect.verdict === 'Suspicious';

  const matchedLabelIds = new Set<ScamTypeLabelId>(
    verdictAllowsLabels
      ? (result?.detect.scamTypeLabels ?? []).map((item) => item.id)
      : [],
  );

  const primaryItems = COVERAGE_MAP_SPEC.filter((c) => c.group === 'primary');
  const labelItems = COVERAGE_MAP_SPEC.filter((c) => c.group === 'label');
  const aiItems = COVERAGE_MAP_SPEC.filter((c) => c.group === 'ai_assisted');

  const renderCard = (item: CoverageSpecItem) => {
    let title = '';
    let description = '';
    let isMatched = false;

    if (item.primaryCategory) {
      title = copy.categoryLabels[item.primaryCategory];
      description = lc.copy.primaryCategoryDescriptions[item.primaryCategory];
    } else if (item.labelId) {
      title = lc.copy.scamTypeLabels[item.labelId].name;
      description = lc.copy.scamTypeLabels[item.labelId].description;
      isMatched = matchedLabelIds.has(item.labelId);
    } else if (item.aiAssistedId) {
      title = lc.copy.aiAssistedItems[item.aiAssistedId].name;
      description = lc.copy.aiAssistedItems[item.aiAssistedId].description;
    }

    const cardBorderClass = isMatched
      ? 'border-2 border-[#C2410C] bg-gradient-to-br from-[#FFF4EE] via-white to-[#FFEDD5] shadow-sm'
      : item.status === 'ai_assisted'
        ? 'border border-[#C4B5FD] bg-gradient-to-br from-[#F7F5FF] via-white to-[#F3F0FF]'
        : 'border border-[#B8CBE6] bg-white';

    return (
      <li
        key={item.id}
        data-testid={`coverage-card-${item.id}`}
        data-matched={isMatched ? 'true' : 'false'}
        className={`flex min-w-0 flex-col justify-between rounded-xl p-4 ${cardBorderClass}`}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <StatusChip
              status={item.status}
              label={lc.copy.coverageStatusLabels[item.status]}
            />
            {isMatched && (
              <span
                data-testid={`coverage-matched-badge-${item.id}`}
                className="inline-flex items-center gap-1 rounded-md border border-[#C2410C]/40 bg-[#FFEDD5] px-2 py-0.5 text-xs font-bold text-[#9A3412]"
              >
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{lc.copy.coverageMatchedBadge}</span>
              </span>
            )}
          </div>
          <h4
            dir={!item.primaryCategory && lc.shownInEnglish ? 'ltr' : undefined}
            className="mt-2.5 break-words text-base font-bold text-[#0F172A] rtl:text-right"
          >
            {title}
          </h4>
          <p
            dir={lc.shownInEnglish ? 'ltr' : undefined}
            className="mt-1.5 break-words text-sm leading-relaxed text-[#334155] rtl:text-right"
          >
            {description}
          </p>
        </div>
      </li>
    );
  };

  return (
    <section
      id="coverage-map"
      data-testid="coverage-map-section"
      aria-labelledby="coverage-map-heading"
      className="scroll-mt-24 rounded-2xl border border-[#B8CBE6] bg-gradient-to-br from-[#EEF4FC] via-[#F5F8FD] to-[#E9F0FA] p-4 shadow-md sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2
          id="coverage-map-heading"
          className="text-xl font-bold text-[#0F172A] sm:text-2xl"
        >
          {lc.copy.coverageHeading}
        </h2>
        {lc.shownInEnglish && (
          <span
            data-testid="coverage-english-notice"
            className="inline-flex items-center rounded-md border border-[#94A3B8] bg-[#F1F5F9] px-2.5 py-1 text-xs font-semibold text-[#334155]"
          >
            {lc.shownInEnglishLabel}
          </span>
        )}
      </div>

      <p
        dir={lc.shownInEnglish ? 'ltr' : undefined}
        className="mt-2 text-base leading-relaxed text-[#1E293B] rtl:text-right"
      >
        {lc.copy.coverageSubtext}
      </p>

      {/* Honest limitation banner */}
      <div
        data-testid="coverage-honest-line"
        className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#93C5FD] bg-[#E8F1FE] p-3.5 text-sm font-semibold text-[#0F172A]"
      >
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-[#0F3275]"
          aria-hidden="true"
        />
        <p
          dir={lc.shownInEnglish ? 'ltr' : undefined}
          className="min-w-0 break-words leading-relaxed rtl:text-right"
        >
          {lc.copy.coverageHonestLine}
        </p>
      </div>

      {/* Group 1: Official 5 Primary Categories */}
      <div className="mt-6" aria-labelledby="coverage-group-primary">
        <h3
          id="coverage-group-primary"
          className="text-sm font-bold uppercase tracking-wide text-[#0F3275]"
        >
          {lc.copy.coverageGroupPrimary}
        </h3>
        <ul
          aria-labelledby="coverage-group-primary"
          className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {primaryItems.map(renderCard)}
        </ul>
      </div>

      {/* Group 2: Specific Tested Scam-Type Labels */}
      <div className="mt-6" aria-labelledby="coverage-group-labels">
        <h3
          id="coverage-group-labels"
          className="text-sm font-bold uppercase tracking-wide text-[#0F3275]"
        >
          {lc.copy.coverageGroupLabels}
        </h3>
        <ul
          aria-labelledby="coverage-group-labels"
          className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {labelItems.map(renderCard)}
        </ul>
      </div>

      {/* Group 3: AI-Assisted (no dedicated rule) */}
      <div className="mt-6" aria-labelledby="coverage-group-ai">
        <h3
          id="coverage-group-ai"
          className="text-sm font-bold uppercase tracking-wide text-[#3730A3]"
        >
          {lc.copy.coverageGroupAiAssisted}
        </h3>
        <ul
          aria-labelledby="coverage-group-ai"
          className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {aiItems.map(renderCard)}
        </ul>
      </div>
    </section>
  );
}
