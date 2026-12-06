import type { LanguageCode, PlaybookId } from '../types.ts';

export interface PlaybookTextEntry {
  name: string;
  whatUsuallyComesNext: [string, string, string];
  safeStopPoint: string;
}

export interface Stage1CopyBundle {
  playbookBadge: string;
  playbookHeading: string;
  playbookResemblesPrefix: string;
  playbookEvidenceHeading: string;
  playbookNextHeading: string;
  playbookStopHeading: string;
  playbookDisclaimer: string;
  playbookNoMatchNote: string;
  shownInEnglishBadge: string;
  playbooks: Record<PlaybookId, PlaybookTextEntry>;
  pinTrapRule: {
    factorName: string;
    explanation: string;
    saferDecision: string;
    preventSteps: string[];
  };
  stage1SampleLabels: {
    'sample-refund-pin-trap': { label: string; note: string };
    'sample-parcel-fee-link': { label: string; note: string };
  };
}

const STAGE1_EN: Stage1CopyBundle = {
  playbookBadge: 'Playbook',
  playbookHeading: 'Scam Playbook Match',
  playbookResemblesPrefix: 'Resembles:',
  playbookEvidenceHeading: 'Matched evidence',
  playbookNextHeading: 'What usually comes next',
  playbookStopHeading: 'Your safe stop point',
  playbookDisclaimer:
    'Playbook notes describe general patterns that scams commonly follow. Scams do not always follow a pattern, and no match does not mean safe.',
  playbookNoMatchNote:
    'No specific playbook pattern matched these signals. Scams do not always follow a pattern, and no match does not mean safe.',
  shownInEnglishBadge: 'Shown in English',
  playbooks: {
    refund_pin_trap: {
      name: 'Refund or prize "receive money" PIN / approval trap',
      whatUsuallyComesNext: [
        'The sender commonly sends a UPI collect request, approval prompt, or QR code labeled as a "refund" or "prize claim".',
        'Entering your UPI PIN or approving the request sends money OUT of your account instead of crediting it.',
        'Scammers commonly claim a "technical glitch" and push for a second approval for another amount.',
      ],
      safeStopPoint:
        'Stop before approving any payment request or entering your UPI PIN — you never need a UPI PIN to receive money.',
    },
    kyc_account_block: {
      name: 'Account-block or KYC alert pushing a link and OTP',
      whatUsuallyComesNext: [
        'The link commonly opens a lookalike verification page asking for login credentials, card details, or personal IDs.',
        'Once details or an OTP are entered, scammers commonly sign in or approve unauthorized transfers.',
        'Urgent follow-up messages or calls commonly pressure you to share another code before you check.',
      ],
      safeStopPoint:
        'Stop before tapping the link or sharing any OTP, and check your account status directly inside your official app.',
    },
    upfront_fee_offer: {
      name: 'Upfront-fee offer (prize, job, loan, or investment)',
      whatUsuallyComesNext: [
        'After an initial "verification", "processing", or "registration" fee is paid, the promised payout does not arrive.',
        'Scammers commonly invent extra charges such as "tax", "clearance", or "unlock" fees to collect more money.',
        'Once you refuse further payments, communication commonly stops or the account disappears.',
      ],
      safeStopPoint:
        'Stop before paying any upfront fee — genuine prizes, jobs, loans, and investments do not require paying first to unlock money.',
    },
    authority_fear_secrecy: {
      name: 'Authority impersonation with fear, secrecy, and remote-access or transfer pressure',
      whatUsuallyComesNext: [
        'Impersonators commonly insist you stay on a live call and tell nobody so family or friends cannot warn you.',
        'They commonly pressure you to install a remote-access app or move money to a "verification" or "safe" account.',
        'Threats commonly escalate whenever you ask to pause or verify independently.',
      ],
      safeStopPoint:
        'Stop replying or hang up right away, do not install remote-access apps or transfer money, and speak with a trusted family member.',
    },
    parcel_delivery_fee: {
      name: 'Parcel or delivery fee link',
      whatUsuallyComesNext: [
        'The link commonly leads to a lookalike tracking page asking for a small redelivery or address-update fee.',
        'Entering card, banking, or UPI details on that page commonly exposes your account to much larger charges.',
        'The fake page may then ask for an OTP that authorizes a hidden high-value payment.',
      ],
      safeStopPoint:
        'Stop before opening the delivery link or paying a redelivery fee, and check your order directly inside the shopping app you used.',
    },
    family_friend_emergency: {
      name: 'Family or friend emergency money request from an unknown number',
      whatUsuallyComesNext: [
        'The sender commonly claims their phone is broken or lost so they cannot answer a voice call.',
        'They commonly push for an immediate transfer to a different UPI ID or account for an urgent bill or emergency.',
        'After one transfer, they commonly ask for another payment before you can verify.',
      ],
      safeStopPoint:
        'Stop before sending money and call your family member or friend back on their previously saved number first.',
    },
  },
  pinTrapRule: {
    factorName: 'Request for UPI PIN, OTP, or approval to "receive" money',
    explanation:
      'You never need to enter a UPI PIN to receive money. Entering it approves a payment OUT of your account.',
    saferDecision:
      'Stop now: do not enter your UPI PIN, share an OTP, or approve any payment request to receive money — entering a UPI PIN approves a payment OUT of your account.',
    preventSteps: [
      'Do not enter your UPI PIN, share an OTP, or approve any collect request claiming you need to verify to receive a refund, prize, or cashback.',
      'Remember: you never need to enter a UPI PIN to receive money — entering it approves a payment OUT of your account.',
      'Check any real refund or cashback status directly inside the official shopping, service, or banking app you used.',
      'If you already entered your PIN or lost money, contact your bank immediately, call 1930, and file a report at cybercrime.gov.in (plain text address — type it yourself).',
    ],
  },
  stage1SampleLabels: {
    'sample-refund-pin-trap': {
      label: 'Refund PIN Approval Trap (Fictional)',
      note: 'Fictional refund alert asking you to approve a UPI request and enter your UPI PIN to receive money.',
    },
    'sample-parcel-fee-link': {
      label: 'Parcel Delivery Fee Link (Fictional)',
      note: 'Fictional courier notice pushing a lookalike link and redelivery fee with urgent timing.',
    },
  },
};

