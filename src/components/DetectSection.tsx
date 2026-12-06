import { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Info,
  ScanSearch,
  ShieldAlert,
  Tag,
} from 'lucide-react';
import type { AnalysisResponse, Verdict } from '../../shared/types.ts';
import {
  getExtraCopy,
  getLabelsCoverageCopy,
  type UiStrings,
} from '../../shared/i18n.ts';

interface DetectSectionProps {
  result: AnalysisResponse;
  copy: UiStrings;
}

/**
 * Verdict styling strictly enforces accessibility and honesty rules:
 * - Risk is NEVER conveyed by color alone (always icon + text + distinct border pattern).
 * - NEVER uses green, emerald, or teal for "No strong warning signs" so safety is never implied.
 * - Warm Coral -> Burnt Orange / Warm Amber gradients for Likely scam & Suspicious;
 *   Calm Royal-Blue -> Soft Violet gradients for No strong warning signs & Can't tell.
 */
function getVerdictVisual(verdict: Verdict) {
  switch (verdict) {
    case 'Likely scam':
      return {
        sectionSurfaceClass:
          'border-[#F4B4A4] bg-gradient-to-br from-[#FFF2EE] via-[#FFEAE2] to-[#FFF5E8]',
        headerDividerClass: 'border-[#F2C3B7]',
        stageBadgeClass: 'from-[#991B1B] to-[#C2410C]',
        containerClass:
          'border-[#991B1B] bg-gradient-to-r from-[#991B1B] via-[#C2410C] to-[#B45309] text-white shadow-md',
        iconBgClass: 'bg-white/15 border-white/35',
        subtextClass: 'text-[#FEF3C7]',
        icon: (
          <ShieldAlert
            className="h-6 w-6 shrink-0 text-[#FEF08A]"
            aria-hidden="true"
          />
        ),
      };
    case 'Suspicious':
      return {
        sectionSurfaceClass:
          'border-[#F3CA7A] bg-gradient-to-br from-[#FFFBEF] via-[#FEF3C7]/70 to-[#FFEDD5]/85',
        headerDividerClass: 'border-[#EED296]',
        stageBadgeClass: 'from-[#92400E] to-[#C2410C]',
        containerClass:
          'border-[#92400E] bg-gradient-to-r from-[#92400E] via-[#B45309] to-[#C2410C] text-white shadow-md',
        iconBgClass: 'bg-white/15 border-white/35',
        subtextClass: 'text-[#FEF3C7]',
        icon: (
          <AlertTriangle
            className="h-6 w-6 shrink-0 text-[#FEF08A]"
            aria-hidden="true"
          />
        ),
      };
    case "Can't tell from this content":
      return {
        sectionSurfaceClass:
          'border-[#B6C2E2] bg-gradient-to-br from-[#EEF2FA] via-[#E8EEFA] to-[#ECEAF9]',
        headerDividerClass: 'border-[#C5CFE8]',
        stageBadgeClass: 'from-[#334155] to-[#4338CA]',
        containerClass:
          'border-dashed border-[#4338CA] bg-gradient-to-r from-[#E2E8F5] via-[#E8EEFA] to-[#EDE9FE] text-[#1E1B4B] shadow-sm',
        iconBgClass: 'bg-white/80 border-[#818CF8]/60',
        subtextClass: 'text-[#3730A3]',
        icon: (
          <HelpCircle
            className="h-6 w-6 shrink-0 text-[#4338CA]"
            aria-hidden="true"
          />
        ),
      };
    case 'No strong warning signs':
      return {
        sectionSurfaceClass:
          'border-[#A9C6EF] bg-gradient-to-br from-[#E9F3FF] via-[#F0F6FF] to-[#E6EEFE]',
        headerDividerClass: 'border-[#C0D5F3]',
        stageBadgeClass: 'from-[#0F3275] to-[#1D4ED8]',
        containerClass:
          'border-[#1D4ED8] bg-gradient-to-r from-[#0F3275] via-[#1D4ED8] to-[#2563EB] text-white shadow-md',
        iconBgClass: 'bg-white/15 border-white/30',
        subtextClass: 'text-[#DBEAFE]',
        icon: (
          <Info
            className="h-6 w-6 shrink-0 text-[#DBEAFE]"
            aria-hidden="true"
          />
        ),
      };
  }
}

