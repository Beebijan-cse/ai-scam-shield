import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  ALL_SAMPLE_CASES,
  LABEL_SAMPLE_CASES,
  SAMPLE_CASES,
  STAGE1_SAMPLE_CASES,
  UI_SAMPLE_CASES,
} from '../shared/samples.ts';
import {
  COVERAGE_MAP_SPEC,
  DROPPED_CANDIDATE_LABELS,
  matchScamTypeLabels,
  PASSED_SCAM_TYPE_LABEL_IDS,
} from '../shared/scamLabels.ts';
import {
  applyAiGuardrails,
  buildRuleOnlyResponse,
} from '../shared/scoring.ts';
import { getLabelsCoverageCopy } from '../shared/i18n.ts';
import {
  SUPPORTED_LANGUAGE_CODES,
  type InputMode,
  type RawAiAssessment,
  type ScamTypeLabelId,
} from '../shared/types.ts';

interface LabelFixture {
  mode: InputMode;
  content: string;
  websiteUrl?: string;
  emailSender?: string;
  emailSubject?: string;
}

const TRUE_POSITIVE_FIXTURES: Record<ScamTypeLabelId, LabelFixture> = {
  delivery_parcel: {
    mode: 'message',
    content:
      'Fictional Courier Notice: Your parcel #000819 is on hold due to an incomplete address and will be returned within 2 hours. Pay a ₹25 redelivery processing fee at hxxp://indiapost-parcel-track.example.xyz/redelivery to confirm delivery today.',
  },
  job_task: {
    mode: 'message',
    content:
      'Fictional Task Offer: Earn ₹4,000/day with easy home tasks — just like and earn on demo videos. Pay a ₹650 registration fee to UPI jobs.demo@fakeupi within 30 minutes to activate your account.',
  },
  loan_credit: {
    mode: 'message',
    content:
      'Fictional Loan Alert: Pre-approved instant loan of ₹2,00,000 from QuickCash Demo Finance! Pay a ₹1,200 processing fee today and install InstantLoanApp_2026.apk to receive funds within 1 hour.',
  },
  investment_crypto_trading: {
    mode: 'message',
    content:
      'Fictional Trading Tip: Join our private VIP crypto trading insider group for guaranteed daily returns of 12%! Transfer ₹10,000 to UPI vip.crypto@fakeupi within 2 hours and do not inform anyone about this signal.',
  },
  upi_payment_request: {
    mode: 'message',
    content:
      'Fictional Alert: Your excess bill refund of ₹3,200 from DemoMart is ready. To receive the refund money within 20 minutes, approve the UPI collect request from demo.refund@fakeupi and enter your UPI PIN to credit your account.',
  },
  impersonation: {
    mode: 'message',
    content:
      'Fictional Message: Hi Mom, this is my new number because my phone is broken. I am stuck in a hospital emergency and need ₹8,500 within 30 minutes — please send money to UPI helper.demo@fakeupi right now.',
  },
  account_block_kyc: {
    mode: 'message',
    content:
      'Dear Customer, your SBI Bank KYC expires in 2 hours and your account will be blocked today. Update now at hxxps://sbi-kyc-verify.example.invalid and reply with the 6-digit OTP sent to +91 90000 00001.',
  },
  tech_support_remote_access: {
    mode: 'message',
    content:
      'Fictional Tech Support Desk: Urgent notice — virus detected on your phone! Install AnyDesk remote support app within 15 minutes and share the 6-digit OTP so our engineer can secure your device.',
  },
  utility_bill_disconnection: {
    mode: 'message',
    content:
      'Fictional Power Notice: Final notice — your electricity will be disconnected tonight within 2 hours because your utility bill update failed. Install QuickSupport or pay via UPI power.bill@fakeupi immediately.',
  },
  government_tax_refund: {
    mode: 'email',
    emailSender: 'Income Tax Refund Desk <fictional.taxrefund.demo@gmail.com>',
    emailSubject: 'Final Notice - Immediate Tax Refund Verification',
    content:
      'Dear Taxpayer, this is a final notice from the Income Tax Refund Desk. Your tax refund is on hold and expires today. Download and install RefundForm_2026.apk or reply with your PAN and bank account details immediately.',
  },
  marketplace_rental_advance: {
    mode: 'message',
    content:
      'Fictional Listing: 2BHK flat for rent near Demo Park. Pay a ₹3,000 refundable verification fee to UPI rent.demo@fakeupi within 2 hours to unlock the gate pass before another tenant books it.',
  },
};