const STAGE1_HI: Stage1CopyBundle = {
  playbookBadge: 'प्लेबुक',
  playbookHeading: 'स्कैम प्लेबुक मिलान',
  playbookResemblesPrefix: 'इस पैटर्न से मिलता-जुलता है:',
  playbookEvidenceHeading: 'मेल खाने वाले सबूत',
  playbookNextHeading: 'आमतौर पर इसके बाद क्या होता है',
  playbookStopHeading: 'आपका सुरक्षित रुकने का बिंदु',
  playbookDisclaimer:
    'प्लेबुक नोट्स उन सामान्य पैटर्न को बताते हैं जिनका स्कैम अक्सर पालन करते हैं। हर स्कैम किसी तय पैटर्न का पालन नहीं करता, और कोई मिलान न होने का मतलब सुरक्षित होना नहीं है।',
  playbookNoMatchNote:
    'इन संकेतों से कोई विशेष प्लेबुक पैटर्न मेल नहीं खाया। हर स्कैम किसी तय पैटर्न का पालन नहीं करता, और कोई मिलान न होने का मतलब सुरक्षित होना नहीं है।',
  shownInEnglishBadge: 'अंग्रेज़ी में दिखाया गया (Shown in English)',
  playbooks: {
    refund_pin_trap: {
      name: 'रिफंड या इनाम में "पैसे प्राप्त करने" के नाम पर PIN / मंजूरी का जाल',
      whatUsuallyComesNext: [
        'भेजने वाला आमतौर पर "रिफंड" या "इनाम" के नाम पर UPI कलेक्ट रिक्वेस्ट, अप्रूवल प्रॉम्प्ट या QR कोड भेजता है।',
        'UPI PIN डालने या अनुरोध मंजूर करने पर पैसे खाते में आने के बजाय आपके खाते से बाहर निकल जाते हैं।',
        'ठग आमतौर पर "तकनीकी समस्या" बताकर दूसरी बार फिर से मंजूरी देने का दबाव डालते हैं।',
      ],
      safeStopPoint:
        'किसी भी भुगतान अनुरोध को मंजूर करने या UPI PIN डालने से पहले रुक जाएं — पैसे प्राप्त करने के लिए कभी UPI PIN नहीं डालना पड़ता।',
    },
    kyc_account_block: {
      name: 'खाता बंद या KYC अलर्ट के नाम पर लिंक और OTP मांगना',
      whatUsuallyComesNext: [
        'लिंक आमतौर पर एक नकली वेरिफिकेशन पेज खोलता है जहाँ लॉगिन, कार्ड विवरण या पहचान की जानकारी मांगी जाती है।',
        'विवरण या OTP डालते ही ठग आमतौर पर खाते में लॉगिन कर लेते हैं या अनधिकृत लेन-देन मंजूर कर लेते हैं।',
        'आपको जांचने का मौका दिए बिना एक और कोड मांगने के लिए तुरंत कॉल या संदेश आ सकते हैं।',
      ],
      safeStopPoint:
        'लिंक पर क्लिक करने या OTP साझा करने से पहले रुकें और अपने आधिकारिक ऐप में सीधे खाते की स्थिति जांचें।',
    },
    upfront_fee_offer: {
      name: 'अग्रिम शुल्क वाला ऑफर (इनाम, नौकरी, लोन या निवेश)',
      whatUsuallyComesNext: [
        'शुरुआती "वेरिफिकेशन", "प्रोसेसिंग" या "रजिस्ट्रेशन" शुल्क देने के बाद भी वादा किया गया पैसा नहीं मिलता।',
        'ठग आमतौर पर और पैसे लेने के लिए "टैक्स", "क्लियरेंस" या "अनलॉक" जैसे नए शुल्क बताते हैं।',
        'और भुगतान से मना करने पर संपर्क आमतौर पर बंद हो जाता है।',
      ],
      safeStopPoint:
        'कोई भी अग्रिम शुल्क देने से पहले रुकें — असली इनाम, नौकरी या लोन में पैसे पाने के लिए पहले भुगतान नहीं करना पड़ता।',
    },
    authority_fear_secrecy: {
      name: 'अधिकारी बनकर डर, गोपनीयता और रिमोट-ऐप या ट्रांसफर का दबाव',
      whatUsuallyComesNext: [
        'नकली अधिकारी आमतौर पर लाइव कॉल पर बने रहने और किसी को न बताने का दबाव डालते हैं ताकि परिवार आपको चेतावनी न दे सके।',
        'वे आमतौर पर रिमोट-एक्सेस ऐप इंस्टॉल करने या "वेरिफिकेशन" खाते में पैसे भेजने के लिए कहते हैं।',
        'रुकने या स्वतंत्र जांच की बात करने पर धमकियाँ और बढ़ जाती हैं।',
      ],
      safeStopPoint:
        'तुरंत कॉल काटें या जवाब देना बंद करें, कोई रिमोट ऐप इंस्टॉल न करें, पैसे न भेजें और किसी भरोसेमंद परिजन से बात करें।',
    },
    parcel_delivery_fee: {
      name: 'पार्सल या डिलीवरी शुल्क वाला लिंक',
      whatUsuallyComesNext: [
        'लिंक आमतौर पर नकली ट्रैकिंग पेज पर ले जाता है जहाँ छोटा सा री-डिलीवरी या पता अपडेट शुल्क मांगा जाता है।',
        'उस पेज पर कार्ड, बैंकिंग या UPI विवरण डालने से बड़े अनधिकृत लेन-देन का खतरा बढ़ जाता है।',
        'नकली पेज इसके बाद छिपे हुए बड़े भुगतान के लिए OTP भी मांग सकता है।',
      ],
      safeStopPoint:
        'डिलीवरी लिंक खोलने या कोई शुल्क देने से पहले रुकें और जिस शॉपिंग ऐप से ऑर्डर किया है, सीधे उसी में स्थिति जांचें।',
    },
    family_friend_emergency: {
      name: 'अज्ञात नंबर से परिवार या मित्र के नाम पर आपातकालीन पैसे की मांग',
      whatUsuallyComesNext: [
        'भेजने वाला आमतौर पर कहता है कि उसका फ़ोन खराब या खो गया है इसलिए वह वॉइस कॉल नहीं उठा सकता।',
        'वे किसी अचानक बिल या आपात स्थिति के लिए अलग UPI ID या खाते में तुरंत पैसे भेजने का दबाव डालते हैं।',
        'एक भुगतान के बाद वे जांच से पहले और पैसे मांग सकते हैं।',
      ],
      safeStopPoint:
        'पैसे भेजने से पहले रुकें और अपने परिजन या मित्र के पहले से सेव किए गए पुराने नंबर पर खुद कॉल करके पुष्टि करें।',
    },
  },
  pinTrapRule: {
    factorName: 'पैसे "प्राप्त करने" के लिए UPI PIN, OTP या मंजूरी की मांग',
    explanation:
      'पैसे प्राप्त करने के लिए आपको कभी UPI PIN डालने की ज़रूरत नहीं होती। PIN डालने से आपके खाते से पैसे बाहर जाने की मंजूरी मिलती है।',
    saferDecision:
      'अभी रुकें: पैसे प्राप्त करने के लिए अपना UPI PIN न डालें, OTP न बताएं और कोई भुगतान अनुरोध मंजूर न करें — UPI PIN डालने से आपके खाते से पैसे बाहर जाते हैं।',
    preventSteps: [
      'रिफंड, इनाम या कैशबैक पाने के नाम पर PIN या OTP मांगने वाले किसी भी UPI अनुरोध को अस्वीकार या अनदेखा करें।',
      'याद रखें: पैसे प्राप्त करने के लिए आपको कभी UPI PIN डालने की ज़रूरत नहीं होती — PIN डालने से आपके खाते से पैसे बाहर जाने की मंजूरी मिलती है।',
      'किसी भी वास्तविक रिफंड की स्थिति सीधे उसी आधिकारिक शॉपिंग, सेवा या बैंक ऐप में जांचें।',
      'यदि आपने पहले ही PIN डाल दिया है या पैसे कट गए हैं, तो तुरंत अपने बैंक से संपर्क करें, 1930 पर कॉल करें और cybercrime.gov.in पर रिपोर्ट करें।',
    ],
  },
  stage1SampleLabels: {
    'sample-refund-pin-trap': {
      label: 'रिफंड PIN मंजूरी जाल (काल्पनिक)',
      note: 'काल्पनिक रिफंड संदेश जो पैसे प्राप्त करने के नाम पर UPI अनुरोध मंजूर करने और UPI PIN डालने को कहता है।',
    },
    'sample-parcel-fee-link': {
      label: 'पार्सल डिलीवरी शुल्क लिंक (काल्पनिक)',
      note: 'काल्पनिक कूरियर नोटिस जो जल्दी कार्रवाई के दबाव में नकली लिंक और री-डिलीवरी शुल्क मांगता है।',
    },
  },
};

