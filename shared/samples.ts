import type { SampleCase } from './types.ts';

/**
 * Ten clearly fictional sample examples covering all 4 input modes
 * (Message Review, Link Check, Website Check, Email Analysis), R4–R8 scam types,
 * Hinglish & Telugu regional scams, a legitimate message, and an ambiguous case.
 * All names, numbers, UPI IDs, and links are strictly fictional and non-clickable.
 */
export const SAMPLE_CASES: SampleCase[] = [
  {
    id: 'sample-phishing',
    label: 'Phishing Message (SMS)',
    shortTag: 'Phishing',
    mode: 'message',
    content:
      'Dear Customer, your SBI Bank KYC expires in 2 hours and your account will be blocked today. Update now at hxxps://sbi-kyc-verify.example.invalid and reply with the 6-digit OTP sent to +91 90000 00001.',
    expectedNote: 'Fake bank KYC alert asking for a link click and OTP.',
    contentLanguage: 'english',
  },
  {
    id: 'sample-hinglish-kyc',
    label: 'Hinglish KYC Alert (WhatsApp)',
    shortTag: 'Hinglish',
    mode: 'message',
    content:
      'Aapka bank khata aaj 2 ghante mein block ho jayega! Turant KYC update karein aur 6-digit OTP 482910 share karein warna account band kar diya jayega.',
    expectedNote: 'Fictional Hinglish WhatsApp scam threatening bank block and asking for OTP.',
    contentLanguage: 'hinglish',
    switchLanguage: 'hi',
  },
  {
    id: 'sample-telugu-sms',
    label: 'Telugu Bank Alert (SMS)',
    shortTag: 'Telugu',
    mode: 'message',
    content:
      'తక్షణ హెచ్చరిక: మీ బ్యాంక్ ఖాతా ఈరోజు బ్లాక్ చేయబడుతుంది. వెంటనే కేవైసీ అప్‌డేట్ చేయండి మరియు మీ 6 అంకెల ఓటీపీ 591204 పంపండి, ఎవరికీ చెప్పకండి.',
    expectedNote: 'Fictional Telugu SMS scam demanding urgent KYC update, OTP, and secrecy.',
    contentLanguage: 'telugu',
    switchLanguage: 'te',
  },
  {
    id: 'sample-url',
    label: 'Fraudulent-Looking Link',
    shortTag: 'Link Check',
    mode: 'link',
    content:
      'http://sbi-online.secure-login-verify.example.xyz/upi-refund?id=8841',
    expectedNote: 'Lookalike brand subdomain, odd .xyz ending, unencrypted http.',
    contentLanguage: 'english',
  },
  {
    id: 'sample-website',
    label: 'Fraudulent Website (URL + Page Text)',
    shortTag: 'Website Check',
    mode: 'website',
    websiteUrl:
      'http://hdfc-kyc-portal.secure-verify.example.xyz/netbanking-login',
    content:
      'HDFC Bank Urgent KYC Verification Portal — Your NetBanking access expires in 2 hours. Enter your Customer ID, Password, Card Number, CVV, and 6-digit OTP below to avoid permanent account suspension.',
    expectedNote: 'Lookalike banking domain paired with credential-harvesting webpage text.',
    contentLanguage: 'english',
  },
  {
    id: 'sample-fake-offer',
    label: 'Fake Offer (WhatsApp)',
    shortTag: 'Fake Offer',
    mode: 'message',
    content:
      'CONGRATULATIONS! You are selected by StarMart Rewards for ₹25,000 Festival Cashback and ₹4,500/day easy home tasks. Pay ₹499 refundable verification fee to UPI claim.bonus@fakebank within 30 minutes to unlock!',
    expectedNote: 'Prize & daily-income bait asking for an upfront verification fee.',
    contentLanguage: 'english',
  },
  {
    id: 'sample-email',
    label: 'Suspicious Email',
    shortTag: 'Suspicious Email',
    mode: 'email',
    emailSender: 'Income Tax Refund Desk <fictional.taxrefund.demo@gmail.com>',
    emailSubject: 'Final Notice - Immediate Tax Refund Verification',
    content:
      'Dear Taxpayer, this is a final notice from the Income Tax Refund Desk. Your refund is on hold and expires today. Download and install RefundForm_2026.apk or reply with your PAN and bank account details immediately.',
    expectedNote: 'Freemail domain impersonating tax office with an .apk lure.',
    contentLanguage: 'english',
  },
  {
    id: 'sample-social-eng',
    label: 'Social-Engineering Attempt',
    shortTag: 'Social Engineering',
    mode: 'message',
    content:
      'Urgent notice from National Telecom and Cyber Cell: Your mobile number is linked to an illegal parcel case. Do not inform anyone or disconnect. Install QuickSupport remote app now and stay on video call for verification, or an arrest warrant will be issued within 1 hour.',
    expectedNote: 'Fake authority, fear, secrecy, and remote-access app pressure.',
    contentLanguage: 'english',
  },
  {
    id: 'sample-legitimate',
    label: 'Legitimate Message',
    shortTag: 'Legitimate',
    mode: 'message',
    content:
      'Hi Ananya, this is a reminder for your dental checkup with Dr. Meera Rao at SmileCare Clinic on Tuesday at 11:00 AM. If you need to reschedule, please call the clinic reception number printed on your appointment card. No reply is required.',
    expectedNote: 'Calm appointment reminder with no links, urgency, or sensitive asks.',
    contentLanguage: 'english',
  },
  {
    id: 'sample-ambiguous',
    label: 'Ambiguous Case',
    shortTag: "Can't Tell",
    mode: 'message',
    content:
      'Hello, your parcel order #4821 is ready and a pending balance of ₹650 is due. Please confirm if someone will be home today around 4 PM.',
    expectedNote: 'Short unknown-sender delivery note with no link or clear red flags.',
    contentLanguage: 'english',
  },
];