const FALSE_POSITIVE_FIXTURES: Record<ScamTypeLabelId, LabelFixture> = {
  delivery_parcel: {
    mode: 'message',
    content:
      'Hi Priya, this is a reminder for your scheduled courier drop-off from DemoExpress between 2 PM and 5 PM tomorrow. No reply is required and no payment is needed.',
  },
  job_task: {
    mode: 'email',
    emailSender: 'Campus Recruiting <careers@demotech-example.invalid>',
    emailSubject: 'Interview Schedule — Software Engineering Intern',
    content:
      'Hi Rahul, thank you for applying for the Software Engineering Intern role at DemoTech Solutions. Your technical interview is scheduled for Thursday at 11:00 AM. Please check the calendar invite sent earlier.',
  },
  loan_credit: {
    mode: 'message',
    content:
      'Your monthly credit card e-statement for DemoBank card ending 4412 is ready to view inside the official DemoBank app. No reply is required.',
  },
  investment_crypto_trading: {
    mode: 'email',
    emailSender: 'Weekly Digest <newsletter@demowealth-example.invalid>',
    emailSubject: 'Weekly Market Newsletter — Quarterly Earnings Summary',
    content:
      'Welcome to our weekly investment newsletter. Equity indices ended mixed this week following quarterly corporate earnings and central bank minutes. Market investments carry risk and past performance is not indicative of future results.',
  },
  upi_payment_request: {
    mode: 'message',
    content:
      'Receipt: Paid ₹450 to Asha Groceries via UPI on 05 Dec. Reference ID 827162541092. No further action or reply is required.',
  },
  impersonation: {
    mode: 'message',
    content:
      'Hi Mom, I reached the college hostel safely after the evening train arrived. I will call you tonight around 8 PM after dinner with my friends.',
  },
  account_block_kyc: {
    mode: 'message',
    content:
      'DemoBank monthly account statement for savings account ending 7890 has been generated. View it anytime inside your official DemoBank mobile app. No reply is required.',
  },
  tech_support_remote_access: {
    mode: 'email',
    emailSender: 'Campus IT Desk <helpdesk@college-example.invalid>',
    emailSubject: 'Ticket #44102 Closed — Printer Driver Update',
    content:
      'Hello Ananya, your campus IT helpdesk ticket #44102 regarding the lab printer driver update has been marked resolved. No reply is required.',
  },
  utility_bill_disconnection: {
    mode: 'message',
    content:
      'Reminder for your monthly DemoPower electricity bill for consumer number 88120: your statement is available on the official municipal portal with normal due date 25 May. No reply is required.',
  },
  government_tax_refund: {
    mode: 'message',
    content:
      'Informational reminder for your records: your annual income tax return acknowledgement is available to view when you sign in directly on the official e-filing portal. No reply is required.',
  },
  marketplace_rental_advance: {
    mode: 'message',
    content:
      'Hi Vikram, thank you for your inquiry about the 2BHK apartment on Maple Street. You are welcome to visit the flat in person on Saturday at 10 AM and meet the owner directly. No advance payment is needed before viewing.',
  },
};