function getScoreBarFillClass(score: number): string {
  if (score >= 50) {
    return 'bg-gradient-to-r from-[#F59E0B] via-[#EA580C] to-[#B91C1C]';
  }
  if (score >= 20) {
    return 'bg-gradient-to-r from-[#F59E0B] to-[#C2410C]';
  }
  return 'bg-gradient-to-r from-[#2563EB] to-[#6366F1]';
}

export function DetectSection({ result, copy }: DetectSectionProps) {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const extra = getExtraCopy(result.language);
  const labelsCopy = getLabelsCoverageCopy(result.language);
  const visual = getVerdictVisual(result.detect.verdict);
  const sumOfDisplayedPoints = result.explain.ruleFindings.reduce(
    (acc, item) => acc + item.points,
    0,
  );
  const detectedTactics = result.detect.detectedTactics ?? [];
  const scamTypeLabels = result.detect.scamTypeLabels ?? [];
  const showScamTypeLabels =
    result.detect.verdict === 'Likely scam' ||
    result.detect.verdict === 'Suspicious';
  const clampedScore = Math.max(0, Math.min(100, result.detect.ruleScore));

  return (
    <section
      aria-labelledby="stage-detect-heading"
      data-testid="stage-detect"
      className={`scroll-mt-24 rounded-2xl border p-5 shadow-md sm:p-8 ${visual.sectionSurfaceClass}`}
    >
      <div className={`flex flex-wrap items-center justify-between gap-3 border-b pb-4 ${visual.headerDividerClass}`}>
        <div className="flex items-center gap-3">
          <span className={`inline-flex h-7 items-center rounded-lg bg-gradient-to-r px-2.5 font-mono text-xs font-bold tracking-wider text-white shadow-xs ${visual.stageBadgeClass}`}>
            01
          </span>
          <h2
            id="stage-detect-heading"
            className="text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl"
          >
            {copy.stageDetect}
          </h2>
        </div>

        {/* Honest AI status label */}
        <div
          data-testid="ai-status-label"
          className="text-sm font-semibold text-[#1E293B]"
        >
          {result.aiStatus === 'active' && (
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#A5B4FC] bg-gradient-to-r from-[#E0E7FF] to-[#EDE9FE] px-3 py-1 text-[#1E1B4B]">
              <ScanSearch
                className="h-4 w-4 text-[#4338CA]"
                aria-hidden="true"
              />
              {copy.aiStatusActive}
            </span>
          )}
          {result.aiStatus === 'loading' && (
            <span className="text-[#1D4ED8]">{copy.aiStatusLoading}</span>
          )}
          {result.aiStatus === 'unavailable' && (
            <span className="inline-flex items-center rounded-lg border border-[#D97706] bg-gradient-to-r from-[#FEF3C7] to-[#FED7AA] px-3 py-1 text-[#451A03]">
              {copy.aiStatusUnavailable}
            </span>
          )}
        </div>
      </div>

      {/* Verdict banner (announced reliably via persistent live announcer in App) */}
      <div
        data-testid="verdict-banner"
        className={`mt-5 rounded-xl border-2 p-5 sm:p-6 ${visual.containerClass}`}
      >
        <div className="flex items-start gap-4">
          <div
            className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${visual.iconBgClass}`}
          >
            {visual.icon}
          </div>
          <div className="min-w-0 flex-1">
            <p className={`text-xs font-bold tracking-wide ${visual.subtextClass}`}>
              {copy.verdictLevelTags[result.detect.verdict]}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              {copy.verdictLabels[result.detect.verdict]}
            </p>
            <p className="mt-2 text-base font-medium">
              {copy.categoryLabel}:{' '}
              <strong className="font-bold">
                {copy.categoryLabels[result.detect.category]}
              </strong>
            </p>

            {/* Named manipulation tactics when detected (R4–R8) */}
            {detectedTactics.length > 0 && (
              <p
                data-testid="detected-tactics-list"
                className="mt-1.5 text-sm font-medium"
              >
                {copy.detectedTacticsLabel}:{' '}
                <strong className="font-semibold">
                  {detectedTactics.map((t) => copy.tacticLabels[t]).join(' · ')}
                </strong>
              </p>
            )}

            {result.detect.aiRaised && (
              <div
                data-testid="ai-raised-callout"
                className="mt-3.5 rounded-lg border border-[#C7D2FE] bg-white/95 p-3.5 text-sm text-[#0F172A] shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold text-[#4338CA]">{copy.aiRaisedLabel}</p>
                  {typeof result.detect.aiRaisedEvidenceCount === 'number' && (
                    <span className="font-mono text-xs font-semibold text-[#4338CA] tabular-nums">
                      {result.detect.aiRaisedEvidenceCount} {copy.verifiedQuoteBadge}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[#1E293B]">
                  {copy.aiRaisedRuleWas}{' '}
                  <strong>
                    {copy.verdictLabels[result.detect.baseRuleVerdict]}
                  </strong>{' '}
                  <span className="bidi-isolate-ltr font-mono text-xs text-[#475569]">
                    ({result.detect.ruleScore}/100)
                  </span>
                  . {copy.aiRaisedBecause} {result.detect.aiRaisedReason}
                </p>
                {result.detect.aiRaisedQuote && (
                  <p className="mt-1.5 font-mono text-xs text-[#334155]">
                    {copy.verifiedQuoteLabel}{' '}
                    <span className="bidi-isolate-ltr">
                      &ldquo;{result.detect.aiRaisedQuote}&rdquo;
                    </span>
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Specific deterministic Scam-Type Labels (strictly only for Likely scam / Suspicious; never alters primary category or score) */}
      {showScamTypeLabels && (
        <div
          data-testid="scam-type-labels-panel"
          className="mt-5 rounded-xl border border-[#C5D5EE] bg-white/95 p-4 shadow-2xs sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Tag
                className="h-4 w-4 shrink-0 text-[#0F3275]"
                aria-hidden="true"
              />
              <h3 className="text-sm font-bold text-[#0F172A]">
                {labelsCopy.copy.labelsHeading}
              </h3>
            </div>
            {labelsCopy.shownInEnglish && (
              <span
                data-testid="scam-labels-english-notice"
                className="inline-flex items-center rounded-md border border-[#94A3B8] bg-[#F1F5F9] px-2 py-0.5 text-xs font-semibold text-[#334155]"
              >
                {labelsCopy.shownInEnglishLabel}
              </span>
            )}
          </div>

          {scamTypeLabels.length > 0 ? (
            <ul className="mt-3 space-y-2.5">
              {scamTypeLabels.map((lbl) => (
                <li
                  key={lbl.id}
                  data-testid={`scam-label-${lbl.id}`}
                  className="rounded-lg border border-[#E6C5BC] bg-[#FFF8F6] p-3"
                >
                  <p className="text-sm font-bold text-[#7C2D12]">{lbl.name}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-[#334155]">
                    <span className="font-semibold">
                      {labelsCopy.copy.labelsEvidencePrefix}
                    </span>
                    {lbl.matchedQuotes.map((quote, idx) => (
                      <span
                        key={`${lbl.id}-q-${idx}`}
                        className="rounded border border-[#F2C6BC] bg-white px-2 py-0.5 font-mono text-xs break-all text-[#5C1710]"
                      >
                        <span className="bidi-isolate-ltr">
                          &ldquo;{quote}&rdquo;
                        </span>
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p
              data-testid="scam-labels-empty-note"
              dir={labelsCopy.shownInEnglish ? 'ltr' : undefined}
              className="mt-2 text-sm text-[#334155] rtl:text-right"
            >
              {labelsCopy.copy.labelsNoMatchNote}
            </p>
          )}
          <p
            dir={labelsCopy.shownInEnglish ? 'ltr' : undefined}
            className="mt-2.5 text-xs leading-relaxed text-[#475569] rtl:text-right"
          >
            {labelsCopy.copy.labelsDisclaimer}
          </p>
        </div>
      )}

      {/* Safer Decision Callout (R10) */}
      <div className="mt-5 rounded-xl border border-[#93C5FD] bg-gradient-to-r from-[#E6F1FE] via-[#EDF4FF] to-[#F3F6FD] p-4 shadow-2xs sm:p-5">
        <p className="text-xs font-bold tracking-wide text-[#0F3275]">
          {copy.saferDecisionHeading}
        </p>
        <p
          data-testid="safer-decision-text"
          className="mt-1.5 text-lg font-semibold leading-snug text-[#0F172A]"
        >
          {result.detect.saferDecision}
        </p>
      </div>

      {/* Separate Confidence & Rule-Based Indicator Score (R3) */}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#B5CBEF] bg-gradient-to-br from-[#E6F0FE] via-[#F2F7FF] to-white p-4 shadow-2xs sm:p-5">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-sm font-bold text-[#0F3275]">
              {copy.ruleScoreLabel}
            </p>
            <p
              data-testid="rule-score-value"
              className="font-mono text-2xl font-bold tabular-nums text-[#0F172A] sm:text-3xl"
            >
              <span className="bidi-isolate-ltr">
                {result.detect.ruleScore}{' '}
                <span className="text-sm font-medium text-[#475569]">/ 100</span>
              </span>
            </p>
          </div>

          {/* Transparent visual rule-points bar with 20 & 50 threshold ticks (forced LTR so ticks stay aligned in RTL) */}
          <div className="mt-3" dir="ltr">
            <div
              role="meter"
              aria-label={copy.ruleScoreLabel}
              aria-valuenow={clampedScore}
              aria-valuemin={0}
              aria-valuemax={100}
              className="relative h-3 w-full overflow-hidden rounded-full bg-[#C7D7F5]"
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ${getScoreBarFillClass(clampedScore)}`}
                style={{ width: `${Math.max(clampedScore, clampedScore > 0 ? 4 : 0)}%` }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-[20%] w-0.5 bg-white/95"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-[50%] w-0.5 bg-white/95"
              />
            </div>
            <div
              aria-hidden="true"
              className="bidi-isolate-ltr relative mt-1 flex justify-between font-mono text-[11px] font-semibold text-[#334155] tabular-nums"
            >
              <span>0</span>
              <span className="absolute left-[20%] -translate-x-1/2">20</span>
              <span className="absolute left-[50%] -translate-x-1/2">50</span>
              <span>100</span>
            </div>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-[#1E293B]">
            {copy.ruleScoreSubnote}
          </p>
        </div>

        <div className="rounded-xl border border-[#BFC9E8] bg-gradient-to-br from-[#ECEFFA] via-[#F4F6FD] to-white p-4 shadow-2xs sm:p-5">
          <p className="text-sm font-bold text-[#1E293B]">
            {copy.confidenceLabel}
          </p>
          <p
            data-testid="confidence-level-value"
            className="mt-1.5 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl"
          >
            {copy.confidenceLevels[result.detect.confidence]}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-[#1E293B]">
            {result.detect.confidenceReason}
          </p>
        </div>
      </div>

      {/* AI unavailable plain explanation if applicable (R1) */}
      {result.aiStatus === 'unavailable' && result.aiUnavailableReason && (
        <div className="mt-4 rounded-xl border border-[#D97706] bg-gradient-to-r from-[#FEF3C7] to-[#FED7AA] px-4 py-3 text-sm font-medium text-[#451A03]">
          <strong>{copy.aiUnavailablePrefix}</strong> {result.aiUnavailableReason}
        </div>
      )}

      {/* Privacy masking confirmation */}
      {result.maskedSummary.maskedCount > 0 && (
        <p className="mt-4 text-sm text-[#334155]">
          <strong className="text-[#0F172A]">{copy.maskedNoticePrefix}</strong>{' '}
          <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
            {result.maskedSummary.maskedCount}
          </span>{' '}
          {result.maskedSummary.maskedCount === 1
            ? copy.maskedItemsSuffixSingular
            : copy.maskedItemsSuffixPlural}{' '}
          (
          <span>
            {result.maskedSummary.maskedKinds
              .map((kind) => extra.maskKindLabels[kind] ?? kind.replace(/_/g, ' '))
              .join(', ')}
          </span>
          ).
        </p>
      )}

      {/* Expandable "How this score was calculated" breakdown */}
      <div className="mt-5 border-t border-[#C5D2F0] pt-4">
        <button
          type="button"
          aria-expanded={showBreakdown}
          aria-controls="score-breakdown-panel"
          data-testid="score-breakdown-toggle"
          onClick={() => setShowBreakdown((prev) => !prev)}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#93A8E2] bg-gradient-to-r from-white to-[#EDF2FF] px-4 py-2 text-sm font-semibold text-[#0F172A] shadow-2xs transition-colors hover:border-[#4338CA] hover:from-[#EEF4FF] hover:to-[#E4E7FF]"
        >
          <span>{copy.howCalculatedToggle}</span>
          {showBreakdown ? (
            <ChevronUp className="h-4 w-4 text-[#4338CA]" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 text-[#4338CA]" aria-hidden="true" />
          )}
        </button>

        {showBreakdown && (
          <div
            id="score-breakdown-panel"
            className="mt-4 rounded-xl border border-[#B5C4EC] bg-gradient-to-br from-[#F4F7FF] via-white to-[#F2EEFF] p-4 sm:p-5"
          >
            <h3 className="text-base font-bold text-[#0F172A]">
              {copy.ruleArithmeticHeading}
            </h3>
            <p className="mt-1 text-sm text-[#334155]">
              {copy.ruleArithmeticSubtext}
            </p>

            {result.explain.ruleFindings.length === 0 ? (
              <p className="mt-3 font-mono text-sm text-[#334155]">
                {copy.zeroMatchedRules}
              </p>
            ) : (
              <div className="mt-3 overflow-x-auto rounded-lg border border-[#C7D4F2] bg-white">
                <table className="w-full border-collapse text-start text-sm">
                  <thead>
                    <tr className="border-b border-[#C7D4F2] bg-gradient-to-r from-[#EBF2FF] to-[#EFEAFF] text-[#1E293B]">
                      <th className="px-3.5 py-2.5 text-start font-semibold">
                        {copy.tableFactor}
                      </th>
                      <th className="px-3.5 py-2.5 text-start font-semibold">
                        {copy.tableEvidence}
                      </th>
                      <th className="px-3.5 py-2.5 text-end font-semibold whitespace-nowrap">
                        {copy.tablePoints}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.explain.ruleFindings.map((item) => (
                      <tr
                        key={item.id}
                        className="border-b border-[#E5ECFA] align-top"
                      >
                        <td className="px-3.5 py-2.5 font-medium text-[#0F172A]">
                          {item.factorName}
                        </td>
                        <td className="px-3.5 py-2.5 font-mono text-xs break-all text-[#334155]">
                          <span className="bidi-isolate-ltr">
                            &ldquo;{item.originalQuote}&rdquo;
                          </span>
                        </td>
                        <td className="px-3.5 py-2.5 text-end font-mono font-bold tabular-nums whitespace-nowrap text-[#B91C1C]">
                          <span className="bidi-isolate-ltr">
                            +{item.points}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-gradient-to-r from-[#EBF2FF] to-[#EFEAFF] font-bold text-[#0F172A]">
                      <td colSpan={2} className="px-3.5 py-3">
                        {copy.tableTotal}
                        {result.detect.scoreCapped
                          ? ` (${copy.rawSumCappedPrefix} ${sumOfDisplayedPoints}, ${extra.cappedAt100Suffix})`
                          : ''}
                      </td>
                      <td className="px-3.5 py-3 text-end font-mono tabular-nums whitespace-nowrap">
                        <span className="bidi-isolate-ltr">
                          {result.detect.ruleScore} / 100
                        </span>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}

            <div className="mt-5 border-t border-[#C7D4F2] pt-4">
              <h4 className="text-sm font-bold text-[#0F172A]">
                {copy.thresholdsHeading}
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm text-[#334155]">
                {result.detect.thresholds.map((band) => (
                  <li key={band.verdict}>
                    <strong className="font-semibold text-[#0F172A]">
                      {copy.verdictLabels[band.verdict]}
                    </strong>{' '}
                    <span className="bidi-isolate-ltr font-mono text-xs text-[#475569]">
                      ({copy.thresholdRanges[band.verdict]})
                    </span>
                    : {copy.thresholdDescriptions[band.verdict]}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Honest limitation disclaimer */}
      <p className="mt-4 text-sm text-[#334155]">{result.limitationsNote}</p>
    </section>
  );
}
