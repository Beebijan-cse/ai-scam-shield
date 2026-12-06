import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_SAMPLE_CASES,
  SAMPLE_CASES,
  STAGE1_SAMPLE_CASES,
} from '../shared/samples.ts';
import {
  applyAiGuardrails,
  buildRuleOnlyResponse,
} from '../shared/scoring.ts';
import { getStage1Copy } from '../shared/i18n.ts';
import {
  SUPPORTED_LANGUAGE_CODES,
  type RawAiAssessment,
} from '../shared/types.ts';

function getAnySample(id: string) {
  const found = ALL_SAMPLE_CASES.find((s) => s.id === id);
  assert.ok(found, `Expected sample ${id}`);
  return found;
}

test('Stage 1 Playbooks: each of the 6 playbooks matches its own sample with >=2 verified verbatim quotes', () => {
  const cases: Array<{
    playbookId: string;
    mode: 'message' | 'link' | 'website' | 'email';
    content: string;
    websiteUrl?: string;
  }> = [
    {
      playbookId: 'refund_pin_trap',
      mode: 'message',
      content: getAnySample('sample-refund-pin-trap').content,
    },
    {
      playbookId: 'kyc_account_block',
      mode: 'message',
      content: getAnySample('sample-phishing').content,
    },
    {
      playbookId: 'upfront_fee_offer',
      mode: 'message',
      content: getAnySample('sample-fake-offer').content,
    },
    {
      playbookId: 'authority_fear_secrecy',
      mode: 'message',
      content: getAnySample('sample-social-eng').content,
    },
    {
      playbookId: 'parcel_delivery_fee',
      mode: 'message',
      content: getAnySample('sample-parcel-fee-link').content,
    },
    {
      playbookId: 'family_friend_emergency',
      mode: 'message',
      content:
        'Fictional Message: Hi Mom, this is my new number because my phone is broken. I am stuck in a hospital emergency and need ₹8,500 within 30 minutes — please send money to UPI helper.demo@fakeupi right now.',
    },
  ];

  for (const tc of cases) {
    const { response } = buildRuleOnlyResponse(
      {
        mode: tc.mode,
        content: tc.content,
        websiteUrl: tc.websiteUrl,
        language: 'en',
      },
      'unavailable',
    );
    assert.ok(
      response.detect.verdict === 'Likely scam' ||
        response.detect.verdict === 'Suspicious',
      `Expected Likely scam or Suspicious for ${tc.playbookId}, got ${response.detect.verdict}`,
    );
    const matched = response.explain.playbookMatches?.find(
      (p) => p.id === tc.playbookId,
    );
    assert.ok(
      matched,
      `Expected playbook ${tc.playbookId} to match; got ${JSON.stringify(
        response.explain.playbookMatches?.map((p) => p.id),
      )}`,
    );
    assert.ok(
      matched.signalCount >= 2,
      `Expected >=2 matched signals for ${tc.playbookId}`,
    );
    assert.ok(
      matched.matchedQuotes.length >= 1,
      `Expected verified verbatim quotes for ${tc.playbookId}`,
    );
    for (const q of matched.matchedQuotes) {
      assert.ok(
        tc.content.includes(q) || (tc.websiteUrl?.includes(q) ?? false),
        `Playbook quote "${q}" must appear verbatim in user-supplied input`,
      );
    }
    assert.ok(
      matched.whatUsuallyComesNext.length >= 2 &&
        matched.whatUsuallyComesNext.length <= 3,
      `Expected 2-3 next steps for ${tc.playbookId}`,
    );
    assert.ok(matched.safeStopPoint.length > 15);
  }
});

test('Stage 1 Playbooks: never match on legitimate, ambiguous, clean unknown URL, or single-signal content', () => {
  // 1. Legitimate sample ("No strong warning signs")
  const legitSample = getAnySample('sample-legitimate');
  const legitRes = buildRuleOnlyResponse(
    { mode: legitSample.mode, content: legitSample.content, language: 'en' },
    'unavailable',
  ).response;
  assert.equal(legitRes.detect.verdict, 'No strong warning signs');
  assert.deepEqual(legitRes.explain.playbookMatches, []);

  // 2. Ambiguous sample ("Can't tell from this content")
  const ambigSample = getAnySample('sample-ambiguous');
  const ambigRes = buildRuleOnlyResponse(
    { mode: ambigSample.mode, content: ambigSample.content, language: 'en' },
    'unavailable',
  ).response;
  assert.equal(ambigRes.detect.verdict, "Can't tell from this content");
  assert.deepEqual(ambigRes.explain.playbookMatches, []);

  // 3. Unknown clean-looking URL in Link Check ("Can't tell from this content")
  const cleanUrlRes = buildRuleOnlyResponse(
    {
      mode: 'link',
      content: 'https://neighborhood-library.example.org/events',
      language: 'en',
    },
    'unavailable',
  ).response;
  assert.equal(cleanUrlRes.detect.verdict, "Can't tell from this content");
  assert.deepEqual(cleanUrlRes.explain.playbookMatches, []);

  // 4. Suspicious message with only 1 rule signal (e.g. a lone shortened link without parcel/KYC/fee context) -> 0 playbooks
  const singleSignalRes = buildRuleOnlyResponse(
    {
      mode: 'link',
      content: 'https://bit.ly/3xDemoLink',
      language: 'en',
    },
    'unavailable',
  ).response;
  assert.equal(singleSignalRes.detect.verdict, 'Suspicious');
  assert.deepEqual(singleSignalRes.explain.playbookMatches, []);
});