const STAGE1_TE: Stage1CopyBundle = {
  playbookBadge: 'ప్లేబుక్',
  playbookHeading: 'స్కామ్ ప్లేబుక్ సరిపోలిక',
  playbookResemblesPrefix: 'ఈ నమూనాను పోలి ఉంది:',
  playbookEvidenceHeading: 'సరిపోలిన ఆధారాలు',
  playbookNextHeading: 'సాధారణంగా దీని తర్వాత ఏమి జరుగుతుంది',
  playbookStopHeading: 'మీ సురక్షిత నిలిపివేత స్థానం',
  playbookDisclaimer:
    'ప్లేబుక్ గమనికలు మోసాలు సాధారణంగా అనుసరించే నమూనాలను వివరిస్తాయి. ప్రతి మోసం ఒకే నమూనాను అనుసరించదు, మరియు సరిపోలిక లేకపోవడం సురక్షితమని అర్థం కాదు.',
  playbookNoMatchNote:
    'ఈ సంకేతాలకు ప్రత్యేక ప్లేబుక్ నమూనా సరిపోలలేదు. ప్రతి మోసం ఒకే నమూనాను అనుసరించదు, మరియు సరిపోలిక లేకపోవడం సురక్షితమని అర్థం కాదు.',
  shownInEnglishBadge: 'ఇంగ్లీషులో చూపబడింది (Shown in English)',
  playbooks: {
    refund_pin_trap: {
      name: 'రిఫండ్ లేదా బహుమతి "డబ్బు పొందడానికి" PIN / ఆమోదం ఉచ్చు',
      whatUsuallyComesNext: [
        'పంపినవారు సాధారణంగా "రిఫండ్" లేదా "బహుమతి" పేరుతో UPI కలెక్ట్ అభ్యర్థన, ఆమోదం ప్రాంప్ట్ లేదా QR కోడ్ పంపుతారు.',
        'UPI PIN నమోదు చేయడం లేదా అభ్యర్థనను ఆమోదించడం వల్ల మీ ఖాతాలోకి డబ్బు రాకుండా, మీ ఖాతా నుండి డబ్బు బయటకు వెళుతుంది.',
        'మోసగాళ్లు సాధారణంగా "సాంకేతిక లోపం" అని చెప్పి మళ్ళీ ఆమోదించమని ఒత్తిడి చేస్తారు.',
      ],
      safeStopPoint:
        'ఏ చెల్లింపు అభ్యర్థనను ఆమోదించే లేదా UPI PIN నమోదు చేసే ముందు ఆగండి — డబ్బు పొందడానికి మీకు ఎప్పుడూ UPI PIN అవసరం లేదు.',
    },
    kyc_account_block: {
      name: 'ఖాతా బ్లాక్ లేదా KYC హెచ్చరికతో లింక్ మరియు OTP ఒత్తిడి',
      whatUsuallyComesNext: [
        'లింక్ సాధారణంగా లాగిన్ వివరాలు, కార్డు సమాచారం లేదా గుర్తింపు వివరాలు అడిగే నకిలీ పేజీని తెరుస్తుంది.',
        'వివరాలు లేదా OTP ఇచ్చిన తర్వాత, మోసగాళ్లు ఖాతాలోకి ప్రవేశించి అనధికార బదిలీలు చేయవచ్చు.',
        'మీరు నిర్ధారించుకునే లోపే మరో కోడ్ చెప్పమని అత్యవసర సందేశాలు లేదా కాల్స్ రావచ్చు.',
      ],
      safeStopPoint:
        'లింక్ నొక్కే లేదా OTP పంచుకునే ముందు ఆగి, మీ అధికారిక యాప్‌లో నేరుగా ఖాతా స్థితిని సరిచూసుకోండి.',
    },
    upfront_fee_offer: {
      name: 'ముందస్తు రుసుము ఆఫర్ (బహుమతి, ఉద్యోగం, లోన్ లేదా పెట్టుబడి)',
      whatUsuallyComesNext: [
        'మొదటి "వెరిఫికేషన్", "ప్రాసెసింగ్" లేదా "రిజిస్ట్రేషన్" రుసుము చెల్లించిన తర్వాత కూడా చెప్పిన డబ్బు రాదు.',
        'మోసగాళ్లు సాధారణంగా "పన్ను", "క్లియరెన్స్" లేదా "అన్‌లాక్" పేరుతో మరిన్ని రుసుములు అడుగుతారు.',
        'మరింత చెల్లించడానికి నిరాకరించిన తర్వాత సంప్రదింపు సాధారణంగా ఆగిపోతుంది.',
      ],
      safeStopPoint:
        'ఏ ముందస్తు రుసుము చెల్లించే ముందు ఆగండి — అసలైన బహుమతులు, ఉద్యోగాలు లేదా లోన్ల కోసం ముందుగా డబ్బు చెల్లించాల్సిన అవసరం లేదు.',
    },
    authority_fear_secrecy: {
      name: 'అధికారుల వేషంలో భయం, రహస్యం మరియు రిమోట్-యాప్ లేదా బదిలీ ఒత్తిడి',
      whatUsuallyComesNext: [
        'నకిలీ అధికారులు సాధారణంగా లైవ్ కాల్‌లోనే ఉండమని మరియు ఎవరికీ చెప్పవద్దని ఒత్తిడి చేస్తారు, తద్వారా కుటుంబం మిమ్మల్ని హెచ్చరించలేకపోతుంది.',
        'రిమోట్-యాక్సెస్ యాప్ ఇన్‌స్టాల్ చేయమని లేదా "వెరిఫికేషన్" ఖాతాకు డబ్బు బదిలీ చేయమని అడుగుతారు.',
        'ఆగాలని లేదా విడిగా నిర్ధారించుకోవాలని అడిగితే బెదిరింపులు పెరుగుతాయి.',
      ],
      safeStopPoint:
        'వెంటనే కాల్ కట్ చేయండి లేదా సమాధానం ఇవ్వడం ఆపండి, రిమోట్ యాప్ ఇన్‌స్టాల్ చేయకండి, డబ్బు పంపకండి మరియు నమ్మకమైన కుటుంబ సభ్యులతో మాట్లాడండి.',
    },
    parcel_delivery_fee: {
      name: 'పార్సెల్ లేదా డెలివరీ రుసుము లింక్',
      whatUsuallyComesNext: [
        'లింక్ సాధారణంగా చిన్న రీడెలివరీ లేదా చిరునామా అప్‌డేట్ రుసుము అడిగే నకిలీ ట్రాకింగ్ పేజీకి తీసుకెళుతుంది.',
        'ఆ పేజీలో కార్డు, బ్యాంకింగ్ లేదా UPI వివరాలు ఇవ్వడం వల్ల పెద్ద అనధికార చెల్లింపుల ప్రమాదం ఏర్పడుతుంది.',
        'తర్వాత దాచిన పెద్ద చెల్లింపును పూర్తి చేయడానికి OTP కూడా అడగవచ్చు.',
      ],
      safeStopPoint:
        'డెలివరీ లింక్ తెరిచే లేదా రుసుము చెల్లించే ముందు ఆగి, మీరు ఆర్డర్ చేసిన షాపింగ్ యాప్‌లో నేరుగా స్థితిని చూడండి.',
    },
    family_friend_emergency: {
      name: 'తెలియని నంబర్ నుండి కుటుంబం లేదా స్నేహితుల అత్యవసర డబ్బు అభ్యర్థన',
      whatUsuallyComesNext: [
        'పంపినవారు సాధారణంగా తమ ఫోన్ పాడైందని లేదా పోయిందని చెప్పి వాయిస్ కాల్ మాట్లాడలేమంటారు.',
        'అత్యవసర బిల్లు లేదా ఆపద కోసం వేరే UPI ID లేదా ఖాతాకు వెంటనే డబ్బు పంపమని తొందరపెడతారు.',
        'ఒకసారి పంపిన తర్వాత మీరు నిర్ధారించుకునే లోపే మళ్ళీ అడగవచ్చు.',
      ],
      safeStopPoint:
        'డబ్బు పంపే ముందు ఆగి, మీ కుటుంబ సభ్యుడు లేదా స్నేహితుడి ముందుగా సేవ్ చేసిన పాత నంబర్‌కు మీరే కాల్ చేసి నిర్ధారించుకోండి.',
    },
  },
  pinTrapRule: {
    factorName: 'డబ్బు "పొందడానికి" UPI PIN, OTP లేదా ఆమోదం అడగడం',
    explanation:
      'డబ్బు పొందడానికి మీరు ఎప్పుడూ UPI PIN నమోదు చేయాల్సిన అవసరం లేదు. దానిని నమోదు చేస్తే మీ ఖాతా నుండి డబ్బు బయటకు వెళ్లే చెల్లింపు ఆమోదించబడుతుంది.',
    saferDecision:
      'ఇప్పుడే ఆగండి: డబ్బు పొందడానికి మీ UPI PIN నమోదు చేయవద్దు, OTP చెప్పవద్దు మరియు ఏ చెల్లింపు అభ్యర్థనను ఆమోదించవద్దు — UPI PIN నమోదు చేస్తే మీ ఖాతా నుండి డబ్బు బయటకు వెళుతుంది.',
    preventSteps: [
      'రిఫండ్, బహుమతి లేదా క్యాష్‌బ్యాక్ పొందడానికి PIN లేదా OTP అడిగే ఏ UPI కలెక్ట్ అభ్యర్థననైనా తిరస్కరించండి లేదా పట్టించుకోవద్దు.',
      'గుర్తుంచుకోండి: డబ్బు పొందడానికి మీరు ఎప్పుడూ UPI PIN నమోదు చేయాల్సిన అవసరం లేదు — దానిని నమోదు చేస్తే మీ ఖాతా నుండి డబ్బు బయటకు వెళుతుంది.',
      'అసలైన రిఫండ్ స్థితిని మీరు ఉపయోగించిన అధికారిక షాపింగ్, సేవ లేదా బ్యాంక్ యాప్‌లో నేరుగా తనిఖీ చేయండి.',
      'మీరు ఇప్పటికే PIN నమోదు చేసి ఉంటే లేదా డబ్బు పోయినట్లయితే, వెంటనే మీ బ్యాంక్‌ను సంప్రదించండి, 1930 కు కాల్ చేయండి మరియు cybercrime.gov.in లో ఫిర్యాదు చేయండి.',
    ],
  },
  stage1SampleLabels: {
    'sample-refund-pin-trap': {
      label: 'రిఫండ్ PIN ఆమోదం ఉచ్చు (కల్పిత ఉదాహరణ)',
      note: 'డబ్బు పొందడానికి UPI అభ్యర్థనను ఆమోదించి UPI PIN నమోదు చేయమని అడిగే కల్పిత రిఫండ్ సందేశం.',
    },
    'sample-parcel-fee-link': {
      label: 'పార్సెల్ డెలివరీ రుసుము లింక్ (కల్పిత ఉదాహరణ)',
      note: 'త్వరిత ఒత్తిడితో నకిలీ లింక్ మరియు రీడెలివరీ రుసుము అడిగే కల్పిత కొరియర్ నోటీసు.',
    },
  },
};

export function getStage1Copy(lang: LanguageCode): {
  copy: Stage1CopyBundle;
  shownInEnglish: boolean;
  shownInEnglishLabel: string;
} {
  if (lang === 'en') {
    return {
      copy: STAGE1_EN,
      shownInEnglish: false,
      shownInEnglishLabel: STAGE1_EN.shownInEnglishBadge,
    };
  }
  if (lang === 'hi') {
    return {
      copy: STAGE1_HI,
      shownInEnglish: false,
      shownInEnglishLabel: STAGE1_HI.shownInEnglishBadge,
    };
  }
  if (lang === 'te') {
    return {
      copy: STAGE1_TE,
      shownInEnglish: false,
      shownInEnglishLabel: STAGE1_TE.shownInEnglishBadge,
    };
  }
  return {
    copy: STAGE1_EN,
    shownInEnglish: true,
    shownInEnglishLabel: STAGE1_EN.shownInEnglishBadge,
  };
}
