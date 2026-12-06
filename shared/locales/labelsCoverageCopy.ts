import type {
  CoverageStatus,
  LanguageCode,
  ScamCategory,
  ScamTypeLabelId,
} from '../types.ts';

export type CoveragePrimaryCategory = Extract<
  ScamCategory,
  | 'Phishing Message'
  | 'Fraudulent Website / Link'
  | 'Fake Offer / Prize Scam'
  | 'Suspicious Email'
  | 'Social-Engineering Attempt'
>;

export type AiAssistedCoverageId = 'charity_donation';

export type NotCoveredCapabilityId =
  | 'qr_codes'
  | 'screenshots'
  | 'voice_calls'
  | 'phone_reputation'
  | 'live_website_reputation';

export interface LabelTextEntry {
  name: string;
  description: string;
}

export interface LabelsCoverageCopy {
  // DETECT secondary labels UI
  labelsHeading: string;
  labelsEvidencePrefix: string;
  labelsNoMatchNote: string;
  labelsDisclaimer: string;

  // Coverage Map UI
  coverageHeading: string;
  coverageSubtext: string;
  coverageHonestLine: string;
  coverageMatchedBadge: string;
  coverageGroupPrimary: string;
  coverageGroupLabels: string;
  coverageGroupAiAssisted: string;
  coverageGroupNotCovered: string;
  coverageStatusLabels: Record<CoverageStatus, string>;

  // Descriptions for the 5 official primary categories
  primaryCategoryDescriptions: Record<CoveragePrimaryCategory, string>;

  // Names & plain descriptions for the 11 tested deterministic labels
  scamTypeLabels: Record<ScamTypeLabelId, LabelTextEntry>;

  // AI-assisted (no dedicated rule)
  aiAssistedItems: Record<AiAssistedCoverageId, LabelTextEntry>;

  // Not covered yet
  notCoveredItems: Record<NotCoveredCapabilityId, LabelTextEntry>;

  // Localized labels for the 4 new fictional UI samples
  labelSampleCopy: {
    'sample-label-job-task': { label: string; note: string };
    'sample-label-loan-credit': { label: string; note: string };
    'sample-label-investment-crypto': { label: string; note: string };
    'sample-label-utility-bill': { label: string; note: string };
  };
}

export interface LabelsCoverageCopyBundle {
  copy: LabelsCoverageCopy;
  shownInEnglish: boolean;
  shownInEnglishLabel: string;
}

