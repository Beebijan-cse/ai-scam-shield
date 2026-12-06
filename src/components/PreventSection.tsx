import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  HeartHandshake,
  Lightbulb,
  PhoneCall,
} from 'lucide-react';
import type { AnalysisResponse } from '../../shared/types.ts';
import {
  buildFamilyWarningText,
  type UiStrings,
} from '../../shared/i18n.ts';

interface PreventSectionProps {
  result: AnalysisResponse;
  copy: UiStrings;
}

/**
 * PREVENT section uses a rich royal-blue -> indigo -> deep-violet protection gradient,
 * high-contrast action step cards, warm amber-orange learning cue, and verified India
 * cybercrime reporting resources with zero auto-sharing.
 */
export function PreventSection({ result, copy }: PreventSectionProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const scheduleCopiedReset = () => {
    setCopied(true);
    if (copyTimerRef.current !== null) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => {
      setCopied(false);
      copyTimerRef.current = null;
    }, 2600);
  };

  const handleCopyWarning = async () => {
    const text = buildFamilyWarningText(result);
    try {
      await navigator.clipboard.writeText(text);
      scheduleCopiedReset();
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand('copy');
        scheduleCopiedReset();
      } finally {
        document.body.removeChild(area);
      }
    }
  };

  return (
    <section
      aria-labelledby="stage-prevent-heading"
      data-testid="stage-prevent"
      className="relative scroll-mt-24 overflow-hidden rounded-2xl border border-[#2563EB]/45 bg-gradient-to-br from-[#0A1A44] via-[#132E6B] to-[#1D4391] p-5 text-white shadow-lg sm:p-8"
    >
      {/* Subtle protective radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-[#38BDF8]/25 via-[#2563EB]/25 to-transparent blur-3xl"
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/18 pb-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-7 items-center rounded-lg bg-gradient-to-r from-[#0284C7] to-[#2563EB] px-2.5 font-mono text-xs font-bold tracking-wider text-white shadow-xs">
            03
          </span>
          <h2
            id="stage-prevent-heading"
            className="text-xl font-bold tracking-tight text-white sm:text-2xl"
          >
            {copy.stagePrevent}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => void handleCopyWarning()}
          data-testid="copy-warning-btn"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-white/30 bg-white/15 px-4 py-2 text-sm font-semibold text-white shadow-xs transition-colors hover:border-white/55 hover:bg-white/25"
        >
          {copied ? (
            <Check className="h-4 w-4 text-[#BAE6FD]" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4 text-[#BAE6FD]" aria-hidden="true" />
          )}
          <span>{copied ? copy.copiedWarningBtn : copy.copyWarningBtn}</span>
        </button>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? copy.copiedWarningBtn : ''}
        </span>
      </div>

      {/* Warm reassuring intro */}
      <div className="relative z-10 mt-5 flex items-start gap-3">
        <HeartHandshake
          className="mt-1 h-6 w-6 shrink-0 text-[#7DD3FC]"
          aria-hidden="true"
        />
        <p className="text-lg font-medium leading-relaxed text-[#EEF5FF]">
          {result.prevent.intro}
        </p>
      </div>

      {/* Numbered, prioritized plain-language steps (R11) */}
      <div className="relative z-10 mt-6">
        <h3 className="text-lg font-bold text-white">
          {copy.preventStepsHeading}
        </h3>
        <ol className="mt-3 space-y-3">
          {result.prevent.steps.map((step, index) => (
            <li
              key={index}
              className="flex items-start gap-3.5 rounded-xl border border-white/40 bg-gradient-to-r from-white via-[#F3F7FD] to-[#EBF3FE] p-4 text-[#0F172A] shadow-sm"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0284C7] via-[#1D4ED8] to-[#0F2B6B] font-mono text-sm font-bold text-white shadow-xs">
                {index + 1}
              </span>
              <p className="pt-0.5 text-base leading-relaxed text-[#0F172A]">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* ONE short "Spot this next time" tip (R12) */}
      <div className="relative z-10 mt-6 rounded-xl border border-[#F59E0B] bg-gradient-to-r from-[#FEF3C7] via-[#FDE68A] to-[#FED7AA] p-5 text-[#451A03] shadow-sm">
        <div className="flex items-center gap-2">
          <Lightbulb
            className="h-5 w-5 text-[#B45309]"
            aria-hidden="true"
          />
          <h3 className="text-base font-bold text-[#451A03]">
            {copy.spotNextTimeHeading}
          </h3>
        </div>
        <p
          data-testid="spot-next-time-tip"
          className="mt-2 text-base font-medium leading-relaxed text-[#451A03]"
        >
          {result.prevent.spotNextTimeTip}
        </p>
      </div>

      {/* Verified India Cybercrime Action Plan (only 1930, cybercrime.gov.in as plain text, bank advice, verify note) */}
      <div className="relative z-10 mt-6 rounded-xl border border-white/40 bg-gradient-to-r from-white via-[#F1F6FF] to-[#EEF0FF] p-5 text-[#0F172A] shadow-sm">
        <div className="flex items-center gap-2">
          <PhoneCall
            className="h-5 w-5 text-[#1D4ED8]"
            aria-hidden="true"
          />
          <h3 className="text-base font-bold text-[#0F172A]">
            {copy.indiaHelpHeading}
          </h3>
        </div>
        <ul className="mt-3 space-y-2 text-base text-[#1E293B]">
          <li>
            <strong className="text-[#0F172A]">{copy.helplineLabel}</strong>{' '}
            <span className="bidi-isolate-ltr font-mono font-semibold text-[#0F172A]">
              {result.prevent.indiaActionPlan.helpline}
            </span>
          </li>
          <li>
            <strong className="text-[#0F172A]">{copy.portalLabel}</strong>{' '}
            <span className="bidi-isolate-ltr font-mono font-semibold text-[#0F172A]">
              {result.prevent.indiaActionPlan.portal}
            </span>
          </li>
          <li>{result.prevent.indiaActionPlan.bankAdvice}</li>
        </ul>
        <p className="mt-3 text-sm text-[#475569]">
          {result.prevent.indiaActionPlan.verifyNote}
        </p>
      </div>
    </section>
  );
}
