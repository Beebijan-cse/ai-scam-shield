import {
  AlertTriangle,
  Gift,
  Globe,
  HelpCircle,
  Info,
  Mail,
  MessageSquareText,
  ShieldAlert,
  ShieldCheck,
  Users,
  UserX,
} from 'lucide-react';
import type {
  AnalysisResponse,
  LanguageCode,
  ScamCategory,
} from '../../shared/types.ts';
import {
  EMPOWER_EVERYONE_BY_LANG,
  type UiStrings,
} from '../../shared/i18n.ts';

interface ShieldMotifPanelProps {
  copy: UiStrings;
  language: LanguageCode;
  result: AnalysisResponse | null;
  isLoading: boolean;
}

const MONITORED_THREATS: Array<{
  category: ScamCategory;
  icon: 'mail' | 'globe' | 'offer' | 'msg' | 'se';
}> = [
  { category: 'Phishing Message', icon: 'msg' },
  { category: 'Fraudulent Website / Link', icon: 'globe' },
  { category: 'Fake Offer / Prize Scam', icon: 'offer' },
  { category: 'Suspicious Email', icon: 'mail' },
  { category: 'Social-Engineering Attempt', icon: 'se' },
];

export function ShieldMotifPanel({
  copy,
  language,
  result,
  isLoading,
}: ShieldMotifPanelProps) {
  const activeCategory = result?.detect.category ?? null;
  const verdict = result?.detect.verdict ?? null;

  const isHighRisk = verdict === 'Likely scam';
  const isCaution = verdict === 'Suspicious';
  const isUncertain = verdict === "Can't tell from this content";
  const isClean = verdict === 'No strong warning signs';

  const threatIcon = (kind: 'mail' | 'globe' | 'offer' | 'msg' | 'se') => {
    switch (kind) {
      case 'mail':
        return <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'globe':
        return <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'offer':
        return <Gift className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'msg':
        return <MessageSquareText className="h-4 w-4 shrink-0" aria-hidden="true" />;
      case 'se':
        return <UserX className="h-4 w-4 shrink-0" aria-hidden="true" />;
    }
  };

  // Purposeful live-state semantic surface gradients (distinct protection, warning, and uncertain families; zero green/emerald/teal)
  const panelSurfaceClass = isHighRisk
    ? 'border-[#FB923C]/65 bg-gradient-to-b from-[#66121C]/94 via-[#8A2611]/92 to-[#3F140A]/94'
    : isCaution
      ? 'border-[#FBBF24]/65 bg-gradient-to-b from-[#5E2E0A]/94 via-[#853A0E]/92 to-[#3C1A08]/94'
      : isUncertain
        ? 'border-[#A5B4FC]/60 bg-gradient-to-b from-[#1E293B]/94 via-[#2D2F6E]/90 to-[#1E1B4B]/92'
        : isClean
          ? 'border-[#7DD3FC]/55 bg-gradient-to-b from-[#0C2B66]/94 via-[#18408E]/90 to-[#122D6B]/94'
          : 'border-white/22 bg-gradient-to-b from-[#0D1E4D]/92 via-[#152D6D]/88 to-[#11265C]/92';

  const auraGlowClass = isHighRisk
    ? 'from-[#F97316]/50 via-[#EF4444]/35 to-transparent'
    : isCaution
      ? 'from-[#F59E0B]/50 via-[#EA580C]/30 to-transparent'
      : isUncertain
        ? 'from-[#818CF8]/40 via-[#64748B]/30 to-transparent'
        : 'from-[#38BDF8]/45 via-[#2563EB]/30 to-transparent';

  const shieldRimStroke = isHighRisk
    ? '#FB923C'
    : isCaution
      ? '#FBBF24'
      : isLoading
        ? '#38BDF8'
        : '#7DD3FC';

  const sweepStroke = isHighRisk
    ? '#FB923C'
    : isCaution
      ? '#FBBF24'
      : '#38BDF8';

  return (
    <aside
      aria-label={copy.shieldPanelTitle}
      className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-5 text-white shadow-xl backdrop-blur-md transition-colors sm:p-6 ${panelSurfaceClass}`}
    >
      {/* Soft layered radial glow behind the AI Shield */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-10 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-gradient-to-b blur-2xl ${auraGlowClass}`}
      />

      {/* Top: Integrated Luminous AI Shield with Rotating Radar Sweep */}
      <div className="relative z-10 my-auto flex flex-col items-center py-2 text-center">
        <div className="relative flex h-40 w-40 items-center justify-center">
          <svg
            viewBox="0 0 144 144"
            className="h-40 w-40 drop-shadow-lg"
            role="img"
            aria-label={copy.appName}
          >
            <defs>
              <linearGradient id="shield-core-grad" x1="10%" y1="5%" x2="90%" y2="95%">
                <stop offset="0%" stopColor="#0284C7" />
                <stop offset="52%" stopColor="#1D4ED8" />
                <stop offset="100%" stopColor="#3730A3" />
              </linearGradient>
              <linearGradient id="shield-facet-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#091944" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#172F6E" stopOpacity="0.94" />
              </linearGradient>
              <linearGradient id="radar-sweep-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={sweepStroke} stopOpacity="0" />
                <stop offset="60%" stopColor={sweepStroke} stopOpacity="0.4" />
                <stop offset="100%" stopColor={sweepStroke} stopOpacity="0.95" />
              </linearGradient>
            </defs>

            {/* Static precision radar rings */}
            <circle
              cx="72"
              cy="72"
              r="66"
              fill="none"
              stroke="#93C5FD"
              strokeOpacity="0.4"
              strokeWidth="1.2"
              strokeDasharray="3 5"
            />
            <circle
              cx="72"
              cy="72"
              r="57"
              fill="none"
              stroke="#C4B5FD"
              strokeOpacity="0.28"
              strokeWidth="1"
            />

            {/* Purposeful subtle radar sweep arc (respects prefers-reduced-motion) */}
            <g
              className={
                isLoading
                  ? 'shield-radar-orbit-scanning'
                  : 'shield-radar-orbit'
              }
            >
              <path
                d="M 72 6 A 66 66 0 0 1 129.15 39"
                fill="none"
                stroke="url(#radar-sweep-grad)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="129.15" cy="39" r="3.4" fill={sweepStroke} />
            </g>

            {/* Main architectural protection shield */}
            <path
              d="M72 16 L116 33.5 V68 C116 95.8 97 118.2 72 128 C47 118.2 28 95.8 28 68 V33.5 L72 16 Z"
              fill="url(#shield-core-grad)"
              stroke={shieldRimStroke}
              strokeWidth="2.8"
            />

            {/* Inner dark faceted shield plate */}
            <path
              d="M72 24 L107.5 38.2 V67.5 C107.5 90.4 92 109.2 72 118 C52 109.2 36.5 90.4 36.5 67.5 V38.2 L72 24 Z"
              fill="url(#shield-facet-grad)"
              stroke="#E0E7FF"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />

            {/* Diagonal specular glass highlight */}
            <path
              d="M72 24 L36.5 38.2 V67.5 C36.5 76.5 39 85 43.2 92.4 L89 31 L72 24 Z"
              fill="#FFFFFF"
              fillOpacity="0.09"
            />

            {/* Precision neural inspection motif above crisp AI monogram */}
            <path
              d="M55 56 C55 48 61.5 43 72 43 C82.5 43 89 48 89 56 M60 51 L72 46 L84 51 M60 51 L64.5 59 M84 51 L79.5 59 M72 46 V57.5"
              fill="none"
              stroke="#BAE6FD"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="60" cy="51" r="2.5" fill="#FDE68A" />
            <circle cx="84" cy="51" r="2.5" fill="#FDE68A" />
            <circle cx="72" cy="46" r="2.8" fill="#FFFFFF" />
            <circle cx="64.5" cy="59" r="2.2" fill="#93C5FD" />
            <circle cx="79.5" cy="59" r="2.2" fill="#C4B5FD" />

            <text
              x="72"
              y="89"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="24"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
              letterSpacing="1.8"
            >
              AI
            </text>
          </svg>
        </div>

        <p className="mt-2 font-display text-base font-bold tracking-tight text-white">
          {copy.tagline}
        </p>

        {/* Persistent 4-pillar mission bar: DETECT · EXPLAIN · PREVENT + Empower Everyone (R12) */}
        <div
          data-testid="empower-everyone-label"
          className="mt-2 flex flex-col items-center gap-1 text-xs font-semibold tracking-wide"
        >
          <span className="text-[#DBEAFE]">
            {copy.stageDetect} · {copy.stageExplain} · {copy.stagePrevent}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#FEF08A]">
            <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{EMPOWER_EVERYONE_BY_LANG[language]}</span>
          </span>
        </div>

        {/* Live protection / verdict readout (icon + border + text, never color alone) */}
        {(isLoading || verdict) && (
          <div className="mt-3 flex items-center justify-center text-sm font-semibold">
            {isLoading ? (
              <span className="inline-flex items-center gap-2 rounded-lg border border-[#7DD3FC]/60 bg-gradient-to-r from-[#0369A1] to-[#2563EB] px-3 py-1.5 text-white shadow-sm">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#BAE6FD]" aria-hidden="true" />
                <span>{copy.analyzingButton}</span>
              </span>
            ) : verdict === 'Likely scam' ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#FDBA74]/70 bg-gradient-to-r from-[#B91C1C] via-[#C2410C] to-[#B45309] px-3 py-1.5 text-white shadow-sm">
                <ShieldAlert className="h-4 w-4 shrink-0 text-[#FEF08A]" aria-hidden="true" />
                <span>{copy.verdictLabels[verdict]}</span>
              </span>
            ) : verdict === 'Suspicious' ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#FDE68A]/80 bg-gradient-to-r from-[#B45309] to-[#C2410C] px-3 py-1.5 text-white shadow-sm">
                <AlertTriangle className="h-4 w-4 shrink-0 text-[#FEF3C7]" aria-hidden="true" />
                <span>{copy.verdictLabels[verdict]}</span>
              </span>
            ) : verdict === "Can't tell from this content" ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[#C4B5FD] bg-gradient-to-r from-[#312E81] to-[#4C1D95] px-3 py-1.5 text-white">
                <HelpCircle className="h-4 w-4 shrink-0 text-[#DDD6FE]" aria-hidden="true" />
                <span>{copy.verdictLabels[verdict]}</span>
              </span>
            ) : verdict === 'No strong warning signs' ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#93C5FD]/70 bg-gradient-to-r from-[#1D4ED8] to-[#4F46E5] px-3 py-1.5 text-white">
                <Info className="h-4 w-4 shrink-0 text-[#DBEAFE]" aria-hidden="true" />
                <span>{copy.verdictLabels[verdict]}</span>
              </span>
            ) : null}
          </div>
        )}

        <p className="mt-2.5 text-xs leading-relaxed text-[#D3E2FF]">
          {copy.shieldSafeNote}
        </p>
      </div>

      {/* Bottom: 5 Monitored Scam Categories (integrated frosted rows that light up semantically) */}
      <div className="relative z-10 mt-5 border-t border-white/15 pt-4">
        <p className="text-xs font-semibold text-[#C7D9FF]">
          {copy.shieldThreatsLabel}
        </p>
        <ul className="mt-2.5 space-y-1.5">
          {MONITORED_THREATS.map(({ category, icon }) => {
            const matched = activeCategory === category;
            const rowStyle =
              matched && isHighRisk
                ? 'border-[#FDBA74]/80 bg-gradient-to-r from-[#B91C1C] via-[#C2410C] to-[#B45309] text-white font-semibold shadow-sm'
                : matched && isCaution
                  ? 'border-[#FDE68A]/80 bg-gradient-to-r from-[#B45309] to-[#C2410C] text-white font-semibold shadow-sm'
                  : matched
                    ? 'border-[#93C5FD]/80 bg-gradient-to-r from-[#1D4ED8] to-[#4F46E5] text-white font-semibold shadow-sm'
                    : 'border-white/15 bg-white/10 text-[#EAF1FF]';

            return (
              <li
                key={category}
                className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-sm transition-colors ${rowStyle}`}
              >
                <span className="inline-flex min-w-0 items-center gap-2.5">
                  <span
                    className={
                      matched
                        ? 'text-white'
                        : 'text-[#93C5FD]'
                    }
                  >
                    {threatIcon(icon)}
                  </span>
                  <span className="truncate">{copy.categoryLabels[category]}</span>
                </span>
                {matched ? (
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold">
                    {isHighRisk ? (
                      <ShieldAlert className="h-4 w-4 text-[#FEF08A]" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-[#FEF3C7]" aria-hidden="true" />
                    )}
                  </span>
                ) : (
                  <span
                    className="font-mono text-xs text-white/45"
                    aria-hidden="true"
                  >
                    —
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}