const EN_COPY: LabelsCoverageCopy = {
  labelsHeading: 'Specific scam patterns spotted',
  labelsEvidencePrefix: 'Quoted evidence:',
  labelsNoMatchNote:
    'No specific sub-type label matched at least two signals. No label does not mean safe.',
  labelsDisclaimer:
    'Labels are mapped deterministically from detected signals and never change the score or primary category. No label does not mean safe.',

  coverageHeading: 'What this app covers',
  coverageSubtext:
    'A transparent view of which scam patterns have tested deterministic rules and where AI may assist without a dedicated rule.',
  coverageHonestLine:
    'No tool catches every scam. Treat results as guidance, not a guarantee.',
  coverageMatchedBadge: 'Matched in current check',
  coverageGroupPrimary: 'Primary categories (official scope)',
  coverageGroupLabels: 'Specific scam-type labels',
  coverageGroupAiAssisted: 'AI-assisted (no dedicated rule)',
  coverageGroupNotCovered: 'Not covered yet',
  coverageStatusLabels: {
    checked_by_rules: 'Checked by tested rules',
    ai_assisted: 'AI-assisted, no dedicated rule',
    not_covered: 'Not covered yet',
  },

  primaryCategoryDescriptions: {
    'Phishing Message':
      'SMS, WhatsApp, or chat messages pushing fake links, KYC blocks, or OTP/PIN disclosure.',
    'Fraudulent Website / Link':
      'Lookalike domains, raw IP hosts, shorteners, punycode, unencrypted login links, and fake credential forms.',
    'Fake Offer / Prize Scam':
      'Unsolicited lottery, cashback, job, loan, or high-return offers demanding an upfront fee or transfer.',
    'Suspicious Email':
      'Authority impersonation from freemail senders, urgent subject lures, and risky file attachments (.apk, .zip, .exe).',
    'Social-Engineering Attempt':
      'High-pressure urgency, fear or arrest threats, fake authority, secrecy demands, and remote-access pressure.',
  },

  scamTypeLabels: {
    delivery_parcel: {
      name: 'Delivery / Parcel Scam',
      description:
        'Fake courier or customs-hold notices pushing a redelivery fee, urgent deadline, or suspicious tracking link.',
    },
    job_task: {
      name: 'Job / Task Scam',
      description:
        'Part-time or "like and earn" task offers promising unrealistic daily pay or demanding an upfront registration fee.',
    },
    loan_credit: {
      name: 'Loan / Credit Scam',
      description:
        'Instant or pre-approved loan offers pushing upfront processing fees, risky .apk loan apps, or credential entry.',
    },
    investment_crypto_trading: {
      name: 'Investment / Crypto / Trading Scam',
      description:
        'Trading tips, crypto groups, or "insider" channels promising guaranteed returns or urging immediate transfers.',
    },
    upi_payment_request: {
      name: 'UPI / Payment Request Scam',
      description:
        'Collect requests, QR-to-receive lures, or UPI PIN asks disguised as refunds, prizes, or buyer payments.',
    },
    impersonation: {
      name: 'Impersonation (Family, Authority or Bank)',
      description:
        'Messages pretending to be police, regulators, banks, or a relative from a new number under urgent pressure.',
    },
    account_block_kyc: {
      name: 'Account Block / KYC Scam',
      description:
        'Alerts claiming your bank account or SIM will be blocked unless you update KYC, click a link, or share an OTP.',
    },
    tech_support_remote_access: {
      name: 'Tech Support / Remote Access Scam',
      description:
        'Pressure to install screen-sharing or remote-control apps like AnyDesk, TeamViewer, or QuickSupport.',
    },
    utility_bill_disconnection: {
      name: 'Utility Bill / Disconnection Scam',
      description:
        'Threats of tonight electricity, water, or gas disconnection pushing urgent payment, links, or remote support.',
    },
    government_tax_refund: {
      name: 'Government / Tax Refund Scam',
      description:
        'Fake tax-refund, subsidy, or government-office notices using freemail senders, risky files, or urgent fee/PIN asks.',
    },
    marketplace_rental_advance: {
      name: 'Marketplace / Rental Advance Scam',
      description:
        'Fake rental listings or online marketplace buyers pushing upfront token/visiting fees or UPI receive-money traps.',
    },
  },

  aiAssistedItems: {
    charity_donation: {
      name: 'Charity / Donation Scam',
      description:
        'AI may flag manipulative wording in suspicious donation requests, but no dedicated deterministic rule exists because verifying genuine fundraisers requires checking external charity registries.',
    },
  },

  notCoveredItems: {
    qr_codes: {
      name: 'QR Code Scanning',
      description:
        'Cannot decode QR code images or inspect UPI payloads embedded inside QR graphics.',
    },
    screenshots: {
      name: 'Screenshot / Image Analysis',
      description:
        'Cannot read text from uploaded images or screenshots (OCR is not built in).',
    },
    voice_calls: {
      name: 'Voice / Call Analysis',
      description:
        'Cannot listen to phone calls, audio clips, or voice notes for scam cues.',
    },
    phone_reputation: {
      name: 'Phone-Number Reputation',
      description:
        'Does not look up caller IDs or check phone numbers against live spam databases.',
    },
    live_website_reputation: {
      name: 'Live Website Reputation',
      description:
        'Never opens, fetches, or checks submitted URLs against live threat feeds or domain-age registries.',
    },
  },

  labelSampleCopy: {
    'sample-label-job-task': {
      label: 'Job / Task Offer Scam (Fictional)',
      note: 'Fictional "like and earn" home-task bait asking for an upfront registration fee via UPI.',
    },
    'sample-label-loan-credit': {
      label: 'Instant Loan App Scam (Fictional)',
      note: 'Fictional pre-approved loan alert pushing a processing fee and a risky .apk file install.',
    },
    'sample-label-investment-crypto': {
      label: 'Crypto Trading Group Scam (Fictional)',
      note: 'Fictional insider trading group promising guaranteed daily returns with secrecy and UPI transfer pressure.',
    },
    'sample-label-utility-bill': {
      label: 'Electricity Disconnection Scam (Fictional)',
      note: 'Fictional power-cut threat demanding immediate UPI payment or remote-access app installation.',
    },
  },
};