test('Stage 1 Playbooks & Score: AI output cannot change playbook matches or rule score', () => {
  // Case A: Phishing sample where AI tries to downgrade and alter findings
  const phish = getAnySample('sample-phishing');
  const { response: basePhish, masking: phishMasking } = buildRuleOnlyResponse(
    { mode: phish.mode, content: phish.content, language: 'en' },
    'unavailable',
  );
  const aiAttemptDowngrade: RawAiAssessment = {
    category: 'No Clear Scam Pattern',
    intentSummary: 'Looks harmless.',
    aiVerdict: 'No strong warning signs',
    disagreesWithRules: true,
    disagreementNote: 'Disagree.',
    aiFindings: [],
    saferDecision: 'Ignore warning.',
    actionSteps: ['Wait and see.', 'Continue normally.'],
    spotNextTimeTip: 'Check carefully.',
  };
  const mergedPhish = applyAiGuardrails(
    basePhish,
    phishMasking,
    aiAttemptDowngrade,
  );
  assert.equal(mergedPhish.detect.ruleScore, basePhish.detect.ruleScore);
  assert.deepEqual(
    mergedPhish.explain.playbookMatches,
    basePhish.explain.playbookMatches,
  );

  // Case B: Ambiguous delivery note where AI tries to escalate -> playbooks must STILL stay empty
  const ambig = getAnySample('sample-ambiguous');
  const { response: baseAmbig, masking: ambigMasking } = buildRuleOnlyResponse(
    { mode: ambig.mode, content: ambig.content, language: 'en' },
    'unavailable',
  );
  const aiAttemptEscalate: RawAiAssessment = {
    category: 'Phishing Message',
    intentSummary: 'Possible unverified parcel payment ask.',
    aiVerdict: 'Suspicious',
    raiseVerdictReason: 'Unexpected balance due.',
    raiseVerdictQuote: 'pending balance of ₹650 is due',
    disagreesWithRules: false,
    aiFindings: [
      {
        title: 'Unexpected balance due',
        quote: 'pending balance of ₹650 is due',
        tactic: 'Unusual Payment Request',
        explanation: 'Verify order details independently.',
      },
    ],
    saferDecision: 'Verify in your shopping app first.',
    actionSteps: ['Verify the order directly in your shopping app.', 'Do not pay until confirmed.'],
    spotNextTimeTip: 'Check orders directly in the app you ordered from.',
  };
  const mergedAmbig = applyAiGuardrails(
    baseAmbig,
    ambigMasking,
    aiAttemptEscalate,
  );
  assert.equal(mergedAmbig.detect.ruleScore, 0);
  assert.deepEqual(mergedAmbig.explain.playbookMatches, []);

  // Case C: Refund PIN trap where AI returns a paraphrased ruleExplanation -> plain PIN explanation must stay intact
  const refundSample = getAnySample('sample-refund-pin-trap');
  const { response: baseRefund, masking: refundMasking } =
    buildRuleOnlyResponse(
      { mode: refundSample.mode, content: refundSample.content, language: 'en' },
      'unavailable',
    );
  const aiParaphrase: RawAiAssessment = {
    category: 'Fake Offer / Prize Scam',
    intentSummary: 'Attempts to trick the user into approving an outgoing UPI payment.',
    aiVerdict: 'Likely scam',
    disagreesWithRules: false,
    aiFindings: [],
    ruleExplanations: [
      {
        ruleId: 'upi_receive_pin_trap',
        plainExplanation: 'Generic shortened note.',
      },
    ],
    saferDecision: 'Be careful.',
    actionSteps: ['Ignore it.', 'Block sender.'],
    spotNextTimeTip: 'Pause before approving.',
  };
  const mergedRefund = applyAiGuardrails(
    baseRefund,
    refundMasking,
    aiParaphrase,
  );
  const pinAfterAi = mergedRefund.explain.ruleFindings.find(
    (f) => f.ruleId === 'upi_receive_pin_trap',
  );
  assert.ok(pinAfterAi);
  assert.ok(
    /never need to enter a upi pin to receive money/i.test(
      pinAfterAi.explanation,
    ) && /out of your account/i.test(pinAfterAi.explanation),
  );
  assert.deepEqual(
    mergedRefund.explain.playbookMatches,
    baseRefund.explain.playbookMatches,
  );
});