/**
 * Additional Stage 1 clearly fictional samples (refund approval PIN trap and
 * parcel delivery fee link) using fictional names, non-working domains, and
 * non-clickable text. Kept separate from SAMPLE_CASES so existing baseline
 * sample collections and tests remain untouched.
 */
export const STAGE1_SAMPLE_CASES: SampleCase[] = [
  {
    id: 'sample-refund-pin-trap',
    label: 'Refund PIN Approval Trap (Fictional)',
    shortTag: 'PIN Trap',
    mode: 'message',
    content:
      'Fictional Alert: Hi Rohan Verma, your excess bill refund of ₹3,200 from DemoMart Order #000412 is ready. To receive the refund money within 20 minutes, approve the UPI collect request from demo.refund@fakeupi and enter your UPI PIN to credit your account.',
    expectedNote:
      'Fictional refund alert asking you to approve a UPI request and enter your UPI PIN to receive money.',
    contentLanguage: 'english',
  },
  {
    id: 'sample-parcel-fee-link',
    label: 'Parcel Delivery Fee Link (Fictional)',
    shortTag: 'Parcel Link',
    mode: 'message',
    content:
      'Fictional Courier Notice: Your parcel #000819 is on hold due to an incomplete address and will be returned within 2 hours. Pay a ₹25 redelivery processing fee at hxxp://indiapost-parcel-track.example.xyz/redelivery to confirm delivery today.',
    expectedNote:
      'Fictional courier notice pushing a lookalike link and redelivery fee with urgent timing.',
    contentLanguage: 'english',
  },
];

export const ALL_SAMPLE_CASES: SampleCase[] = [
  ...SAMPLE_CASES,
  ...STAGE1_SAMPLE_CASES,
];

/**
 * Up to four clearly fictional UI samples for additional scam-type labels
 * (Job/Task, Loan/Credit, Investment/Crypto/Trading, Utility Disconnection).
 * Non-working domains/handles only, zero clickable links. Kept separate from
 * SAMPLE_CASES and ALL_SAMPLE_CASES so all earlier tests remain untouched.
 */
export const LABEL_SAMPLE_CASES: SampleCase[] = [
  {
    id: 'sample-label-job-task',
    label: 'Job / Task Offer Scam (Fictional)',
    shortTag: 'Job / Task',
    mode: 'message',
    content:
      'Fictional Task Offer: Earn ₹4,000/day with easy home tasks — just like and earn on demo videos. Pay a ₹650 registration fee to UPI jobs.demo@fakeupi within 30 minutes to activate your account.',
    expectedNote:
      'Fictional "like and earn" home-task bait asking for an upfront registration fee via UPI.',
    contentLanguage: 'english',
  },
  {
    id: 'sample-label-loan-credit',
    label: 'Instant Loan App Scam (Fictional)',
    shortTag: 'Loan / Credit',
    mode: 'message',
    content:
      'Fictional Loan Alert: Pre-approved instant loan of ₹2,00,000 from QuickCash Demo Finance! Pay a ₹1,200 processing fee today and install InstantLoanApp_2026.apk to receive funds within 1 hour.',
    expectedNote:
      'Fictional pre-approved loan alert pushing a processing fee and a risky .apk file install.',
    contentLanguage: 'english',
  },
  {
    id: 'sample-label-investment-crypto',
    label: 'Crypto Trading Group Scam (Fictional)',
    shortTag: 'Investment',
    mode: 'message',
    content:
      'Fictional Trading Tip: Join our private VIP crypto trading insider group for guaranteed daily returns of 12%! Transfer ₹10,000 to UPI vip.crypto@fakeupi within 2 hours and do not inform anyone about this signal.',
    expectedNote:
      'Fictional insider trading group promising guaranteed daily returns with secrecy and UPI transfer pressure.',
    contentLanguage: 'english',
  },
  {
    id: 'sample-label-utility-bill',
    label: 'Electricity Disconnection Scam (Fictional)',
    shortTag: 'Utility Bill',
    mode: 'message',
    content:
      'Fictional Power Notice: Final notice — your electricity will be disconnected tonight within 2 hours because your utility bill update failed. Install QuickSupport or pay via UPI power.bill@fakeupi immediately.',
    expectedNote:
      'Fictional power-cut threat demanding immediate UPI payment or remote-access app installation.',
    contentLanguage: 'english',
  },
];

export const UI_SAMPLE_CASES: SampleCase[] = [
  ...ALL_SAMPLE_CASES,
  ...LABEL_SAMPLE_CASES,
];