const HI_COPY: LabelsCoverageCopy = {
  labelsHeading: 'पहचाने गए विशिष्ट स्कैम पैटर्न',
  labelsEvidencePrefix: 'उद्धृत प्रमाण:',
  labelsNoMatchNote:
    'किसी विशिष्ट उप-प्रकार लेबल के कम से कम दो संकेत नहीं मिले। कोई लेबल न होना सुरक्षित होने का प्रमाण नहीं है।',
  labelsDisclaimer:
    'ये लेबल नियमों के संकेतों से तय होते हैं और स्कोर या मुख्य श्रेणी को नहीं बदलते। कोई लेबल न होना सुरक्षित होने का मतलब नहीं है।',

  coverageHeading: 'यह ऐप क्या जांचता है',
  coverageSubtext:
    'पारदर्शी जानकारी कि किन स्कैम पैटर्न के लिए जांचे गए नियम मौजूद हैं और कहां AI बिना अलग नियम के मदद कर सकता है।',
  coverageHonestLine:
    'कोई भी टूल हर स्कैम नहीं पकड़ सकता। परिणामों को मार्गदर्शन मानें, गारंटी नहीं।',
  coverageMatchedBadge: 'मौजूदा जांच में मिला',
  coverageGroupPrimary: 'मुख्य श्रेणियां (आधिकारिक दायरा)',
  coverageGroupLabels: 'विशिष्ट स्कैम-प्रकार लेबल',
  coverageGroupAiAssisted: 'AI-सहायक (अलग नियम नहीं)',
  coverageGroupNotCovered: 'अभी शामिल नहीं',
  coverageStatusLabels: {
    checked_by_rules: 'जांचे गए नियमों द्वारा परखा गया',
    ai_assisted: 'AI-सहायक, अलग नियम नहीं',
    not_covered: 'अभी शामिल नहीं',
  },

  primaryCategoryDescriptions: {
    'Phishing Message':
      'एसएमएस, व्हाट्सएप या चैट संदेश जो नकली लिंक, KYC ब्लॉक या OTP/PIN मांगते हैं।',
    'Fraudulent Website / Link':
      'मिलते-जुलते नकली डोमेन, IP एड्रेस, शॉर्ट लिंक, प्यूनीकोड, असुरक्षित http लिंक और नकली लॉगिन पेज।',
    'Fake Offer / Prize Scam':
      'अनचाहे लॉटरी, कैशबैक, नौकरी, लोन या भारी मुनाफे के प्रस्ताव जो अग्रिम शुल्क मांगते हैं।',
    'Suspicious Email':
      'फ्री ईमेल से अधिकारी का रूप धारण, जल्दबाजी वाले विषय और जोखिम भरी फाइलें (.apk, .zip, .exe)।',
    'Social-Engineering Attempt':
      'जल्दबाजी का दबाव, गिरफ्तारी या डर की धमकी, नकली अधिकारी, गोपनीयता और रिमोट-एक्सेस ऐप का दबाव।',
  },

  scamTypeLabels: {
    delivery_parcel: {
      name: 'डिलीवरी / पार्सल स्कैम',
      description:
        'नकली कूरियर या कस्टम्स रोक संदेश जो री-डिलीवरी शुल्क, जल्दबाजी या संदिग्ध लिंक पर दबाव डालते हैं।',
    },
    job_task: {
      name: 'नौकरी / टास्क स्कैम',
      description:
        'पार्ट-टाइम या "लाइक करके कमाएं" जैसे प्रस्ताव जो अवास्तविक दैनिक कमाई दिखाकर पहले शुल्क मांगते हैं।',
    },
    loan_credit: {
      name: 'लोन / क्रेडिट स्कैम',
      description:
        'तुरंत लोन के संदेश जो प्रोसेसिंग फीस, संदिग्ध .apk ऐप इंस्टॉल या गोपनीय विवरण मांगते हैं।',
    },
    investment_crypto_trading: {
      name: 'निवेश / क्रिप्टो / ट्रेडिंग स्कैम',
      description:
        'ट्रेडिंग टिप्स या "इनसाइडर" ग्रुप जो पक्के मुनाफे का वादा कर तुरंत पैसे ट्रांसफर करने को कहते हैं।',
    },
    upi_payment_request: {
      name: 'UPI / पेमेंट रिक्वेस्ट स्कैम',
      description:
        'रिफंड, इनाम या खरीदार के भुगतान के बहाने कलेक्ट रिक्वेस्ट, QR स्कैन या UPI PIN मांगना।',
    },
    impersonation: {
      name: 'रूप धारण (परिवार, अधिकारी या बैंक)',
      description:
        'पुलिस, सरकारी विभाग, बैंक या नए नंबर से रिश्तेदार बनकर तत्काल दबाव डालना।',
    },
    account_block_kyc: {
      name: 'खाता ब्लॉक / KYC स्कैम',
      description:
        'चेतावनी कि KYC अपडेट न करने, लिंक न खोलने या OTP न देने पर बैंक खाता या सिम बंद हो जाएगा।',
    },
    tech_support_remote_access: {
      name: 'टेक सपोर्ट / रिमोट एक्सेस स्कैम',
      description:
        'AnyDesk, TeamViewer या QuickSupport जैसे स्क्रीन-शेयरिंग ऐप इंस्टॉल करने का दबाव।',
    },
    utility_bill_disconnection: {
      name: 'बिजली / यूटिलिटी बिल कटौती स्कैम',
      description:
        'आज रात बिजली, पानी या गैस कटने की धमकी देकर तुरंत भुगतान, लिंक या रिमोट ऐप मांगना।',
    },
    government_tax_refund: {
      name: 'सरकारी / टैक्स रिफंड स्कैम',
      description:
        'फ्री ईमेल, जोखिम भरी फाइलों या शुल्क/PIN के जरिए नकली टैक्स रिफंड या सरकारी नोटिस।',
    },
    marketplace_rental_advance: {
      name: 'मार्केटप्लेस / किराया एडवांस स्कैम',
      description:
        'नकली किराए के मकान या ऑनलाइन खरीदार जो पहले टोकन शुल्क या UPI "रिसीव" जाल भेजते हैं।',
    },
  },

  aiAssistedItems: {
    charity_donation: {
      name: 'दान / चैरिटी स्कैम',
      description:
        'AI संदिग्ध दान संदेशों में दबाव की भाषा पकड़ सकता है, लेकिन इसका अलग नियम नहीं है क्योंकि असली और नकली फंडरेज़र जांचने के लिए बाहरी रजिस्ट्री की जरूरत होती है।',
    },
  },

  notCoveredItems: {
    qr_codes: {
      name: 'QR कोड स्कैनिंग',
      description:
        'QR कोड की तस्वीर को स्कैन या उसके अंदर छिपे UPI डेटा को पढ़ा नहीं जाता।',
    },
    screenshots: {
      name: 'स्क्रीनशॉट / इमेज विश्लेषण',
      description:
        'अपलोड की गई तस्वीर या स्क्रीनशॉट से टेक्स्ट नहीं पढ़ा जाता (OCR उपलब्ध नहीं है)।',
    },
    voice_calls: {
      name: 'वॉयस / कॉल विश्लेषण',
      description:
        'फोन कॉल, ऑडियो क्लिप या वॉयस नोट्स की जांच नहीं की जाती।',
    },
    phone_reputation: {
      name: 'फोन नंबर प्रतिष्ठा जांच',
      description:
        'कॉलर आईडी या लाइव स्पैम डेटाबेस में फोन नंबर की जांच नहीं की जाती।',
    },
    live_website_reputation: {
      name: 'लाइव वेबसाइट प्रतिष्ठा जांच',
      description:
        'दिए गए URL को कभी खोला, लोड किया या लाइव थ्रेट फीड से नहीं मिलाया जाता।',
    },
  },

  labelSampleCopy: {
    'sample-label-job-task': {
      label: 'नौकरी / टास्क ऑफर स्कैम (काल्पनिक)',
      note: 'काल्पनिक "लाइक करके कमाएं" संदेश जो UPI पर अग्रिम रजिस्ट्रेशन शुल्क मांगता है।',
    },
    'sample-label-loan-credit': {
      label: 'तुरंत लोन ऐप स्कैम (काल्पनिक)',
      note: 'काल्पनिक लोन संदेश जो प्रोसेसिंग फीस और जोखिम भरी .apk फाइल इंस्टॉल करने को कहता है।',
    },
    'sample-label-investment-crypto': {
      label: 'क्रिप्टो ट्रेडिंग ग्रुप स्कैम (काल्पनिक)',
      note: 'काल्पनिक इनसाइडर ग्रुप जो पक्के दैनिक मुनाफे, गोपनीयता और तुरंत UPI ट्रांसफर का दबाव डालता है।',
    },
    'sample-label-utility-bill': {
      label: 'बिजली कनेक्शन कटौती स्कैम (काल्पनिक)',
      note: 'काल्पनिक बिजली कटने की धमकी जो तुरंत UPI भुगतान या रिमोट-एक्सेस ऐप मांगती है।',
    },
  },
};

