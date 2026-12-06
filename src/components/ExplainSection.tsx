import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  AlertCircle,
  BookOpen,
  Cpu,
  Eye,
  HelpCircle,
  Scale,
  ScanSearch,
} from 'lucide-react';
import {
  isRtlLanguage,
  type AiFinding,
  type AnalysisResponse,
  type RuleFinding,
} from '../../shared/types.ts';
import {
  getExtraCopy,
  getStage1Copy,
  type UiStrings,
} from '../../shared/i18n.ts';
import {
  buildHeaderXRaySegments,
  buildXRaySegments,
  type XRaySegment,
} from '../utils/xraySegments.ts';

interface ExplainSectionProps {
  result: AnalysisResponse;
  copy: UiStrings;
}

interface HighlightRefEntry {
  key: string;
  primaryFindingId: string;
}

export function ExplainSection({ result, copy }: ExplainSectionProps) {
  const extra = getExtraCopy(result.language);
  const stage1 = getStage1Copy(result.language);
  const [selectedFindingId, setSelectedFindingId] = useState<string | null>(
    () =>
      result.explain.ruleFindings[0]?.id ??
      result.explain.aiFindings[0]?.id ??
      null,
  );
  const [activeHighlightIndex, setActiveHighlightIndex] = useState(0);
  const highlightButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  // Sync selected finding cleanly whenever a new analysis or AI update arrives
  useEffect(() => {
    const validIds = new Set<string>([
      ...result.explain.ruleFindings.map((f) => f.id),
      ...result.explain.aiFindings.map((f) => f.id),
    ]);
    if (selectedFindingId && validIds.has(selectedFindingId)) {
      return;
    }
    setSelectedFindingId(
      result.explain.ruleFindings[0]?.id ??
        result.explain.aiFindings[0]?.id ??
        null,
    );
    setActiveHighlightIndex(0);
  }, [
    result.originalContent,
    result.websiteUrl,
    result.emailSender,
    result.emailSubject,
    result.explain.ruleFindings,
    result.explain.aiFindings,
    selectedFindingId,
  ]);

  const hasContentText = result.originalContent.trim().length > 0;
  const urlSegments = result.websiteUrl
    ? buildHeaderXRaySegments(
        result.websiteUrl,
        result.explain.ruleFindings,
        result.explain.aiFindings,
        'url',
      )
    : [];
  const senderSegments = result.emailSender
    ? buildHeaderXRaySegments(
        result.emailSender,
        result.explain.ruleFindings,
        result.explain.aiFindings,
        'emailSender',
      )
    : [];
  const subjectSegments = result.emailSubject
    ? buildHeaderXRaySegments(
        result.emailSubject,
        result.explain.ruleFindings,
        result.explain.aiFindings,
        'emailSubject',
      )
    : [];
  const contentSegments = hasContentText
    ? buildXRaySegments(
        result.originalContent,
        result.explain.ruleFindings,
        result.explain.aiFindings,
      )
    : [];

  // Build one ordered list of all interactive highlights across headers + body for roving tabIndex
  const allHighlightEntries: HighlightRefEntry[] = [];
  const registerHighlightEntries = (prefix: string, segs: XRaySegment[]) => {
    segs.forEach((seg, idx) => {
      if (seg.findingIds.length > 0) {
        allHighlightEntries.push({
          key: `${prefix}-${seg.start}-${idx}`,
          primaryFindingId: seg.findingIds[0],
        });
      }
    });
  };
  registerHighlightEntries('url', urlSegments);
  registerHighlightEntries('sender', senderSegments);
  registerHighlightEntries('subject', subjectSegments);
  registerHighlightEntries('body', contentSegments);

  const highlightIndexByKey = new Map<string, number>();
  allHighlightEntries.forEach((entry, index) => {
    highlightIndexByKey.set(entry.key, index);
  });

  const safeActiveIndex =
    allHighlightEntries.length === 0
      ? 0
      : Math.min(activeHighlightIndex, allHighlightEntries.length - 1);

  const selectedRule: RuleFinding | undefined = result.explain.ruleFindings.find(
    (f) => f.id === selectedFindingId,
  );
  const selectedAi: AiFinding | undefined = result.explain.aiFindings.find(
    (f) => f.id === selectedFindingId,
  );

  const handleSelectFinding = (id: string) => {
    setSelectedFindingId((prev) => (prev === id ? null : id));
  };

  const handleHighlightKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const total = allHighlightEntries.length;
    if (total <= 1) return;

    const rtl = isRtlLanguage(result.language);
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = rtl
        ? (currentIndex - 1 + total) % total
        : (currentIndex + 1) % total;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = rtl
        ? (currentIndex + 1) % total
        : (currentIndex - 1 + total) % total;
    } else if (e.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % total;
    } else if (e.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + total) % total;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveHighlightIndex(nextIndex);
      const nextEntry = allHighlightEntries[nextIndex];
      if (nextEntry) {
        setSelectedFindingId(nextEntry.primaryFindingId);
      }
      highlightButtonRefs.current[nextIndex]?.focus();
    }
  };

  const hasAnyFindings =
    result.explain.ruleFindings.length > 0 ||
    result.explain.aiFindings.length > 0;

  const hasHeaderBar = Boolean(
    result.websiteUrl || result.emailSender || result.emailSubject,
  );

  const renderSegments = (
    prefix: string,
    segments: XRaySegment[],
    isUrlSurface = false,
  ) =>
    segments.map((seg, idx) => {
      const segKey = `${prefix}-${seg.start}-${idx}`;
      if (seg.findingIds.length === 0) {
        return <span key={segKey}>{seg.text}</span>;
      }
      const isSelected =
        selectedFindingId !== null && seg.findingIds.includes(selectedFindingId);
      const hasRule = seg.sources.includes('rule');
      const hasAi = seg.sources.includes('ai');
      const isBoth = hasRule && hasAi;
      const primaryId = seg.findingIds[0];
      const highlightIdx = highlightIndexByKey.get(segKey) ?? 0;

      const styleClass = isBoth
        ? isSelected
          ? 'border-b-[3px] border-double border-[#0F172A] bg-[#FDE68A] text-[#0F172A] shadow-[inset_0_0_0_1.5px_#4338CA]'
          : 'border-b-[3px] border-double border-[#0F172A] bg-[#FEF3C7] text-[#0F172A] hover:bg-[#FDE68A]'
        : hasRule
          ? isSelected
            ? 'border-b-2 border-[#C2410C] bg-[#FBD5CE] text-[#5C1710] shadow-[inset_0_0_0_1.5px_#4338CA]'
            : 'border-b-2 border-[#C2410C] bg-[#FEECE8] text-[#5C1710] hover:bg-[#FBD5CE]'
          : isSelected
            ? 'border-b-2 border-dashed border-[#6D28D9] bg-[#DDD6FE] text-[#1E1B4B] shadow-[inset_0_0_0_1.5px_#0F172A]'
            : 'border-b-2 border-dashed border-[#6D28D9] bg-[#EDE9FE] text-[#1E1B4B] hover:bg-[#DDD6FE]';

      const tacticName = seg.primaryTactic
        ? copy.tacticLabels[seg.primaryTactic]
        : copy.sourceRuleTag;

      return (
        <button
          key={segKey}
          ref={(el) => {
            highlightButtonRefs.current[highlightIdx] = el;
          }}
          type="button"
          data-xray-highlight="true"
          tabIndex={highlightIdx === safeActiveIndex ? 0 : -1}
          onClick={() => {
            setActiveHighlightIndex(highlightIdx);
            handleSelectFinding(primaryId);
          }}
          onFocus={() => setActiveHighlightIndex(highlightIdx)}
          onKeyDown={(e) => handleHighlightKeyDown(e, highlightIdx)}
          aria-pressed={isSelected}
          aria-label={`${extra.inspectEvidencePrefix} (${tacticName}): ${seg.text}`}
          className={`inline cursor-pointer rounded-sm px-1 py-0.5 text-start font-medium leading-relaxed box-decoration-clone transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
            isUrlSurface ? 'break-all' : 'break-words'
          } ${styleClass}`}
        >
          {seg.text}
        </button>
      );
    });

  return (
    <section
      aria-labelledby="stage-explain-heading"
      data-testid="stage-explain"
      className="scroll-mt-24 rounded-2xl border border-[#B8CAE5] bg-gradient-to-br from-[#ECF2FA] via-[#F3F6FB] to-[#E8F0FA] p-5 shadow-md sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5D3EA] pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-7 items-center rounded-lg bg-gradient-to-r from-[#1E3A8A] to-[#4338CA] px-2.5 font-mono text-xs font-bold tracking-wider text-white shadow-xs">
            02
          </span>
          <h2
            id="stage-explain-heading"
            className="text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl"
          >
            {copy.stageExplain}
          </h2>
        </div>

        <p className="text-sm font-semibold text-[#334155] tabular-nums">
          {result.explain.ruleFindings.length} {copy.sourceRuleTag} ·{' '}
          {result.explain.aiFindings.length} {copy.sourceAiTag}
        </p>
      </div>

      {/* AI Intent Summary when active */}
      {result.aiStatus === 'active' && result.explain.intentSummary && (
        <div className="mt-5 rounded-xl border border-[#1D4ED8]/50 bg-gradient-to-r from-[#0C1E4C] via-[#1B3A82] to-[#3730A3] p-4 text-white shadow-sm sm:p-5">
          <p className="text-xs font-bold tracking-wide text-[#BAE6FD]">
            {copy.sourceAiTag} · {copy.aiIntentHeading}
          </p>
          <p
            data-testid="ai-intent-summary"
            className="mt-1.5 text-base leading-relaxed text-white"
          >
            {result.explain.intentSummary}
          </p>
        </div>
      )}

      {/* AI vs Rules Disagreement Callout */}
      {result.explain.aiDisagreesWithRules && result.explain.aiDisagreementNote && (
        <div
          role="note"
          className="mt-5 flex items-start gap-3 rounded-xl border border-[#D97706] bg-gradient-to-r from-[#FEF3C7] to-[#FED7AA] p-4 text-[#451A03]"
        >
          <Scale
            className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-bold">{copy.aiDisagreementHeading}</p>
            <p className="mt-1 text-sm">{result.explain.aiDisagreementNote}</p>
          </div>
        </div>
      )}

      {/* Signature Moment: Interactive Scam X-Ray */}
      <div className="mt-6">
        <div className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-[#4338CA]" aria-hidden="true" />
          <h3 className="text-lg font-bold text-[#0F172A]">
            {copy.xrayHeading}
          </h3>
        </div>
        <p className="mt-1 text-sm text-[#334155]">{copy.xraySubtext}</p>

        {/* Legend (underline pattern + text, never color alone) */}
        <div className="mt-3 flex flex-wrap items-center gap-5 text-xs font-semibold text-[#1E293B]">
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-3.5 w-6 rounded border-b-2 border-[#C2410C] bg-[#FEECE8]"
            />
            {copy.legendRuleSolid}
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-3.5 w-6 rounded border-b-2 border-dashed border-[#6D28D9] bg-[#EDE9FE]"
            />
            {copy.legendAiDashed}
          </span>
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-block h-3.5 w-6 rounded border-b-4 border-double border-[#0F172A] bg-[#FEF3C7]"
            />
            {copy.legendBoth}
          </span>
        </div>

        {allHighlightEntries.length > 1 && (
          <p className="mt-2 text-xs text-[#334155]">
            {extra.xrayKeyboardHint}
          </p>
        )}

        {/* Non-clickable Website URL / Email Header bar (plain escaped text, zero <a> tags) */}
        {hasHeaderBar && (
          <div
            data-testid="xray-metadata-header"
            className={`mt-3 border border-[#A5B8E8] bg-gradient-to-r from-[#DBEAFE] to-[#E0E7FF] px-4 py-3 font-mono text-sm text-[#0F172A] ${
              hasContentText ? 'rounded-t-xl border-b-0' : 'rounded-xl'
            }`}
          >
            {result.websiteUrl && (
              <p data-testid="xray-website-url" className="break-all leading-7">
                <span className="font-sans text-xs font-bold text-[#1E3A8A]">
                  {copy.websiteUrlShortLabel}{' '}
                </span>
                <span className="bidi-isolate-ltr">
                  {renderSegments('url', urlSegments, true)}
                </span>
              </p>
            )}
            {result.emailSender && (
              <p data-testid="xray-email-sender" className="break-all leading-7">
                <span className="font-sans text-xs font-bold text-[#1E3A8A]">
                  {copy.emailFromLabel}{' '}
                </span>
                <span className="bidi-isolate-ltr">
                  {renderSegments('sender', senderSegments, true)}
                </span>
              </p>
            )}
            {result.emailSubject && (
              <p
                data-testid="xray-email-subject"
                className="mt-1 break-words leading-7"
              >
                <span className="font-sans text-xs font-bold text-[#1E3A8A]">
                  {copy.emailSubjectShortLabel}{' '}
                </span>
                <span>{renderSegments('subject', subjectSegments, false)}</span>
              </p>
            )}
          </div>
        )}

        {/* Escaped, non-clickable X-Ray text surface (clean paper inside colored panel so highlights pop) */}
        {hasContentText && (
          <div
            data-testid="scam-xray-surface"
            className={`border border-[#A5B8E8] bg-white p-4 font-sans text-base leading-8 text-[#0F172A] shadow-2xs sm:p-5 ${
              hasHeaderBar ? 'rounded-b-xl' : 'mt-3 rounded-xl'
            }`}
          >
            <p className="whitespace-pre-wrap break-words">
              {renderSegments('body', contentSegments, false)}
            </p>
          </div>
        )}

        {/* Immediate Selected Evidence Spotlight */}
        {hasAnyFindings && (
          <div
            data-testid="xray-spotlight"
            aria-live="polite"
            className="mt-3 rounded-xl border border-[#A5B8E8] bg-gradient-to-r from-[#F6F9FF] via-white to-[#F3EEFF] p-4 shadow-2xs"
          >
            {selectedRule ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#334155]">
                  <span>
                    {copy.selectedEvidenceHeading} · {copy.sourceRuleTag} ·{' '}
                    {copy.tacticPrefix}: {copy.tacticLabels[selectedRule.tactic]}
                  </span>
                  <span className="bidi-isolate-ltr font-mono text-sm font-bold tabular-nums text-[#B91C1C]">
                    +{selectedRule.points} {extra.pointsShort}
                  </span>
                </div>
                <p className="mt-1.5 text-base font-bold text-[#0F172A]">
                  {selectedRule.factorName}
                </p>
                <p className="mt-1 text-base leading-relaxed text-[#1E293B]">
                  {selectedRule.explanation}
                </p>
              </div>
            ) : selectedAi ? (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#4338CA]">
                  <span>
                    {copy.selectedEvidenceHeading} · {copy.sourceAiTag} ·{' '}
                    {copy.tacticPrefix}: {copy.tacticLabels[selectedAi.tactic]}
                  </span>
                  <span>{copy.verifiedQuoteBadge}</span>
                </div>
                <p className="mt-1.5 text-base font-bold text-[#0F172A]">
                  {selectedAi.title}
                </p>
                <p className="mt-1 text-base leading-relaxed text-[#1E293B]">
                  {selectedAi.explanation}
                </p>
              </div>
            ) : (
              <p className="text-sm text-[#334155]">{copy.clickToInspectHint}</p>
            )}
          </div>
        )}
      </div>

      {/* Ambiguous Case Explicit Panels: What Cannot Be Determined + What To Verify */}
      {result.detect.verdict === "Can't tell from this content" && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#B5C5EE] bg-gradient-to-br from-[#DCEBFF] to-[#EEF3FF] p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <HelpCircle
                className="h-5 w-5 text-[#1D4ED8]"
                aria-hidden="true"
              />
              <h3 className="text-base font-bold text-[#0F172A]">
                {copy.cannotDetermineHeading}
              </h3>
            </div>
            <ul className="mt-3 list-disc space-y-2 ps-5 text-base text-[#1E293B]">
              {result.explain.cannotDetermine.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#C4B5FD] bg-gradient-to-br from-[#E9E2FF] to-[#F3EEFF] p-4 sm:p-5">
            <div className="flex items-center gap-2">
              <AlertCircle
                className="h-5 w-5 text-[#6D28D9]"
                aria-hidden="true"
              />
              <h3 className="text-base font-bold text-[#0F172A]">
                {copy.whatToVerifyHeading}
              </h3>
            </div>
            <ul className="mt-3 list-disc space-y-2 ps-5 text-base text-[#1E293B]">
              {result.explain.whatToVerify.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Strictly Separated Evidence Lists: Rule-detected vs AI-identified */}
      <div className="mt-7 grid gap-6 lg:grid-cols-2">
        {/* Column 1: Rule-detected Evidence */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 border-b border-[#C6D0F0] pb-2.5">
            <Cpu className="h-5 w-5 text-[#C2410C]" aria-hidden="true" />
            <h3 className="text-lg font-bold text-[#0F172A]">
              {copy.ruleEvidenceHeading}
            </h3>
          </div>

          {result.explain.ruleFindings.length === 0 ? (
            <p className="mt-3 text-base text-[#334155]">
              {copy.noRuleEvidence}
            </p>
          ) : (
            <ul className="mt-3 space-y-3">
              {result.explain.ruleFindings.map((rf) => {
                const isSelected = selectedFindingId === rf.id;
                return (
                  <li key={rf.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectFinding(rf.id)}
                      aria-pressed={isSelected}
                      className={`min-h-[44px] w-full rounded-xl border p-4 text-start transition-all ${
                        isSelected
                          ? 'border-[#C2410C] bg-gradient-to-br from-[#FFF1EC] via-[#FFE9E1] to-[#FFF5EB] shadow-xs ring-1 ring-[#C2410C]/25'
                          : 'border-[#D9C8D8] bg-gradient-to-br from-white/95 to-[#FFF6F2] hover:border-[#EA580C]/60'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#7C2D12]">
                        <span>
                          {copy.sourceRuleTag} · {copy.tacticPrefix}:{' '}
                          {copy.tacticLabels[rf.tactic]}
                        </span>
                        <span className="bidi-isolate-ltr font-mono text-sm font-bold tabular-nums text-[#B91C1C]">
                          +{rf.points} {extra.pointsShort}
                        </span>
                      </div>
                      <p className="mt-1.5 text-base font-bold text-[#0F172A]">
                        {rf.factorName}
                      </p>
                      <p className="mt-2 rounded-lg border border-[#F2C6BC] bg-[#FFF5F2] px-3 py-2 font-mono text-xs break-all text-[#5C1710]">
                        <span className="bidi-isolate-ltr">
                          &ldquo;{rf.originalQuote}&rdquo;
                        </span>
                      </p>
                      <p className="mt-2.5 text-base leading-relaxed text-[#1E293B]">
                        {rf.explanation}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Column 2: AI-identified Findings */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 border-b border-[#C6D0F0] pb-2.5">
            <ScanSearch
              className="h-5 w-5 text-[#6D28D9]"
              aria-hidden="true"
            />
            <h3 className="text-lg font-bold text-[#0F172A]">
              {copy.aiEvidenceHeading}
            </h3>
          </div>

          {result.aiStatus === 'loading' ? (
            <div className="mt-3 space-y-3" aria-busy="true">
              <div className="h-24 animate-pulse rounded-xl border border-[#C7D2FE] bg-gradient-to-r from-[#DCE7FE] to-[#E6DEFE]" />
              <p className="text-sm font-medium text-[#334155]">
                {copy.aiStatusLoading}
              </p>
            </div>
          ) : result.aiStatus === 'unavailable' ? (
            <div className="mt-3 rounded-xl border border-[#D97706] bg-gradient-to-r from-[#FEF3C7] to-[#FED7AA] p-4 text-base text-[#451A03]">
              <p className="font-semibold">{copy.aiStatusUnavailable}</p>
              {result.aiUnavailableReason && (
                <p className="mt-1 text-sm">{result.aiUnavailableReason}</p>
              )}
            </div>
          ) : result.explain.aiFindings.length === 0 ? (
            <p className="mt-3 text-base text-[#334155]">{copy.noAiEvidence}</p>
          ) : (
            <ul className="mt-3 space-y-3">
              {result.explain.aiFindings.map((af) => {
                const isSelected = selectedFindingId === af.id;
                return (
                  <li key={af.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectFinding(af.id)}
                      aria-pressed={isSelected}
                      className={`min-h-[44px] w-full rounded-xl border p-4 text-start transition-all ${
                        isSelected
                          ? 'border-[#6D28D9] bg-gradient-to-br from-[#EDE9FE] via-[#E5EAFF] to-[#F3EEFF] shadow-xs ring-1 ring-[#6D28D9]/25'
                          : 'border-[#C7D2FE] bg-gradient-to-br from-white/95 to-[#F1EEFF] hover:border-[#7C3AED]/60'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#4C1D95]">
                        <span>
                          {copy.sourceAiTag} · {copy.tacticPrefix}:{' '}
                          {copy.tacticLabels[af.tactic]}
                        </span>
                        <span>{copy.verifiedQuoteBadge}</span>
                      </div>
                      <p className="mt-1.5 text-base font-bold text-[#0F172A]">
                        {af.title}
                      </p>
                      <p className="mt-2 rounded-lg border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-2 font-mono text-xs break-all text-[#1E1B4B]">
                        <span className="bidi-isolate-ltr">
                          &ldquo;{af.originalQuote}&rdquo;
                        </span>
                      </p>
                      <p className="mt-2.5 text-base leading-relaxed text-[#1E293B]">
                        {af.explanation}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {/* Feature A: Scam Playbook Match (strictly inside EXPLAIN, never a 4th stage, only for Likely scam / Suspicious) */}
      {(result.detect.verdict === 'Likely scam' ||
        result.detect.verdict === 'Suspicious') && (
        <div
          data-testid="playbook-panel"
          className="mt-7 rounded-xl border border-[#A5B8E8] bg-gradient-to-br from-[#F7FAFF] via-[#FFFFFF] to-[#EEF3FF] p-4 shadow-2xs sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D2DDF2] pb-3">
            <div className="flex flex-wrap items-center gap-2">
              <BookOpen
                className="h-4 w-4 shrink-0 text-[#1E3A8A]"
                aria-hidden="true"
              />
              <span className="inline-flex items-center rounded-md border border-[#1E3A8A]/25 bg-[#E0EAFF] px-2 py-0.5 text-xs font-bold tracking-wide text-[#1E3A8A]">
                {stage1.copy.playbookBadge}
              </span>
              <h3 className="text-base font-bold text-[#0F172A]">
                {stage1.copy.playbookHeading}
              </h3>
            </div>
            {stage1.shownInEnglish && (
              <span
                data-testid="playbook-english-notice"
                className="inline-flex items-center rounded-md border border-[#94A3B8] bg-[#F1F5F9] px-2 py-0.5 text-xs font-semibold text-[#334155]"
              >
                {stage1.shownInEnglishLabel}
              </span>
            )}
          </div>

          {result.explain.playbookMatches &&
          result.explain.playbookMatches.length > 0 ? (
            <div className="mt-4 space-y-4">
              {result.explain.playbookMatches.map((pb) => (
                <article
                  key={pb.id}
                  data-testid={`playbook-match-${pb.id}`}
                  className="rounded-xl border border-[#C6D5F0] bg-[#F8FAFF] p-4"
                >
                  <p className="text-base font-bold text-[#0F172A]">
                    <span className="font-semibold text-[#1E3A8A]">
                      {stage1.copy.playbookResemblesPrefix}
                    </span>{' '}
                    {pb.name}
                  </p>

                  {/* Verified verbatim evidence quotes (plain escaped text, non-clickable) */}
                  <div className="mt-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-[#334155]">
                      {stage1.copy.playbookEvidenceHeading}
                    </p>
                    <ul className="mt-1.5 flex flex-wrap gap-2">
                      {pb.matchedQuotes.map((quote, qIdx) => (
                        <li
                          key={`${pb.id}-q-${qIdx}`}
                          className="rounded-md border border-[#F2C6BC] bg-[#FFF5F2] px-2.5 py-1 font-mono text-xs break-all text-[#5C1710]"
                        >
                          <span className="bidi-isolate-ltr">
                            &ldquo;{quote}&rdquo;
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* What usually comes next */}
                  <div className="mt-3.5">
                    <p className="text-sm font-bold text-[#0F172A]">
                      {stage1.copy.playbookNextHeading}
                    </p>
                    <ul className="mt-1.5 list-disc space-y-1.5 ps-5 text-sm leading-relaxed text-[#1E293B]">
                      {pb.whatUsuallyComesNext.map((step, sIdx) => (
                        <li key={`${pb.id}-next-${sIdx}`}>{step}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Your safe stop point */}
                  <div className="mt-3.5 rounded-lg border border-[#1D4ED8]/30 bg-[#EBF3FF] p-3 text-sm text-[#0F172A]">
                    <p className="font-bold text-[#1E3A8A]">
                      {stage1.copy.playbookStopHeading}
                    </p>
                    <p className="mt-1 leading-relaxed text-[#0F172A]">
                      {pb.safeStopPoint}
                    </p>
                  </div>
                </article>
              ))}
              <p className="text-xs leading-relaxed text-[#334155]">
                {stage1.copy.playbookDisclaimer}
              </p>
            </div>
          ) : (
            <p
              data-testid="playbook-no-match-note"
              className="mt-3 text-sm leading-relaxed text-[#334155]"
            >
              {stage1.copy.playbookNoMatchNote}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
