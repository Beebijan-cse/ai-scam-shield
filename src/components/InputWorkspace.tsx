import { useRef, type KeyboardEvent } from 'react';
import {
  Globe,
  Languages,
  Link2,
  Mail,
  MessageSquareText,
  Play,
  ScanSearch,
  Trash2,
} from 'lucide-react';
import {
  INPUT_LIMITS,
  isRtlLanguage,
  SUPPORTED_LANGUAGES,
  type InputMode,
  type LanguageCode,
  type SampleCase,
} from '../../shared/types.ts';
import { UI_SAMPLE_CASES } from '../../shared/samples.ts';
import { getExtraCopy, type UiStrings } from '../../shared/i18n.ts';

interface InputWorkspaceProps {
  copy: UiStrings;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  mode: InputMode;
  onModeChange: (mode: InputMode) => void;
  content: string;
  onContentChange: (value: string) => void;
  websiteUrl: string;
  onWebsiteUrlChange: (value: string) => void;
  emailSender: string;
  onEmailSenderChange: (value: string) => void;
  emailSubject: string;
  onEmailSubjectChange: (value: string) => void;
  onAnalyze: () => void;
  onClear: () => void;
  activeSampleId: string | null;
  onSelectSample: (sample: SampleCase) => void;
  isLoading: boolean;
  errorMessage: string | null;
}

const MODES: InputMode[] = ['message', 'link', 'website', 'email'];
const QUICK_SAMPLE_IDS = [
  'sample-phishing',
  'sample-url',
  'sample-hinglish-kyc',
  'sample-legitimate',
] as const;

const ACTIVE_MODE_GRADIENTS: Record<InputMode, string> = {
  message:
    'border-[#BAE6FD] bg-gradient-to-r from-[#0284C7] via-[#1D4ED8] to-[#2563EB] text-white shadow-md ring-2 ring-[#7DD3FC]/55',
  link:
    'border-[#93C5FD] bg-gradient-to-r from-[#0369A1] via-[#0284C7] to-[#1D4ED8] text-white shadow-md ring-2 ring-[#7DD3FC]/55',
  website:
    'border-[#C7D2FE] bg-gradient-to-r from-[#1D4ED8] via-[#3730A3] to-[#4338CA] text-white shadow-md ring-2 ring-[#A5B4FC]/55',
  email:
    'border-[#FDE68A] bg-gradient-to-r from-[#B45309] via-[#C2410C] to-[#9A3412] text-white shadow-md ring-2 ring-[#FCD34D]/55',
};

const IDLE_MODE_GRADIENTS: Record<InputMode, string> = {
  message:
    'border-white/15 bg-gradient-to-br from-[#122659]/90 to-[#183370]/90 text-[#E6F0FF] hover:border-[#7DD3FC]/50 hover:from-[#173274] hover:to-[#1F408C] hover:text-white',
  link:
    'border-white/15 bg-gradient-to-br from-[#0F2A5E]/90 to-[#163878]/90 text-[#E6F0FF] hover:border-[#7DD3FC]/50 hover:from-[#15397D] hover:to-[#1D4999] hover:text-white',
  website:
    'border-white/15 bg-gradient-to-br from-[#182766]/90 to-[#232D78]/90 text-[#E6F0FF] hover:border-[#A5B4FC]/50 hover:from-[#213587] hover:to-[#2F3B99] hover:text-white',
  email:
    'border-white/15 bg-gradient-to-br from-[#2B2552]/90 to-[#3E2A4D]/90 text-[#F3ECFF] hover:border-[#FCD34D]/50 hover:from-[#3F3163] hover:to-[#5A3752] hover:text-white',
};