test('Stage 1 Feature B: "Receive money" PIN trap rule fires accurately, adds PIN guidance + India references, and resists false positives & backtracking', () => {
  // 1. Fires on sample-refund-pin-trap with localized plain explanation and PREVENT/Safer Decision guidance
  const refundSample = getAnySample('sample-refund-pin-trap');
  const { response: enRes } = buildRuleOnlyResponse(
    { mode: refundSample.mode, content: refundSample.content, language: 'en' },
    'unavailable',
  );
  const pinFinding = enRes.explain.ruleFindings.find(
    (f) => f.ruleId === 'upi_receive_pin_trap',
  );
  assert.ok(pinFinding, 'Expected upi_receive_pin_trap rule to fire');
  assert.equal(pinFinding.points, 35);
  assert.equal(pinFinding.tactic, 'Unusual Payment Request');
  assert.ok(
    refundSample.content.includes(pinFinding.originalQuote),
    'PIN trap quote must be verbatim in original content',
  );
  assert.ok(
    /never need to enter a upi pin to receive money/i.test(
      pinFinding.explanation,
    ) && /out of your account/i.test(pinFinding.explanation),
    'Explanation must plainly state you never need a UPI PIN to receive money and entering it sends money OUT',
  );
  assert.ok(
    /upi pin/i.test(enRes.detect.saferDecision) &&
      /out of your account/i.test(enRes.detect.saferDecision),
    'Safer Decision must include PIN-trap guidance when the rule fires',
  );
  const stepsJoined = enRes.prevent.steps.join(' ');
  assert.ok(stepsJoined.includes('1930'), 'PREVENT steps must include 1930');
  assert.ok(
    stepsJoined.includes('cybercrime.gov.in'),
    'PREVENT steps must include cybercrime.gov.in as plain text',
  );
  assert.equal(
    /https?:\/\//i.test(stepsJoined),
    false,
    'PREVENT steps must not include clickable URL schemes',
  );

  // 2. Fires on OTP / cashback / prize approval variants too
  const variants = [
    'To claim your ₹5,000 prize cashback, share your OTP and approve the payment request right now.',
    'अपना ₹2,000 रिफंड पाने के लिए अपना UPI PIN डालें और कलेक्ट रिक्वेस्ट मंजूर करें।',
    'మీ ₹2,000 రిఫండ్ పొందడానికి మీ UPI PIN నమోదు చేయండి మరియు కలెక్ట్ అభ్యర్థన ఆమోదించండి.',
  ];
  for (const text of variants) {
    const res = buildRuleOnlyResponse(
      { mode: 'message', content: text, language: 'en' },
      'unavailable',
    ).response;
    assert.ok(
      res.explain.ruleFindings.some((f) => f.ruleId === 'upi_receive_pin_trap'),
      `Expected upi_receive_pin_trap to fire on variant: ${text}`,
    );
  }

  // 3. False-positive tests: legitimate UPI payment confirmations, receipts, and refund status notices MUST NOT trigger
  const legitimateUpiMessages = [
    'Your UPI payment of ₹450 to Asha Groceries was successful on 05 Dec. Reference ID 827162541092. Thank you for using DemoBank.',
    'Receipt: Paid ₹899.00 using UPI for Metro Books order #11402. No further action is required.',
    'Your refund of ₹1,200 from CityMart has been credited to your linked bank account via UPI. Check your bank passbook for details.',
    'UPI AutoPay reminder: Your monthly broadband bill of ₹699 is scheduled for 10 Dec. You can review or cancel anytime in your official banking app.',
    'Safety reminder from DemoBank: You never need to enter your UPI PIN to receive a refund.',
  ];
  for (const legitText of legitimateUpiMessages) {
    const res = buildRuleOnlyResponse(
      { mode: 'message', content: legitText, language: 'en' },
      'unavailable',
    ).response;
    assert.equal(
      res.explain.ruleFindings.some((f) => f.ruleId === 'upi_receive_pin_trap'),
      false,
      `Legitimate UPI message must NOT trigger upi_receive_pin_trap: ${legitText}`,
    );
  }

  // 4. Catastrophic backtracking safety check on 4,000-char adversarial input
  const adversarial = `${'approve your upi collect refund claim credit '.repeat(88)}end`;
  const t0 = performance.now();
  buildRuleOnlyResponse(
    { mode: 'message', content: adversarial.slice(0, 4000), language: 'en' },
    'unavailable',
  );
  const elapsedMs = performance.now() - t0;
  assert.ok(
    elapsedMs < 100,
    `Expected linear-time evaluation (<100ms), took ${elapsedMs.toFixed(1)}ms`,
  );
});