test('Labels Stage 1: every passed label fires on its true-positive fixture with >=2 signals and verified verbatim quotes', () => {
  assert.equal(PASSED_SCAM_TYPE_LABEL_IDS.length, 11);

  for (const labelId of PASSED_SCAM_TYPE_LABEL_IDS) {
    const fx = TRUE_POSITIVE_FIXTURES[labelId];
    assert.ok(fx, `Missing true-positive fixture for ${labelId}`);
    const { response } = buildRuleOnlyResponse(
      {
        mode: fx.mode,
        content: fx.content,
        websiteUrl: fx.websiteUrl,
        emailSender: fx.emailSender,
        emailSubject: fx.emailSubject,
        language: 'en',
      },
      'unavailable',
    );

    assert.ok(
      response.detect.verdict === 'Likely scam' ||
        response.detect.verdict === 'Suspicious',
      `Expected Likely scam or Suspicious for ${labelId}, got ${response.detect.verdict}`,
    );

    const matched = response.detect.scamTypeLabels?.find(
      (l) => l.id === labelId,
    );
    assert.ok(
      matched,
      `Expected label ${labelId} to match; got ${JSON.stringify(
        response.detect.scamTypeLabels?.map((l) => l.id),
      )}`,
    );
    assert.ok(
      matched.signalCount >= 2,
      `Expected >=2 distinct signals for ${labelId}, got ${matched.signalCount}`,
    );
    assert.ok(
      matched.matchedQuotes.length >= 1,
      `Expected verbatim quotes for ${labelId}`,
    );

    const sources = [
      fx.content,
      fx.websiteUrl ?? '',
      fx.emailSender ?? '',
      fx.emailSubject ?? '',
    ];
    for (const q of matched.matchedQuotes) {
      assert.ok(
        sources.some((s) => s.includes(q)),
        `Label ${labelId} quote "${q}" must appear verbatim in user-supplied input`,
      );
    }
  }
});

test('Labels Stage 1: zero labels fire on legitimate fixtures, ambiguous fixtures, clean unknown URLs, or single-signal content', () => {
  // 1. Legitimate false-positive fixture for every passed label
  for (const labelId of PASSED_SCAM_TYPE_LABEL_IDS) {
    const fx = FALSE_POSITIVE_FIXTURES[labelId];
    assert.ok(fx, `Missing false-positive fixture for ${labelId}`);
    const { response } = buildRuleOnlyResponse(
      {
        mode: fx.mode,
        content: fx.content,
        websiteUrl: fx.websiteUrl,
        emailSender: fx.emailSender,
        emailSubject: fx.emailSubject,
        language: 'en',
      },
      'unavailable',
    );
    assert.ok(
      response.detect.verdict === 'No strong warning signs' ||
        response.detect.verdict === "Can't tell from this content",
      `Legitimate fixture for ${labelId} must not be flagged scam/suspicious; got ${response.detect.verdict} (${response.detect.ruleScore}/100)`,
    );
    assert.deepEqual(
      response.detect.scamTypeLabels,
      [],
      `Legitimate fixture for ${labelId} must produce 0 scam-type labels`,
    );
  }

  // 2. Existing legitimate and ambiguous samples
  const legitSample = SAMPLE_CASES.find((s) => s.id === 'sample-legitimate')!;
  const legitRes = buildRuleOnlyResponse(
    { mode: legitSample.mode, content: legitSample.content, language: 'en' },
    'unavailable',
  ).response;
  assert.equal(legitRes.detect.verdict, 'No strong warning signs');
  assert.deepEqual(legitRes.detect.scamTypeLabels, []);

  const ambigSample = SAMPLE_CASES.find((s) => s.id === 'sample-ambiguous')!;
  const ambigRes = buildRuleOnlyResponse(
    { mode: ambigSample.mode, content: ambigSample.content, language: 'en' },
    'unavailable',
  ).response;
  assert.equal(ambigRes.detect.verdict, "Can't tell from this content");
  assert.deepEqual(ambigRes.detect.scamTypeLabels, []);

  // 3. Unknown clean-looking URL in Link Check ("Can't tell from this content")
  const cleanUrlRes = buildRuleOnlyResponse(
    {
      mode: 'link',
      content: 'https://community-library-demo.example.org/schedule',
      language: 'en',
    },
    'unavailable',
  ).response;
  assert.equal(cleanUrlRes.detect.verdict, "Can't tell from this content");
  assert.deepEqual(cleanUrlRes.detect.scamTypeLabels, []);

  // 4. Suspicious lone shortened link (only 1 signal, no scam-type context) -> 0 labels
  const loneShortener = buildRuleOnlyResponse(
    { mode: 'link', content: 'https://bit.ly/3xDemoLink', language: 'en' },
    'unavailable',
  ).response;
  assert.equal(loneShortener.detect.verdict, 'Suspicious');
  assert.deepEqual(loneShortener.detect.scamTypeLabels, []);

  // 5. Direct matcher guard: returns [] for non-scam verdicts even if passed arbitrary inputs
  const forcedNonScam = matchScamTypeLabels({
    mode: 'message',
    language: 'en',
    verdict: "Can't tell from this content",
    originalContent: TRUE_POSITIVE_FIXTURES.job_task.content,
    ruleFindings: [],
  });
  assert.deepEqual(forcedNonScam, []);
});

