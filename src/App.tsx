import { useEffect, useRef, useState } from 'react';
import {
  INPUT_LIMITS,
  isRtlLanguage,
  SUPPORTED_LANGUAGES,
  type AnalysisRequest,
  type AnalysisResponse,
  type InputMode,
  type LanguageCode,
  type SampleCase,
} from '../shared/types.ts';
import { getExtraCopy, UI_COPY } from '../shared/i18n.ts';
import { buildRuleOnlyResponse } from '../shared/scoring.ts';
import { Header } from './components/Header.tsx';
import { ShieldMotifPanel } from './components/ShieldMotifPanel.tsx';
import { InputWorkspace } from './components/InputWorkspace.tsx';
import { SampleLibrary } from './components/SampleLibrary.tsx';
import { DetectSection } from './components/DetectSection.tsx';
import { ExplainSection } from './components/ExplainSection.tsx';
import { PreventSection } from './components/PreventSection.tsx';
import { CoverageMapSection } from './components/CoverageMapSection.tsx';
import { HowItWorksSection } from './components/HowItWorksSection.tsx';

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [mode, setMode] = useState<InputMode>('message');
  const [content, setContent] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [emailSender, setEmailSender] = useState('');
  const [emailSubject, setEmailSubject] = useState('');
  const [activeSampleId, setActiveSampleId] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [srAnnouncement, setSrAnnouncement] = useState('');

  const abortRef = useRef<AbortController | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const copy = UI_COPY[language];

  const announceResult = (res: AnalysisResponse) => {
    const langCopy = UI_COPY[res.language];
    const verdictText = langCopy.verdictLabels[res.detect.verdict];
    const categoryText = langCopy.categoryLabels[res.detect.category];
    const aiNote =
      res.aiStatus === 'active'
        ? langCopy.aiStatusActive
        : res.aiStatus === 'unavailable'
          ? langCopy.aiStatusUnavailable
          : langCopy.aiStatusLoading;
    setSrAnnouncement(
      `${verdictText}. ${langCopy.categoryLabel}: ${categoryText}. ${langCopy.ruleScoreLabel}: ${res.detect.ruleScore} / 100. ${aiNote}.`,
    );
  };

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRtlLanguage(language) ? 'rtl' : 'ltr';
    document.title = `${copy.appName} — ${copy.tagline}`;
  }, [language, copy.appName, copy.tagline]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const runAnalysis = async (
    payload: AnalysisRequest,
    scrollToResults = true,
    announcementPrefix?: string,
  ) => {
    const trimmed = payload.content.trim();
    const trimmedUrl = payload.websiteUrl?.trim() || '';
    const trimmedSender = payload.emailSender?.trim() || '';
    const trimmedSubject = payload.emailSubject?.trim() || '';
    const extraServer = getExtraCopy(payload.language).server;
    if (!trimmed && !(payload.mode === 'website' && trimmedUrl)) {
      setErrorMessage(UI_COPY[payload.language].validationEmpty);
      const targetId =
        payload.mode === 'website' ? 'website-url-input' : 'scam-content-input';
      document.getElementById(targetId)?.focus();
      return;
    }
    if (trimmed.length > INPUT_LIMITS.maxContentLength) {
      setErrorMessage(UI_COPY[payload.language].validationTooLong);
      document.getElementById('scam-content-input')?.focus();
      return;
    }
    if (
      payload.mode === 'website' &&
      trimmedUrl.length > INPUT_LIMITS.maxWebsiteUrlLength
    ) {
      setErrorMessage(extraServer.websiteUrlTooLong);
      document.getElementById('website-url-input')?.focus();
      return;
    }
    if (
      payload.mode === 'email' &&
      trimmedSender.length > INPUT_LIMITS.maxHeaderFieldLength
    ) {
      setErrorMessage(extraServer.emailSenderTooLong);
      document.getElementById('email-sender-input')?.focus();
      return;
    }
    if (
      payload.mode === 'email' &&
      trimmedSubject.length > INPUT_LIMITS.maxHeaderFieldLength
    ) {
      setErrorMessage(extraServer.emailSubjectTooLong);
      document.getElementById('email-subject-input')?.focus();
      return;
    }

    setErrorMessage(null);
    const startNote = UI_COPY[payload.language].analyzingButton;
    setSrAnnouncement(
      announcementPrefix ? `${announcementPrefix}. ${startNote}` : startNote,
    );

    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    // 1. Instant deterministic rule preview (0ms latency)
    const { response: instantRuleResult } = buildRuleOnlyResponse(
      {
        ...payload,
        content: trimmed,
        websiteUrl: payload.mode === 'website' ? trimmedUrl || undefined : undefined,
      },
      'loading',
    );
    setResult(instantRuleResult);
    setIsLoading(true);

    if (scrollToResults) {
      setTimeout(() => {
        if (controller.signal.aborted) return;
        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        resultsRef.current?.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'start',
        });
      }, 60);
    }

    // 2. Server-side /api/analyze for masked Gemini review + verification
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: payload.mode,
          content: trimmed,
          websiteUrl:
            payload.mode === 'website' ? trimmedUrl || undefined : undefined,
          emailSender: payload.emailSender?.trim() || undefined,
          emailSubject: payload.emailSubject?.trim() || undefined,
          language: payload.language,
        }),
        signal: controller.signal,
      });

      let data: Record<string, unknown> | null = null;
      try {
        data = (await res.json()) as Record<string, unknown>;
      } catch {
        data = null;
      }
      if (controller.signal.aborted) {
        return;
      }
      if (!res.ok || !data) {
        const extra = getExtraCopy(payload.language);
        const fallbackResult: AnalysisResponse = {
          ...instantRuleResult,
          aiStatus: 'unavailable',
          aiUnavailableReason:
            typeof data?.error === 'string'
              ? data.error
              : extra.server.aiUnexpectedError,
        };
        setResult(fallbackResult);
        announceResult(fallbackResult);
        setIsLoading(false);
        return;
      }

      const finalResult = data as unknown as AnalysisResponse;
      setResult(finalResult);
      announceResult(finalResult);
      setIsLoading(false);
    } catch (err) {
      if (
        controller.signal.aborted ||
        (err instanceof DOMException && err.name === 'AbortError')
      ) {
        return;
      }
      const extra = getExtraCopy(payload.language);
      const offlineResult: AnalysisResponse = {
        ...instantRuleResult,
        aiStatus: 'unavailable',
        aiUnavailableReason: extra.server.aiNetworkError,
      };
      setResult(offlineResult);
      announceResult(offlineResult);
      setIsLoading(false);
    }
  };

  const handleAnalyzeClick = () => {
    void runAnalysis({
      mode,
      content,
      websiteUrl: mode === 'website' ? websiteUrl : undefined,
      emailSender: mode === 'email' ? emailSender : undefined,
      emailSubject: mode === 'email' ? emailSubject : undefined,
      language,
    });
  };

  const handleSelectSample = (sample: SampleCase) => {
    const targetLanguage = sample.switchLanguage ?? language;
    if (sample.switchLanguage) {
      setLanguage(sample.switchLanguage);
    }
    setActiveSampleId(sample.id);
    setMode(sample.mode);
    setContent(sample.content);
    setWebsiteUrl(sample.websiteUrl ?? '');
    setEmailSender(sample.emailSender ?? '');
    setEmailSubject(sample.emailSubject ?? '');
    setErrorMessage(null);

    void runAnalysis({
      mode: sample.mode,
      content: sample.content,
      websiteUrl: sample.websiteUrl,
      emailSender: sample.emailSender,
      emailSubject: sample.emailSubject,
      language: targetLanguage,
    });
  };

  const handleLanguageChange = (nextLang: LanguageCode) => {
    setLanguage(nextLang);
    const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === nextLang);
    const langNotice = langMeta
      ? `${UI_COPY[nextLang].languageLabel}: ${langMeta.nativeName}`
      : undefined;
    if (result && (content.trim() || (mode === 'website' && websiteUrl.trim()))) {
      void runAnalysis(
        {
          mode,
          content,
          websiteUrl: mode === 'website' ? websiteUrl : undefined,
          emailSender: mode === 'email' ? emailSender : undefined,
          emailSubject: mode === 'email' ? emailSubject : undefined,
          language: nextLang,
        },
        false,
        langNotice,
      );
    } else if (langNotice) {
      setSrAnnouncement(langNotice);
    }
  };

  const handleModeChange = (nextMode: InputMode) => {
    if (nextMode !== mode) {
      if (abortRef.current) {
        abortRef.current.abort();
        abortRef.current = null;
      }
      setIsLoading(false);
      setResult((prev) => (prev && prev.mode !== nextMode ? null : prev));
    }
    setMode(nextMode);
    setActiveSampleId(null);
    if (errorMessage) setErrorMessage(null);
  };

  const handleClear = () => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
    setContent('');
    setWebsiteUrl('');
    setEmailSender('');
    setEmailSubject('');
    setActiveSampleId(null);
    setResult(null);
    setErrorMessage(null);
    setIsLoading(false);
    setSrAnnouncement(copy.emptyStateHint);
  };

  return (
    <div className="min-h-screen text-[#0F172A]">
      <Header copy={copy} language={language} onNewCheck={handleClear} />

      <main id="main-content">
        {/* Persistent pre-mounted polite live region for reliable NVDA/VoiceOver/TalkBack status updates */}
        <div
          data-testid="sr-live-announcer"
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="sr-only"
        >
          {srAnnouncement}
        </div>

        {/* Prominent multi-stop Command Navy -> Royal Sapphire -> Ocean Cobalt Hero with layered scanning & shield glows */}
        <div className="hero-mesh-grid relative overflow-hidden border-b border-[#0B1C47]/60 shadow-lg">
        {/* Soft layered gradient glows & concentric radar arcs tied to scanning, shields, and threat signals */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-gradient-to-br from-[#38BDF8]/32 via-[#2563EB]/24 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 right-1/4 h-80 w-80 rounded-full bg-gradient-to-tr from-[#3B82F6]/22 via-[#4F46E5]/18 to-transparent blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-28 h-96 w-96 rounded-full bg-gradient-to-tl from-[#F59E0B]/24 via-[#EA580C]/16 to-[#0284C7]/20 blur-3xl"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 620"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-28"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Large architectural radar arcs behind the right-column Shield motif */}
          <circle cx="1160" cy="240" r="190" stroke="#7DD3FC" strokeWidth="1" strokeDasharray="5 7" />
          <circle cx="1160" cy="240" r="295" stroke="#93C5FD" strokeWidth="1" strokeOpacity="0.6" />
          <circle cx="1160" cy="240" r="410" stroke="#60A5FA" strokeWidth="1" strokeOpacity="0.32" strokeDasharray="3 10" />
          {/* Subtle shield silhouette contour echoing protection motif */}
          <path
            d="M1160 44 L1328 112 V246 C1328 352 1256 438 1160 476 C1064 438 992 352 992 246 V112 L1160 44 Z"
            stroke="#E0F2FE"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
          {/* Subtle threat-signal wave sweeping across lower hero */}
          <path
            d="M0 540 Q 320 460 680 520 T 1440 470"
            stroke="url(#hero-wave-grad)"
            strokeWidth="2"
          />
          <defs>
            <linearGradient id="hero-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.45" />
            </linearGradient>
          </defs>
        </svg>

        <div className="relative z-10 mx-auto max-w-6xl space-y-4 px-4 py-4 sm:space-y-5 sm:px-6 sm:py-6">
          <div className="grid items-stretch gap-5 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <InputWorkspace
                copy={copy}
                language={language}
                onLanguageChange={handleLanguageChange}
                mode={mode}
                onModeChange={handleModeChange}
                content={content}
                onContentChange={(val) => {
                  setContent(val);
                  setActiveSampleId(null);
                  if (errorMessage) setErrorMessage(null);
                }}
                websiteUrl={websiteUrl}
                onWebsiteUrlChange={(val) => {
                  setWebsiteUrl(val);
                  setActiveSampleId(null);
                  if (errorMessage) setErrorMessage(null);
                }}
                emailSender={emailSender}
                onEmailSenderChange={setEmailSender}
                emailSubject={emailSubject}
                onEmailSubjectChange={setEmailSubject}
                onAnalyze={handleAnalyzeClick}
                onClear={handleClear}
                activeSampleId={activeSampleId}
                onSelectSample={handleSelectSample}
                isLoading={isLoading}
                errorMessage={errorMessage}
              />
            </div>

            <div className="lg:col-span-4">
              <ShieldMotifPanel
                copy={copy}
                language={language}
                result={result}
                isLoading={isLoading}
              />
            </div>
          </div>

          {/* Precise 3-part Privacy & Gemini Data Disclosure directly beneath workspace */}
          <div
            id="privacy-disclosure-box"
            className="rounded-2xl border border-white/18 bg-gradient-to-r from-[#081332]/90 via-[#102252]/86 to-[#0E285E]/90 p-4 text-sm text-[#E2ECFF] shadow-md backdrop-blur-md sm:p-5"
          >
            <p className="font-display text-sm font-bold text-white">
              {copy.privacyDisclosure.heading}
            </p>
            <dl className="mt-3 grid gap-4 text-sm leading-relaxed md:grid-cols-3">
              <div>
                <dt className="font-semibold text-[#7DD3FC]">
                  {copy.privacyDisclosure.appStoresLabel}
                </dt>
                <dd className="mt-1 text-[#DCE9FF]">
                  {copy.privacyDisclosure.appStoresBody}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#BAE6FD]">
                  {copy.privacyDisclosure.sentToAiLabel}
                </dt>
                <dd className="mt-1 text-[#DCE9FF]">
                  {copy.privacyDisclosure.sentToAiBody}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-[#FDE68A]">
                  {copy.privacyDisclosure.providerTermsLabel}
                </dt>
                <dd className="mt-1 text-[#DCE9FF]">
                  {copy.privacyDisclosure.providerTermsBody}
                </dd>
              </div>
            </dl>
          </div>
        </div>
        </div>

        <div className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6 sm:py-10">
          {/* Visible 3-Stage Interactive Progress Flow (DETECT -> EXPLAIN -> PREVENT) */}
        <div
          ref={resultsRef}
          id="analysis-results"
          className="scroll-mt-24 space-y-6"
        >
          <div className="grid gap-3 rounded-2xl border border-[#B8CBE6] bg-gradient-to-r from-[#DDE8F8] via-[#E8EFFA] to-[#DCE9FA] p-3.5 shadow-sm sm:grid-cols-3">
            {[
              {
                num: '01',
                href: '#stage-detect-heading',
                title: copy.stageDetect,
                desc: copy.stageDetectDesc,
                activeClass:
                  result?.detect.verdict === 'Likely scam'
                    ? 'border-[#991B1B] bg-gradient-to-br from-[#B91C1C] via-[#C2410C] to-[#B45309] text-white shadow-md'
                    : result?.detect.verdict === 'Suspicious'
                      ? 'border-[#B45309] bg-gradient-to-br from-[#92400E] via-[#B45309] to-[#C2410C] text-white shadow-md'
                      : result?.detect.verdict === "Can't tell from this content"
                        ? 'border-dashed border-[#4338CA] bg-gradient-to-br from-[#334155] via-[#3730A3] to-[#312E81] text-white shadow-md'
                        : 'border-[#1D4ED8] bg-gradient-to-br from-[#0F3275] via-[#1D4ED8] to-[#2563EB] text-white shadow-md',
                idleClass:
                  'border-[#B8CEF0] bg-gradient-to-br from-[#F2F7FF] to-[#E3EEFE] text-[#0F172A]',
                badgeClass: result
                  ? 'bg-white/20 text-white'
                  : 'bg-gradient-to-r from-[#0284C7] to-[#1D4ED8] text-white',
                descClass: result ? 'text-white/90' : 'text-[#334155]',
              },
              {
                num: '02',
                href: '#stage-explain-heading',
                title: copy.stageExplain,
                desc: copy.stageExplainDesc,
                activeClass:
                  'border-[#3730A3] bg-gradient-to-br from-[#1E3A8A] via-[#3730A3] to-[#4338CA] text-white shadow-md',
                idleClass:
                  'border-[#C2CBEB] bg-gradient-to-br from-[#F2F5FC] to-[#E6ECFA] text-[#0F172A]',
                badgeClass: result
                  ? 'bg-white/20 text-white'
                  : 'bg-gradient-to-r from-[#1E3A8A] to-[#4338CA] text-white',
                descClass: result ? 'text-[#E6EEFF]' : 'text-[#334155]',
              },
              {
                num: '03',
                href: '#stage-prevent-heading',
                title: copy.stagePrevent,
                desc: copy.stagePreventDesc,
                activeClass:
                  'border-[#0F2B6B] bg-gradient-to-br from-[#0A1A44] via-[#132E6B] to-[#1D4391] text-white shadow-md',
                idleClass:
                  'border-[#B5C8E8] bg-gradient-to-br from-[#EDF3FC] to-[#DFEAFA] text-[#0F172A]',
                badgeClass: result
                  ? 'bg-white/20 text-white'
                  : 'bg-gradient-to-r from-[#0A1A44] to-[#1D4391] text-white',
                descClass: result ? 'text-[#DBE9FF]' : 'text-[#334155]',
              },
            ].map((stage) => {
              const cardClass = `block rounded-xl border px-4 py-3 transition-all ${
                result ? stage.activeClass : stage.idleClass
              }`;
              const inner = (
                <>
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex h-5 items-center rounded px-1.5 font-mono text-[11px] font-bold ${stage.badgeClass}`}
                    >
                      {stage.num}
                    </span>
                    <p className="font-display text-xs font-bold tracking-wide">
                      {stage.title}
                    </p>
                  </div>
                  <p className={`mt-1 text-sm ${stage.descClass}`}>{stage.desc}</p>
                </>
              );
              return result ? (
                <a
                  key={stage.num}
                  href={stage.href}
                  className={`${cardClass} hover:brightness-105`}
                >
                  {inner}
                </a>
              ) : (
                <div key={stage.num} className={cardClass}>
                  {inner}
                </div>
              );
            })}
          </div>

          {result ? (
            <>
              <DetectSection result={result} copy={copy} />
              <ExplainSection result={result} copy={copy} />
              <PreventSection result={result} copy={copy} />
            </>
          ) : (
            <div className="rounded-2xl border border-[#B8CBE6] bg-gradient-to-r from-[#ECF3FC] via-[#F4F7FC] to-[#E9F1FB] p-6 text-center text-base font-medium text-[#1E293B] shadow-xs">
              {copy.emptyStateHint}
            </div>
          )}
        </div>

        <SampleLibrary
          copy={copy}
          language={language}
          activeSampleId={activeSampleId}
          onSelectSample={handleSelectSample}
        />

          <CoverageMapSection
            copy={copy}
            language={language}
            result={result}
          />

          <HowItWorksSection copy={copy} language={language} />
        </div>
      </main>

      <footer className="mt-12 border-t border-[#0B1C47]/40 bg-gradient-to-r from-[#07122E] via-[#0F2459] to-[#133273] py-6 text-[#D6E6FF]">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-medium text-white">{copy.footerLeft}</p>
          <p>{copy.footerRight}</p>
        </div>
      </footer>
    </div>
  );
}