test('Stage 1 Samples & Score Arithmetic: existing 10 samples unchanged + 2 new fictional samples sum accurately', () => {
  assert.equal(SAMPLE_CASES.length, 10);
  assert.equal(STAGE1_SAMPLE_CASES.length, 2);
  assert.equal(ALL_SAMPLE_CASES.length, 12);

  for (const sample of ALL_SAMPLE_CASES) {
    const { response } = buildRuleOnlyResponse(
      {
        mode: sample.mode,
        content: sample.content,
        websiteUrl: sample.websiteUrl,
        emailSender: sample.emailSender,
        emailSubject: sample.emailSubject,
        language: 'en',
      },
      'unavailable',
    );
    const sum = response.explain.ruleFindings.reduce(
      (acc, f) => acc + f.points,
      0,
    );
    assert.equal(response.detect.rawRuleScore, sum);
    assert.equal(response.detect.ruleScore, Math.min(100, sum));
    assert.equal(response.detect.scoreCapped, sum > 100);
  }

  // Verify the 2 new samples use non-working / non-clickable domains and fictional labels
  for (const s of STAGE1_SAMPLE_CASES) {
    assert.ok(/fictional/i.test(s.label) && /fictional/i.test(s.expectedNote));
    assert.equal(/https?:\/\//i.test(s.content), false);
  }
});

test('Stage 1 Localization: new text exists in English, Hindi, and Telugu, and is visibly labeled Shown in English for the other 10 languages', () => {
  // English, Hindi (Devanagari), Telugu (Telugu script)
  const en = getStage1Copy('en');
  const hi = getStage1Copy('hi');
  const te = getStage1Copy('te');
  assert.equal(en.shownInEnglish, false);
  assert.equal(hi.shownInEnglish, false);
  assert.equal(te.shownInEnglish, false);
  assert.ok(/[\u0900-\u097F]/.test(hi.copy.playbookHeading));
  assert.ok(/[\u0900-\u097F]/.test(hi.copy.pinTrapRule.explanation));
  assert.ok(/[\u0C00-\u0C7F]/.test(te.copy.playbookHeading));
  assert.ok(/[\u0C00-\u0C7F]/.test(te.copy.pinTrapRule.explanation));

  // Verify all 6 playbooks exist in en, hi, te
  const playbookIds = [
    'refund_pin_trap',
    'kyc_account_block',
    'upfront_fee_offer',
    'authority_fear_secrecy',
    'parcel_delivery_fee',
    'family_friend_emergency',
  ] as const;
  for (const id of playbookIds) {
    assert.ok(en.copy.playbooks[id].name.length > 5);
    assert.ok(/[\u0900-\u097F]/.test(hi.copy.playbooks[id].name));
    assert.ok(/[\u0C00-\u0C7F]/.test(te.copy.playbooks[id].name));
  }

  // Other 10 languages show English text with visible "Shown in English" label
  const refundSample = getAnySample('sample-refund-pin-trap');
  for (const lang of SUPPORTED_LANGUAGE_CODES) {
    if (lang === 'en' || lang === 'hi' || lang === 'te') continue;
    const bundle = getStage1Copy(lang);
    assert.equal(
      bundle.shownInEnglish,
      true,
      `Expected shownInEnglish=true for ${lang}`,
    );
    assert.equal(bundle.shownInEnglishLabel, 'Shown in English');
    assert.equal(bundle.copy.playbookHeading, en.copy.playbookHeading);

    const { response } = buildRuleOnlyResponse(
      { mode: refundSample.mode, content: refundSample.content, language: lang },
      'unavailable',
    );
    const pinFinding = response.explain.ruleFindings.find(
      (f) => f.ruleId === 'upi_receive_pin_trap',
    );
    assert.ok(pinFinding);
    assert.ok(
      pinFinding.factorName.includes('Shown in English'),
      `Expected Shown in English label on PIN trap factorName for ${lang}`,
    );
    assert.ok(
      response.detect.saferDecision.includes('Shown in English'),
      `Expected Shown in English label on PIN trap saferDecision for ${lang}`,
    );
    assert.ok(
      response.explain.playbookMatches?.every((p) => p.shownInEnglish === true),
      `Expected playbookMatches[].shownInEnglish=true for ${lang}`,
    );
  }
});