test('Labels Stage 1: labels never alter score, verdict, confidence, or primary category, and AI cannot add or remove labels', () => {
  // Case A: Phishing / KYC sample where AI tries to downgrade
  const phish = SAMPLE_CASES.find((s) => s.id === 'sample-phishing')!;
  const { response: basePhish, masking: phishMask } = buildRuleOnlyResponse(
    { mode: phish.mode, content: phish.content, language: 'en' },
    'unavailable',
  );
  assert.ok(
    (basePhish.detect.scamTypeLabels?.length ?? 0) >= 1,
    'Expected phishing sample to match deterministic label(s)',
  );
  // Primary category stays one of the 5 official categories
  assert.equal(basePhish.detect.category, 'Phishing Message');
  // Score equals sum of ruleFindings only (labels add 0 points)
  const rulePointSum = basePhish.explain.ruleFindings.reduce(
    (sum, r) => sum + r.points,
    0,
  );
  assert.equal(basePhish.detect.rawRuleScore, rulePointSum);
  assert.equal(basePhish.detect.ruleScore, Math.min(100, rulePointSum));

  const aiDowngrade: RawAiAssessment = {
    category: 'No Clear Scam Pattern',
    intentSummary: 'Looks safe.',
    aiVerdict: 'No strong warning signs',
    disagreesWithRules: true,
    disagreementNote: 'Disagree.',
    aiFindings: [],
    saferDecision: 'Proceed.',
    actionSteps: ['Ignore.', 'Continue.'],
    spotNextTimeTip: 'Check.',
  };
  const mergedPhish = applyAiGuardrails(basePhish, phishMask, aiDowngrade);
  assert.equal(mergedPhish.detect.ruleScore, basePhish.detect.ruleScore);
  assert.equal(mergedPhish.detect.verdict, basePhish.detect.verdict);
  assert.equal(mergedPhish.detect.category, basePhish.detect.category);
  assert.deepEqual(
    mergedPhish.detect.scamTypeLabels,
    basePhish.detect.scamTypeLabels,
  );

  // Case B: Ambiguous note where AI escalates -> AI still CANNOT add any scamTypeLabel
  const ambig = SAMPLE_CASES.find((s) => s.id === 'sample-ambiguous')!;
  const { response: baseAmbig, masking: ambigMask } = buildRuleOnlyResponse(
    { mode: ambig.mode, content: ambig.content, language: 'en' },
    'unavailable',
  );
  const aiEscalate: RawAiAssessment = {
    category: 'Phishing Message',
    intentSummary: 'Possible parcel scam.',
    aiVerdict: 'Suspicious',
    raiseVerdictReason: 'Unverified balance due.',
    raiseVerdictQuote: 'pending balance of ₹650 is due',
    disagreesWithRules: false,
    aiFindings: [
      {
        title: 'Unverified parcel balance',
        quote: 'pending balance of ₹650 is due',
        tactic: 'Unusual Payment Request',
        explanation: 'Verify directly in your shopping app.',
      },
    ],
    saferDecision: 'Verify in your official app.',
    actionSteps: ['Check your order history.', 'Do not pay unknown senders.'],
    spotNextTimeTip: 'Verify delivery requests in the official app.',
  };
  const mergedAmbig = applyAiGuardrails(baseAmbig, ambigMask, aiEscalate);
  assert.equal(mergedAmbig.detect.ruleScore, 0);
  assert.deepEqual(mergedAmbig.detect.scamTypeLabels, []);
});