export function InputWorkspace({
  copy,
  language,
  onLanguageChange,
  mode,
  onModeChange,
  content,
  onContentChange,
  websiteUrl,
  onWebsiteUrlChange,
  emailSender,
  onEmailSenderChange,
  emailSubject,
  onEmailSubjectChange,
  onAnalyze,
  onClear,
  activeSampleId,
  onSelectSample,
  isLoading,
  errorMessage,
}: InputWorkspaceProps) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const extra = getExtraCopy(language);
  const quickSamples: SampleCase[] = QUICK_SAMPLE_IDS.map((id) =>
    UI_SAMPLE_CASES.find((s) => s.id === id),
  ).filter((s): s is SampleCase => Boolean(s));
  const remainingChars = INPUT_LIMITS.maxContentLength - content.length;
  const isOverLimit = remainingChars < 0;
  const visibleError = errorMessage || (isOverLimit ? copy.validationTooLong : null);
  const hasAnyInput =
    content.length > 0 ||
    websiteUrl.length > 0 ||
    emailSender.length > 0 ||
    emailSubject.length > 0;

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const rtl = isRtlLanguage(language);
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = rtl
        ? (index - 1 + MODES.length) % MODES.length
        : (index + 1) % MODES.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = rtl
        ? (index + 1) % MODES.length
        : (index - 1 + MODES.length) % MODES.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = MODES.length - 1;
    }
    if (nextIndex !== null) {
      e.preventDefault();
      onModeChange(MODES[nextIndex]);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const modeIcon = (m: InputMode) => {
    switch (m) {
      case 'message':
        return <MessageSquareText className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'link':
        return <Link2 className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'website':
        return <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'email':
        return <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="check-content"
      tabIndex={-1}
      aria-labelledby="workspace-heading"
      className="flex h-full flex-col justify-between rounded-2xl border border-white/22 bg-gradient-to-br from-[#0A173B]/92 via-[#12265D]/88 to-[#163475]/90 p-3.5 text-white shadow-xl backdrop-blur-md sm:p-6"
    >
      <div>
        {/* Top heading + accessible 13-language selector */}
        <div className="flex flex-col gap-2.5 border-b border-white/15 pb-3 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:pb-4">
          <div className="max-w-xl">
            <h1
              id="workspace-heading"
              className="text-xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[2.05rem] lg:leading-[1.15]"
            >
              {copy.heroTitle}
            </h1>
            <p className="mt-1 text-sm leading-snug text-[#DCE8FF] sm:mt-1.5 sm:text-base sm:leading-relaxed">
              {copy.heroSubtitle}
            </p>
          </div>

          <div className="w-full shrink-0 sm:w-auto sm:min-w-[224px]">
            <label
              htmlFor="language-select"
              className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#C9DBFF]"
            >
              <Languages className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
              <span>{copy.languageLabel} (13)</span>
            </label>
            <select
              id="language-select"
              data-testid="language-select"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as LanguageCode)}
              className="min-h-[44px] w-full rounded-xl border border-white/40 bg-white px-3 py-2 text-sm font-semibold text-[#0F172A] shadow-xs transition-colors hover:border-[#93C5FD]"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName} — {lang.englishName}
                  {lang.dir === 'rtl' ? ' (RTL)' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Four Inspection Modes — Coordinated Gradient Mode Cards */}
        <div className="mt-3 sm:mt-4">
          <p
            id="mode-tablist-label"
            className="mb-1.5 text-xs font-semibold tracking-wide text-[#C7D9FF]"
          >
            {copy.shieldModesLabel}
          </p>
          <div
            role="tablist"
            aria-labelledby="mode-tablist-label"
            className="grid grid-cols-2 gap-2 rounded-xl border border-white/18 bg-[#071130]/65 p-1.5 xl:grid-cols-4"
          >
            {MODES.map((m, index) => {
              const active = mode === m;
              return (
                <button
                  key={m}
                  id={`mode-tab-${m}`}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  data-testid={`mode-tab-${m}`}
                  aria-selected={active}
                  aria-controls="mode-tabpanel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => onModeChange(m)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-center text-[13px] font-semibold transition-all sm:text-sm ${
                    active ? ACTIVE_MODE_GRADIENTS[m] : IDLE_MODE_GRADIENTS[m]
                  }`}
                >
                  <span className={active ? 'text-white' : 'text-[#7DD3FC]'}>
                    {modeIcon(m)}
                  </span>
                  <span className="leading-tight">{copy.modeLabels[m]}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-sm font-medium text-[#D6E8FF]">
            {copy.modeFullLabels[mode]}
          </p>
        </div>

        <div
          id="mode-tabpanel"
          role="tabpanel"
          aria-labelledby={`mode-tab-${mode}`}
        >
        {/* Website Check dedicated URL input (crisp white inside input for readability) */}
        {mode === 'website' && (
          <div className="mt-4 rounded-xl border border-white/18 bg-[#121842]/70 p-4">
            <label
              htmlFor="website-url-input"
              className="block text-sm font-semibold text-white"
            >
              {copy.websiteUrlLabel}
            </label>
            <input
              id="website-url-input"
              data-testid="website-url-input"
              type="text"
              dir="ltr"
              maxLength={INPUT_LIMITS.maxWebsiteUrlLength}
              value={websiteUrl}
              onChange={(e) => onWebsiteUrlChange(e.target.value)}
              placeholder={copy.websiteUrlPlaceholder}
              aria-invalid={Boolean(errorMessage && !websiteUrl.trim() && !content.trim())}
              aria-describedby={
                visibleError
                  ? 'website-url-help input-error-alert'
                  : 'website-url-help'
              }
              className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/50 bg-white px-3.5 py-2.5 font-mono text-sm text-[#0F172A] placeholder:font-sans placeholder:text-[#64748B]"
            />
            <p id="website-url-help" className="mt-1.5 text-xs text-[#C7D8FF]">
              {copy.websiteUrlHelp}
            </p>
          </div>
        )}

        {/* Email Analysis optional header fields (crisp white inside inputs) */}
        {mode === 'email' && (
          <div className="mt-4 grid gap-3.5 rounded-xl border border-white/18 bg-[#121842]/70 p-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="email-sender-input"
                className="block text-sm font-semibold text-white"
              >
                {copy.emailSenderLabel}
              </label>
              <input
                id="email-sender-input"
                type="text"
                dir="ltr"
                maxLength={INPUT_LIMITS.maxHeaderFieldLength}
                value={emailSender}
                onChange={(e) => onEmailSenderChange(e.target.value)}
                placeholder={copy.emailSenderPlaceholder}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/50 bg-white px-3.5 py-2.5 text-base text-[#0F172A] placeholder:text-[#64748B]"
              />
            </div>
            <div>
              <label
                htmlFor="email-subject-input"
                className="block text-sm font-semibold text-white"
              >
                {copy.emailSubjectLabel}
              </label>
              <input
                id="email-subject-input"
                type="text"
                maxLength={INPUT_LIMITS.maxHeaderFieldLength}
                value={emailSubject}
                onChange={(e) => onEmailSubjectChange(e.target.value)}
                placeholder={copy.emailSubjectPlaceholder}
                className="mt-1.5 min-h-[44px] w-full rounded-lg border border-white/50 bg-white px-3.5 py-2.5 text-base text-[#0F172A] placeholder:text-[#64748B]"
              />
            </div>
          </div>
        )}

        {/* Main content textarea (kept crisp white for effortless reading & pasting) */}
        <div className="mt-3 sm:mt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <label
              htmlFor="scam-content-input"
              className="text-sm font-semibold text-white"
            >
              {copy.contentLabel[mode]}
            </label>
            <span
              className={`bidi-isolate-ltr font-mono text-xs tabular-nums ${
                isOverLimit ? 'font-bold text-[#FCA5A5]' : 'text-[#C7D9FF]'
              }`}
            >
              {content.length} / {INPUT_LIMITS.maxContentLength}
            </span>
          </div>

          <textarea
            id="scam-content-input"
            rows={2}
            dir={mode === 'link' ? 'ltr' : undefined}
            value={content}
            onChange={(e) => onContentChange(e.target.value)}
            placeholder={copy.contentPlaceholder[mode]}
            aria-invalid={Boolean(errorMessage || isOverLimit)}
            aria-describedby={
              visibleError
                ? 'input-error-alert privacy-disclosure-box'
                : 'privacy-disclosure-box'
            }
            className="mt-1.5 w-full rounded-xl border border-white/60 bg-white p-3 text-base leading-relaxed text-[#0F172A] placeholder:text-[#64748B] shadow-inner transition-shadow focus:ring-2 focus:ring-[#93C5FD] sm:min-h-[92px] sm:p-3.5"
          />
        </div>

        {/* Persistent alert container so NVDA/VoiceOver/TalkBack announce validation errors reliably */}
        <div
          id="input-error-alert"
          role="alert"
          aria-atomic="true"
          className={
            visibleError
              ? 'mt-3.5 rounded-xl border border-[#FDBA74] bg-gradient-to-r from-[#B91C1C] via-[#C2410C] to-[#B45309] px-4 py-3 text-sm font-semibold text-white shadow-sm'
              : 'sr-only'
          }
        >
          {visibleError ?? ''}
        </div>
        </div>
      </div>

      {/* Colorful Multi-Stop Primary Scan Button + First-Screen One-Click Sample Launchers */}
      <div className="mt-3 sm:mt-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            data-testid="analyze-button"
            onClick={onAnalyze}
            disabled={isLoading || isOverLimit}
            className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl border border-[#7DD3FC]/70 bg-gradient-to-r from-[#0284C7] via-[#1D4ED8] to-[#4338CA] px-5 py-2.5 text-base font-bold text-white shadow-lg transition-all hover:from-[#0369A1] hover:via-[#1E40AF] hover:to-[#3730A3] disabled:cursor-not-allowed disabled:opacity-60 sm:min-h-[48px] sm:px-6 sm:py-3"
          >
            <ScanSearch className="h-5 w-5" aria-hidden="true" />
            <span>{isLoading ? copy.analyzingButton : copy.analyzeButton}</span>
          </button>

          {hasAnyInput && (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/12 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/45 hover:bg-white/20 sm:min-h-[48px] sm:py-3"
            >
              <Trash2 className="h-4 w-4 text-[#DBE7FF]" aria-hidden="true" />
              <span>{copy.clearButton}</span>
            </button>
          )}
        </div>

        {/* One-click fictional examples visible within the first screen on phone and laptop */}
        <div
          data-testid="hero-quick-samples"
          className="mt-3 rounded-xl border border-white/15 bg-[#071130]/55 p-2.5 sm:p-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#C7D9FF]">
              {copy.samplesHeading} ({copy.sampleFictionalBadge})
            </p>
            <a
              href="#sample-examples"
              className="text-xs font-semibold text-[#7DD3FC] underline underline-offset-2 hover:text-white"
            >
              {copy.navSamples} ({UI_SAMPLE_CASES.length})
            </a>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {quickSamples.map((sample) => {
              const isSelected = activeSampleId === sample.id;
              const localizedLabel =
                copy.sampleLabels[sample.id]?.label ??
                (sample.id in extra.newSampleLabels
                  ? extra.newSampleLabels[
                      sample.id as keyof typeof extra.newSampleLabels
                    ].label
                  : sample.label);
              return (
                <button
                  key={sample.id}
                  type="button"
                  data-testid={`quick-${sample.id}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectSample(sample)}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-start text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'border-[#7DD3FC] bg-[#1D4ED8] text-white'
                      : 'border-white/20 bg-white/10 text-[#E6F0FF] hover:border-[#7DD3FC]/60 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  <Play
                    className="h-3.5 w-3.5 shrink-0 text-[#7DD3FC] rtl:scale-x-[-1]"
                    aria-hidden="true"
                  />
                  <span>{localizedLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visible multi-stop gradient scanning bar: subtle sapphire-to-amber track at rest, luminous sweeping gradient while scanning */}
        <div
          aria-hidden="true"
          className="mt-3 h-2 w-full overflow-hidden rounded-full border border-white/15 bg-[#071130]/80"
        >
          {isLoading ? (
            <div className="scan-bar-indeterminate h-full w-2/5 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#F59E0B] to-[#EA580C]" />
          ) : (
            <div className="h-full w-full rounded-full bg-gradient-to-r from-[#38BDF8]/45 via-[#2563EB]/45 to-[#F59E0B]/40" />
          )}
        </div>

        {/* Honest text-only scope note */}
        <p
          data-testid="text-only-scope-note"
          className="mt-2.5 text-xs leading-relaxed text-[#D0E2FF]"
        >
          <strong className="font-semibold text-white">
            {extra.textOnlyScopeHeading}:
          </strong>{' '}
          {extra.textOnlyScopeBody}
        </p>
      </div>
    </section>
  );
}
