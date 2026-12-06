import type { LanguageCode } from '../../shared/types.ts';
import { getExtraCopy, type UiStrings } from '../../shared/i18n.ts';

interface HowItWorksSectionProps {
  copy: UiStrings;
  language: LanguageCode;
}

const STEP_THEMES = [
  {
    card: 'border-[#A6C7EE] bg-gradient-to-br from-[#E4F0FE] via-[#F0F6FF] to-white',
    badge: 'bg-gradient-to-r from-[#0284C7] to-[#1D4ED8] text-white',
  },
  {
    card: 'border-[#B9C5E6] bg-gradient-to-br from-[#E9EEFA] via-[#F2F5FC] to-white',
    badge: 'bg-gradient-to-r from-[#1E3A8A] to-[#4338CA] text-white',
  },
  {
    card: 'border-[#E9CFA0] bg-gradient-to-br from-[#FFF7E6] via-[#FFFBF0] to-white',
    badge: 'bg-gradient-to-r from-[#92400E] to-[#C2410C] text-white',
  },
];

export function HowItWorksSection({ copy, language }: HowItWorksSectionProps) {
  const extra = getExtraCopy(language);

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="scroll-mt-24 rounded-2xl border border-[#B8CBE6] bg-gradient-to-br from-[#E5EEF9] via-[#EEF3FA] to-[#E2ECF8] p-5 shadow-md sm:p-7"
    >
      <h2
        id="how-it-works-heading"
        className="text-xl font-bold text-[#0F172A]"
      >
        {copy.howItWorksHeading}
      </h2>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {copy.howItWorksSteps.map((step, index) => {
          const theme = STEP_THEMES[index % STEP_THEMES.length];
          return (
            <div
              key={step.number}
              className={`rounded-xl border p-4 shadow-2xs sm:p-5 ${theme.card}`}
            >
              <span
                className={`inline-flex h-6 items-center rounded-md px-2 font-mono text-xs font-bold tracking-wider shadow-2xs ${theme.badge}`}
              >
                {step.number}
              </span>
              <h3 className="mt-3 text-base font-bold text-[#0F172A]">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#1E293B]">
                {step.body}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-[#B8CBE6] bg-white/85 px-4 py-3 text-sm leading-relaxed text-[#1E293B]">
        <strong className="font-bold text-[#0F172A]">
          {extra.textOnlyScopeHeading}:
        </strong>{' '}
        {extra.textOnlyScopeBody}
      </div>
    </section>
  );
}