test('Labels Stage 1: catastrophic backtracking guard stays fast (<100ms) on 4,000-char adversarial input', () => {
  const adversarial = `${'instant loan parcel crypto trading upi pin electricity bill flat for rent income tax '.repeat(50)}end`.slice(
    0,
    4000,
  );
  const t0 = performance.now();
  buildRuleOnlyResponse(
    { mode: 'message', content: adversarial, language: 'en' },
    'unavailable',
  );
  const elapsedMs = performance.now() - t0;
  assert.ok(
    elapsedMs < 100,
    `Expected linear-time label + rule evaluation (<100ms), took ${elapsedMs.toFixed(1)}ms`,
  );
});

test('Coverage Map Honesty Gate: every "Checked by tested rules" card has real backing rules AND executed true/false-positive tests; no unbuilt capabilities claimed', () => {
  const rulesSource = fs.readFileSync(
    path.resolve(process.cwd(), 'shared/rules.ts'),
    'utf8',
  );
  const copySource = fs.readFileSync(
    path.resolve(process.cwd(), 'shared/locales/labelsCoverageCopy.ts'),
    'utf8',
  );

  // 1. Every "checked_by_rules" card must have real ruleIds in shared/rules.ts and, for labels, passing fixtures
  const checkedCards = COVERAGE_MAP_SPEC.filter(
    (c) => c.status === 'checked_by_rules',
  );
  assert.equal(
    checkedCards.length,
    5 + PASSED_SCAM_TYPE_LABEL_IDS.length,
    'Expected 5 official categories + 11 passed scam-type labels',
  );

  for (const card of checkedCards) {
    assert.ok(
      card.backingRuleIds.length > 0,
      `Coverage card ${card.id} claims checked_by_rules without backingRuleIds`,
    );
    for (const ruleId of card.backingRuleIds) {
      assert.ok(
        rulesSource.includes(`'${ruleId}'`),
        `Coverage card ${card.id} references unknown ruleId "${ruleId}" not present in shared/rules.ts`,
      );
    }
    if (card.group === 'label') {
      assert.ok(card.labelId, `Label card ${card.id} missing labelId`);
      assert.ok(
        PASSED_SCAM_TYPE_LABEL_IDS.includes(card.labelId),
        `Label card ${card.id} must be in PASSED_SCAM_TYPE_LABEL_IDS`,
      );
      assert.ok(
        Boolean(TRUE_POSITIVE_FIXTURES[card.labelId]),
        `Label card ${card.id} has no true-positive test fixture`,
      );
      assert.ok(
        Boolean(FALSE_POSITIVE_FIXTURES[card.labelId]),
        `Label card ${card.id} has no false-positive test fixture`,
      );
    }
  }

  // 2. Dropped candidate (Charity / Donation Scam) must be ai_assisted, NEVER checked_by_rules
  assert.equal(DROPPED_CANDIDATE_LABELS.length, 1);
  assert.equal(DROPPED_CANDIDATE_LABELS[0].id, 'charity_donation');
  const charityCard = COVERAGE_MAP_SPEC.find(
    (c) => c.aiAssistedId === 'charity_donation',
  );
  assert.ok(charityCard && charityCard.status === 'ai_assisted');

  // 3. The five unsupported capabilities were removed from the in-app Coverage Map and documented in README Scope and Limitations
  const notCoveredCards = COVERAGE_MAP_SPEC.filter(
    (c) => c.status === 'not_covered' || c.group === 'not_covered',
  );
  assert.equal(notCoveredCards.length, 0);
  const readmeSource = fs.readFileSync(
    path.resolve(process.cwd(), 'README.md'),
    'utf8',
  );
  for (const heading of [
    'QR Code Scanning',
    'Screenshot / Image Analysis',
    'Voice / Call Analysis',
    'Phone-Number Reputation',
    'Live Website Reputation',
  ]) {
    assert.ok(
      readmeSource.includes(heading),
      `README.md Scope and Limitations must document "${heading}"`,
    );
  }

  // 4. Honesty check: no hype words ("unique", "first", "best") in new copy
  assert.equal(
    /\b(?:unique|first|best)\b/i.test(copySource),
    false,
    'New Stage 1 copy must never use the words "unique", "first", or "best"',
  );
});