const TE_COPY: LabelsCoverageCopy = {
  labelsHeading: 'గుర్తించిన ప్రత్యేక స్కామ్ నమూనాలు',
  labelsEvidencePrefix: 'ఉదహరించిన ఆధారం:',
  labelsNoMatchNote:
    'ఏ ప్రత్యేక ఉప-రకం లేబుల్‌కూ కనీసం రెండు సంకేతాలు సరిపోలలేదు. లేబుల్ లేకపోవడం సురక్షితం అని అర్థం కాదు.',
  labelsDisclaimer:
    'లేబుల్‌లు గుర్తించిన నియమ సంకేతాల ఆధారంగా నిర్ణయించబడతాయి మరియు స్కోరు లేదా ప్రధాన వర్గాన్ని మార్చవు. లేబుల్ లేకపోవడం సురక్షితం అని అర్థం కాదు.',

  coverageHeading: 'ఈ యాప్ ఏమి పరిశీలిస్తుంది',
  coverageSubtext:
    'ఏ స్కామ్ నమూనాలకు పరీక్షించిన నియమాలు ఉన్నాయి మరియు ఎక్కడ AI ప్రత్యేక నియమం లేకుండా సహాయం చేయగలదో స్పష్టమైన వివరణ.',
  coverageHonestLine:
    'ఏ సాధనమూ ప్రతి స్కామ్‌ను పట్టుకోలేదు. ఫలితాలను మార్గదర్శకంగా మాత్రమే తీసుకోండి, హామీగా కాదు.',
  coverageMatchedBadge: 'ప్రస్తుత తనిఖీలో సరిపోలింది',
  coverageGroupPrimary: 'ప్రధాన వర్గాలు (అధికారిక పరిధి)',
  coverageGroupLabels: 'ప్రత్యేక స్కామ్-రకం లేబుల్‌లు',
  coverageGroupAiAssisted: 'AI సహాయం (ప్రత్యేక నియమం లేదు)',
  coverageGroupNotCovered: 'ఇంకా అందుబాటులో లేదు',
  coverageStatusLabels: {
    checked_by_rules: 'పరీక్షించిన నియమాలతో తనిఖీ చేయబడింది',
    ai_assisted: 'AI సహాయం, ప్రత్యేక నియమం లేదు',
    not_covered: 'ఇంకా అందుబాటులో లేదు',
  },

  primaryCategoryDescriptions: {
    'Phishing Message':
      'నకిలీ లింక్‌లు, KYC బ్లాక్ లేదా OTP/PIN అడిగే SMS, WhatsApp లేదా చాట్ సందేశాలు.',
    'Fraudulent Website / Link':
      'నకిలీ బ్రాండ్ డొమైన్‌లు, IP అడ్రస్‌లు, షార్ట్ లింక్‌లు, ప్యూనీకోడ్, http లింక్‌లు మరియు నకిలీ లాగిన్ ఫారమ్‌లు.',
    'Fake Offer / Prize Scam':
      'ముందస్తు రుసుము లేదా డబ్బు పంపమని అడిగే లాటరీ, క్యాష్‌బ్యాక్, ఉద్యోగం, లోన్ లేదా అధిక లాభాల ఆఫర్లు.',
    'Suspicious Email':
      'ఉచిత ఇమెయిల్ నుండి అధికారిగా నటించడం, అత్యవసర సబ్జెక్ట్ మరియు ప్రమాదకర ఫైళ్ళు (.apk, .zip, .exe).',
    'Social-Engineering Attempt':
      'అత్యవసర ఒత్తిడి, అరెస్టు లేదా భయపెట్టడం, నకిలీ అధికారి, రహస్యంగా ఉంచమనడం మరియు రిమోట్-యాక్సెస్ ఒత్తిడి.',
  },

  scamTypeLabels: {
    delivery_parcel: {
      name: 'డెలివరీ / పార్సెల్ స్కామ్',
      description:
        'రీ-డెలివరీ ఫీజు, అత్యవసర గడువు లేదా అనుమానాస్పద ట్రాకింగ్ లింక్ పంపే నకిలీ కొరియర్ నోటీసులు.',
    },
    job_task: {
      name: 'ఉద్యోగం / టాస్క్ స్కామ్',
      description:
        'రోజుకు భారీ ఆదాయం అని చెప్పి ముందస్తు రిజిస్ట్రేషన్ ఫీజు అడిగే పార్ట్-టైమ్ లేదా "లైక్ చేసి సంపాదించండి" ఆఫర్లు.',
    },
    loan_credit: {
      name: 'లోన్ / క్రెడిట్ స్కామ్',
      description:
        'ప్రాసెసింగ్ ఫీజు, ప్రమాదకర .apk లోన్ యాప్ ఇన్‌స్టాల్ లేదా వివరాలు అడిగే తక్షణ లోన్ సందేశాలు.',
    },
    investment_crypto_trading: {
      name: 'పెట్టుబడి / క్రిప్టో / ట్రేడింగ్ స్కామ్',
      description:
        'ఖచ్చితమైన లాభాలు ఇస్తామని నమ్మించి వెంటనే డబ్బు పంపమని కోరే ట్రేడింగ్ లేదా "ఇన్‌సైడర్" గ్రూపులు.',
    },
    upi_payment_request: {
      name: 'UPI / పేమెంట్ రిక్వెస్ట్ స్కామ్',
      description:
        'రిఫండ్, బహుమతి లేదా కొనుగోలు చెల్లింపు పేరుతో కలెక్ట్ రిక్వెస్ట్, QR స్కాన్ లేదా UPI PIN అడగడం.',
    },
    impersonation: {
      name: 'నకిలీ గుర్తింపు (కుటుంబం, అధికారి లేదా బ్యాంక్)',
      description:
        'పోలీసులు, ప్రభుత్వ శాఖలు, బ్యాంక్ లేదా కొత్త నంబర్ నుండి బంధువుగా నటించి అత్యవసర ఒత్తిడి తేవడం.',
    },
    account_block_kyc: {
      name: 'ఖాతా బ్లాక్ / KYC స్కామ్',
      description:
        'KYC అప్‌డేట్ చేయకపోతే, లింక్ క్లిక్ చేయకపోతే లేదా OTP చెప్పకపోతే ఖాతా లేదా సిమ్ బ్లాక్ అవుతుందని బెదిరించడం.',
    },
    tech_support_remote_access: {
      name: 'టెక్ సపోర్ట్ / రిమోట్ యాక్సెస్ స్కామ్',
      description:
        'AnyDesk, TeamViewer లేదా QuickSupport వంటి స్క్రీన్-షేరింగ్ యాప్‌లు ఇన్‌స్టాల్ చేయమని ఒత్తిడి చేయడం.',
    },
    utility_bill_disconnection: {
      name: 'విద్యుత్ / యుటిలిటీ బిల్లు నిలిపివేత స్కామ్',
      description:
        'ఈ రాత్రి విద్యుత్, నీరు లేదా గ్యాస్ నిలిపివేస్తామని బెదిరించి వెంటనే చెల్లింపు లేదా రిమోట్ యాప్ అడగడం.',
    },
    government_tax_refund: {
      name: 'ప్రభుత్వ / ట్యాక్స్ రిఫండ్ స్కామ్',
      description:
        'ఉచిత ఇమెయిల్, ప్రమాదకర ఫైళ్ళు లేదా ఫీజు/PIN అడిగే నకిలీ ట్యాక్స్ రిఫండ్ లేదా ప్రభుత్వ నోటీసులు.',
    },
    marketplace_rental_advance: {
      name: 'మార్కెట్‌ప్లేస్ / అద్దె అడ్వాన్స్ స్కామ్',
      description:
        'ముందస్తు టోకెన్/విజిటింగ్ ఫీజు లేదా UPI డబ్బు పొందే ఉచ్చు పంపే నకిలీ అద్దె లేదా ఆన్‌లైన్ కొనుగోలుదారులు.',
    },
  },

  aiAssistedItems: {
    charity_donation: {
      name: 'దానం / ఛారిటీ స్కామ్',
      description:
        'అనుమానాస్పద విరాళ అభ్యర్థనలలో ఒత్తిడి భాషను AI గమనించవచ్చు, కానీ నిజమైన సేవా సంస్థలను నిర్ధారించడానికి బాహ్య రిజిస్ట్రీ తనిఖీ అవసరం కాబట్టి ప్రత్యేక నియమం లేదు.',
    },
  },

  notCoveredItems: {
    qr_codes: {
      name: 'QR కోడ్ స్కానింగ్',
      description:
        'QR కోడ్ చిత్రాలను స్కాన్ చేయడం లేదా అందులోని UPI వివరాలను చదవడం సాధ్యం కాదు.',
    },
    screenshots: {
      name: 'స్క్రీన్‌షాట్ / చిత్రం విశ్లేషణ',
      description:
        'అప్‌లోడ్ చేసిన చిత్రాలు లేదా స్క్రీన్‌షాట్‌ల నుండి అక్షరాలను చదవదు (OCR లేదు).',
    },
    voice_calls: {
      name: 'వాయిస్ / కాల్ విశ్లేషణ',
      description:
        'ఫోన్ కాల్స్, ఆడియో క్లిప్‌లు లేదా వాయిస్ నోట్‌లను వినడం లేదా తనిఖీ చేయడం లేదు.',
    },
    phone_reputation: {
      name: 'ఫోన్ నంబర్ విశ్వసనీయత తనిఖీ',
      description:
        'కాలర్ ఐడీ లేదా లైవ్ స్పామ్ డేటాబేస్‌లలో ఫోన్ నంబర్లను తనిఖీ చేయదు.',
    },
    live_website_reputation: {
      name: 'లైవ్ వెబ్‌సైట్ విశ్వసనీయత తనిఖీ',
      description:
        'సమర్పించిన URLలను ఎప్పుడూ తెరవదు, లోడ్ చేయదు లేదా లైవ్ త్రెట్ ఫీడ్‌లతో పోల్చదు.',
    },
  },

  labelSampleCopy: {
    'sample-label-job-task': {
      label: 'ఉద్యోగం / టాస్క్ ఆఫర్ స్కామ్ (కల్పితం)',
      note: 'కల్పిత "లైక్ చేసి సంపాదించండి" సందేశం UPI ద్వారా ముందస్తు రిజిస్ట్రేషన్ ఫీజు అడుగుతుంది.',
    },
    'sample-label-loan-credit': {
      label: 'తక్షణ లోన్ యాప్ స్కామ్ (కల్పితం)',
      note: 'కల్పిత లోన్ సందేశం ప్రాసెసింగ్ ఫీజు మరియు ప్రమాదకర .apk ఫైల్ ఇన్‌స్టాల్ అడుగుతుంది.',
    },
    'sample-label-investment-crypto': {
      label: 'క్రిప్టో ట్రేడింగ్ గ్రూప్ స్కామ్ (కల్పితం)',
      note: 'కల్పిత ఇన్‌సైడర్ గ్రూప్ ఖచ్చితమైన రోజువారీ లాభాలు, రహస్యం మరియు UPI బదిలీ ఒత్తిడి పెడుతుంది.',
    },
    'sample-label-utility-bill': {
      label: 'విద్యుత్ నిలిపివేత స్కామ్ (కల్పితం)',
      note: 'కల్పిత విద్యుత్ కట్ బెదిరింపు వెంటనే UPI చెల్లింపు లేదా రిమోట్-యాక్సెస్ యాప్ అడుగుతుంది.',
    },
  },
};

export function getLabelsCoverageCopy(
  lang: LanguageCode,
): LabelsCoverageCopyBundle {
  if (lang === 'en') {
    return {
      copy: EN_COPY,
      shownInEnglish: false,
      shownInEnglishLabel: 'Shown in English',
    };
  }
  if (lang === 'hi') {
    return {
      copy: HI_COPY,
      shownInEnglish: false,
      shownInEnglishLabel: 'Shown in English',
    };
  }
  if (lang === 'te') {
    return {
      copy: TE_COPY,
      shownInEnglish: false,
      shownInEnglishLabel: 'Shown in English',
    };
  }
  return {
    copy: EN_COPY,
    shownInEnglish: true,
    shownInEnglishLabel: 'Shown in English',
  };
}
