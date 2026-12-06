import {
  SKIP_TO_CONTENT_BY_LANG,
  type UiStrings,
} from '../../shared/i18n.ts';
import type { LanguageCode } from '../../shared/types.ts';

interface HeaderProps {
  copy: UiStrings;
  language: LanguageCode;
  onNewCheck: () => void;
}

export function Header({ copy, language, onNewCheck }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/15 bg-gradient-to-r from-[#07122E]/96 via-[#0F2459]/96 to-[#133273]/96 text-white shadow-md backdrop-blur-md">
      <a
        href="#check-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-lg focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#0F172A] focus:shadow-lg"
      >
        {SKIP_TO_CONTENT_BY_LANG[language]}
      </a>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-8 sm:px-6 sm:py-3">
        {/* Zone 1: Single-line brand wordmark with luminous AI Shield mark */}
        <a
          href="#check-content"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap font-display text-base font-bold tracking-tight text-white sm:gap-2.5 sm:text-lg"
        >
          <svg
            viewBox="0 0 32 32"
            className="h-7 w-7 shrink-0 drop-shadow-sm sm:h-8 sm:w-8"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="hdr-shield-mark" x1="8%" y1="5%" x2="92%" y2="95%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="55%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
            <path
              d="M16 2.5 L27.5 7 V15.2 C27.5 22 22.6 27.4 16 29.5 C9.4 27.4 4.5 22 4.5 15.2 V7 L16 2.5 Z"
              fill="url(#hdr-shield-mark)"
              stroke="#E0F2FE"
              strokeOpacity="0.65"
              strokeWidth="1"
            />
            <path
              d="M11.6 16.3 L14.7 19.4 L20.8 13"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{copy.appName}</span>
        </a>

        {/* Zone 2: Clean single-line typography navigation links */}
        <nav
          aria-label={copy.appName}
          className="hidden items-center gap-7 text-sm font-medium text-[#DBE7FF] md:flex"
        >
          <a
            href="#check-content"
            className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap py-2 transition-colors hover:text-white hover:underline underline-offset-4"
          >
            {copy.navCheck}
          </a>
          <a
            href="#sample-examples"
            className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap py-2 transition-colors hover:text-white hover:underline underline-offset-4"
          >
            {copy.navSamples}
          </a>
          <a
            href="#how-it-works"
            className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap py-2 transition-colors hover:text-white hover:underline underline-offset-4"
          >
            {copy.navHowItWorks}
          </a>
        </nav>

        {/* Zone 3: Coordinated translucent header action */}
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            onClick={onNewCheck}
            className="min-h-[44px] shrink-0 whitespace-nowrap rounded-xl border border-white/25 bg-white/12 px-3 py-2 text-xs font-semibold text-white transition-colors hover:border-white/45 hover:bg-white/20 sm:px-4 sm:text-sm"
          >
            {copy.newCheckBtn}
          </button>
        </div>
      </div>
    </header>
  );
}