test('Labels Stage 1 Localization & 4 Fictional UI Samples: en/hi/te localized, 10 other languages visibly "Shown in English", existing sample arrays untouched', () => {
  // Existing arrays strictly unchanged
  assert.equal(SAMPLE_CASES.length, 10);
  assert.equal(STAGE1_SAMPLE_CASES.length, 2);
  assert.equal(ALL_SAMPLE_CASES.length, 12);
  assert.equal(LABEL_SAMPLE_CASES.length, 4);
  assert.equal(UI_SAMPLE_CASES.length, 16);

  // Every new UI sample is fictional, has no clickable http/https URL, and sums cleanly
  for (const s of LABEL_SAMPLE_CASES) {
    assert.ok(/fictional/i.test(s.label) && /fictional/i.test(s.expectedNote));
    assert.equal(/https?:\/\//i.test(s.content), false);
    const { response } = buildRuleOnlyResponse(
      { mode: s.mode, content: s.content, language: 'en' },
      'unavailable',
    );
    const sum = response.explain.ruleFindings.reduce(
      (acc, r) => acc + r.points,
      0,
    );
    assert.equal(response.detect.rawRuleScore, sum);
    assert.equal(response.detect.ruleScore, Math.min(100, sum));
    assert.ok((response.detect.scamTypeLabels?.length ?? 0) >= 1);
  }

  // English, Hindi, Telugu localization
  const en = getLabelsCoverageCopy('en');
  const hi = getLabelsCoverageCopy('hi');
  const te = getLabelsCoverageCopy('te');
  assert.equal(en.shownInEnglish, false);
  assert.equal(hi.shownInEnglish, false);
  assert.equal(te.shownInEnglish, false);
  assert.equal(
    en.copy.coverageHonestLine,
    'No tool catches every scam. Treat results as guidance, not a guarantee.',
  );
  assert.ok(/[\u0900-\u097F]/.test(hi.copy.coverageHeading));
  assert.ok(/[\u0900-\u097F]/.test(hi.copy.coverageHonestLine));
  assert.ok(/[\u0C00-\u0C7F]/.test(te.copy.coverageHeading));
  assert.ok(/[\u0C00-\u0C7F]/.test(te.copy.coverageHonestLine));

  for (const id of PASSED_SCAM_TYPE_LABEL_IDS) {
    assert.ok(en.copy.scamTypeLabels[id].name.length > 3);
    assert.ok(/[\u0900-\u097F]/.test(hi.copy.scamTypeLabels[id].name));
    assert.ok(/[\u0C00-\u0C7F]/.test(te.copy.scamTypeLabels[id].name));
  }

  // Other 10 languages visibly marked "Shown in English"
  for (const lang of SUPPORTED_LANGUAGE_CODES) {
    if (lang === 'en' || lang === 'hi' || lang === 'te') continue;
    const bundle = getLabelsCoverageCopy(lang);
    assert.equal(bundle.shownInEnglish, true);
    assert.equal(bundle.shownInEnglishLabel, 'Shown in English');
    assert.equal(bundle.copy.coverageHeading, en.copy.coverageHeading);

    const { response } = buildRuleOnlyResponse(
      {
        mode: 'message',
        content: TRUE_POSITIVE_FIXTURES.job_task.content,
        language: lang,
      },
      'unavailable',
    );
    assert.ok((response.detect.scamTypeLabels?.length ?? 0) >= 1);
    assert.ok(
      response.detect.scamTypeLabels!.every((l) => l.shownInEnglish === true),
    );
  }
});
