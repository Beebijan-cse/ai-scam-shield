export interface LocalizedRuleText {
  factorName: string;
  explanation: string;
}

export type RuleCopyMap = Record<string, LocalizedRuleText>;

export const RULE_COPY_A: Record<'en' | 'hi' | 'bn' | 'mr', RuleCopyMap> = {
  en: {
    phish_credential_request: {
      factorName: 'Request for OTP, PIN, password, or bank card details',
      explanation:
        'Legitimate banks, apps, and government offices never ask you to share an OTP, UPI PIN, MPIN, CVV, ATM PIN, or password by message or reply.',
    },
    phish_remote_app: {
      factorName: 'Request to install a remote-access or screen-sharing app',
      explanation:
        'Scammers use remote-access apps like AnyDesk, TeamViewer, or QuickSupport to view your screen, read OTPs, and take control of banking apps.',
    },
    phish_kyc_account_lock: {
      factorName: 'KYC expiry or account suspension lure',
      explanation:
        'Threatening immediate KYC expiry or account blocking is a common tactic to rush you into clicking a fake link instead of checking your official app.',
    },
    web_fake_login_form: {
      factorName: 'Webpage prompt asking for NetBanking login, Customer ID, or card credentials',
      explanation:
        'Fake bank and KYC websites often ask you to type your Customer ID, NetBanking password, Card Number, CVV, and OTP all on one form to take over your account.',
    },
    offer_advance_fee: {
      factorName: 'Upfront fee required to unlock a prize, refund, or job',
      explanation:
        'Genuine rewards, cashbacks, and jobs never ask you to pay a verification, processing, or registration fee first to receive money.',
    },
    offer_prize_lottery: {
      factorName: 'Unsolicited prize, lottery, or large cashback claim',
      explanation:
        'Unexpected announcements claiming you won a lottery, jackpot, or large festival cashback are frequently used as bait to steal money or personal details.',
    },
    offer_unrealistic_earning: {
      factorName: 'Unrealistic guaranteed daily income or easy task earnings',
      explanation:
        'Promises of unusually high daily payouts for simple home tasks or guaranteed investment returns are hallmarks of prepaid-task and fake-offer scams.',
    },
    email_risky_attachment: {
      factorName: 'Lure to download or open a high-risk file (.apk, .zip, .exe, .html)',
      explanation:
        'Asking you to install an .apk app or open a .zip, .exe, or .html file sent by message or email can install spyware that steals OTPs and banking logins.',
    },
    se_urgency: {
      factorName: 'High-pressure time limit or urgency language',
      explanation:
        'Artificial deadlines like "within 2 hours", "within 30 minutes", or "final notice" are used to make you act quickly before you can pause and verify.',
    },
    se_fear_threat: {
      factorName: 'Threat of arrest, police action, or service disconnection',
      explanation:
        'Threats of arrest warrants, illegal parcel cases, legal action, or sudden electricity/bank cutoffs are designed to trigger panic so you comply without checking.',
    },
    se_fake_authority: {
      factorName: 'Claim of government, law-enforcement, or regulator authority',
      explanation:
        'Scammers often invoke official names like Cyber Cell, Telecom Department, Police, RBI, or Income Tax to intimidate victims into obeying.',
    },
    se_secrecy_isolation: {
      factorName: 'Demand for secrecy or staying on a live call',
      explanation:
        'Asking you not to tell family members or to stay on a video call is a classic isolation tactic ("digital arrest" scam) meant to stop anyone from warning you.',
    },
    se_unusual_payment: {
      factorName: 'Unusual payment instruction (personal UPI, QR to receive, or gift card)',
      explanation:
        'You never need to scan a QR code, enter a UPI PIN, buy gift cards, or send money to a personal UPI ID to receive a refund or reward.',
    },
    url_mismatched_text: {
      factorName: 'Visible link label does not match the actual destination domain',
      explanation:
        'The displayed website name is different from the real web address it points to, a common phishing disguise.',
    },
    url_punycode: {
      factorName: 'Punycode (xn--) lookalike internationalized domain',
      explanation:
        'This web address uses "xn--" encoding, which scammers sometimes use to disguise lookalike characters as a familiar brand name.',
    },
    url_ip_host: {
      factorName: 'Web address uses a raw numeric IP address instead of a domain name',
      explanation:
        'Official banks, stores, and government portals use recognized domain names, not raw numeric IP addresses.',
    },
    url_shortener: {
      factorName: 'Shortened link hides the real destination website',
      explanation:
        'Shortened links conceal where they actually go, making it hard to verify whether the destination is trustworthy before clicking.',
    },
    url_at_userinfo: {
      factorName: 'Web address contains "@" symbol to disguise the true host',
      explanation:
        'In a URL, browsers ignore text before "@" and connect to the domain after it—a trick used to make fake links look official.',
    },
    url_lookalike_brand: {
      factorName: 'Lookalike or unofficial domain impersonating a trusted brand',
      explanation:
        'This web address includes a well-known brand name inside an unofficial domain structure rather than the genuine organization website.',
    },
    url_odd_tld: {
      factorName: 'Unusual or frequently abused domain ending',
      explanation:
        'This unusual web ending is rarely used by legitimate banks, delivery services, or government portals and is frequently seen in disposable scam links.',
    },
    url_excessive_subdomains: {
      factorName: 'Excessive chained subdomains in web address',
      explanation:
        'Stacking many words before the real domain name is often used to push the true website owner out of sight on a phone screen.',
    },
    url_insecure_sensitive: {
      factorName: 'Unencrypted http:// link asking for login, KYC, or payment action',
      explanation:
        'This link uses unencrypted "http://" alongside sensitive banking or verification wording, which legitimate financial portals do not do.',
    },
    email_freemail_impersonation: {
      factorName: 'Free personal email domain claiming to be an official institution',
      explanation:
        'Official banks, tax offices, and government agencies send from verified institutional domains, not free personal email addresses.',
    },
    email_display_domain_mismatch: {
      factorName: 'Sender display name does not match the email domain',
      explanation:
        'Anyone can type an official-looking display name even when sending from an unrelated personal email address.',
    },
  },
  hi: {
    phish_credential_request: {
      factorName: 'OTP, PIN, पासवर्ड या बैंक कार्ड विवरण की मांग',
      explanation:
        'असली बैंक, ऐप या सरकारी दफ्तर कभी भी मैसेज या कॉल पर OTP, UPI PIN, CVV या पासवर्ड नहीं मांगते।',
    },
    phish_remote_app: {
      factorName: 'रिमोट-एक्सेस या स्क्रीन-शेयरिंग ऐप इंस्टॉल करने का दबाव',
      explanation:
        'ठग AnyDesk या TeamViewer जैसे ऐप से आपकी स्क्रीन और OTP देखकर बैंक खाते से पैसे निकाल सकते हैं।',
    },
    phish_kyc_account_lock: {
      factorName: 'KYC समाप्त होने या खाता/सिम बंद करने का डर',
      explanation:
        'तुरंत खाता बंद होने की धमकी देकर आपको नकली लिंक पर क्लिक करने के लिए उकसाया जाता है।',
    },
    web_fake_login_form: {
      factorName: 'वेबपेज पर नेटबैंकिंग लॉगिन, कस्टमर आईडी या कार्ड विवरण मांगना',
      explanation:
        'नकली बैंक वेबसाइटें एक ही फॉर्म में कस्टमर आईडी, पासवर्ड, CVV और OTP मांगकर खाता हैक करती हैं।',
    },
    offer_advance_fee: {
      factorName: 'इनाम, रिफंड या नौकरी के लिए पहले शुल्क मांगना',
      explanation:
        'असली इनाम, कैशबैक या नौकरी में पैसे पाने के लिए पहले कोई प्रोसेसिंग या सत्यापन शुल्क नहीं देना पड़ता।',
    },
    offer_prize_lottery: {
      factorName: 'बिना भाग लिए लॉटरी, इनाम या बड़े कैशबैक का दावा',
      explanation:
        'अचानक लॉटरी या बड़े इनाम की खबर अक्सर पैसे या निजी जानकारी ठगने का जाल होती है।',
    },
    offer_unrealistic_earning: {
      factorName: 'घर बैठे रोज़ाना असामान्य कमाई का लालच',
      explanation:
        'आसान काम के बदले हर दिन भारी गारंटीड कमाई का वादा टास्क और प्रीपेड स्कैम की पहचान है।',
    },
    email_risky_attachment: {
      factorName: 'खतरनाक फ़ाइल (.apk, .zip, .exe, .html) खोलने या इंस्टॉल करने का झांसा',
      explanation:
        'मैसेज या ईमेल से भेजी गई .apk या .zip फ़ाइल में मैलवेयर हो सकता है जो आपके OTP और पासवर्ड चुरा लेता है।',
    },
    se_urgency: {
      factorName: 'जल्दबाजी या समय-सीमा का दबाव',
      explanation:
        '“2 घंटे में” या “अंतिम चेतावनी” जैसी बातें आपको सोचने और जांचने से रोकने के लिए लिखी जाती हैं।',
    },
    se_fear_threat: {
      factorName: 'गिरफ्तारी, पुलिस कार्रवाई या बिजली कटने की धमकी',
      explanation:
        'डिजिटल अरेस्ट, वारंट या बिजली कटने का डर दिखाकर आपको घबराहट में गलत कदम उठाने पर मजबूर किया जाता है।',
    },
    se_fake_authority: {
      factorName: 'पुलिस, CBI, साइबर सेल, RBI या सरकारी विभाग का दावा',
      explanation:
        'ठग अक्सर बड़े सरकारी विभागों का नाम लेकर डर पैदा करते हैं ताकि आप बिना जांचे बात मान लें।',
    },
    se_secrecy_isolation: {
      factorName: 'किसी को न बताने या वीडियो कॉल पर बने रहने का दबाव',
      explanation:
        'परिवार से छिपाने या कॉल न काटने के लिए कहना “डिजिटल अरेस्ट” ठगी की पहचान है ताकि कोई आपको सावधान न कर सके।',
    },
    se_unusual_payment: {
      factorName: 'पैसे पाने के लिए QR स्कैन करने या निजी UPI पर भुगतान का निर्देश',
      explanation:
        'पैसे या रिफंड प्राप्त करने के लिए कभी QR कोड स्कैन करने या UPI PIN डालने की ज़रूरत नहीं होती।',
    },
    url_mismatched_text: {
      factorName: 'दिखने वाला लिंक नाम और असली वेब पता अलग होना',
      explanation:
        'लिंक पर लिखा नाम असली वेब पते से मेल नहीं खाता—यह फ़िशिंग की आम चाल है।',
    },
    url_punycode: {
      factorName: 'नकली दिखने वाला Punycode (xn--) वेब पता',
      explanation:
        '“xn--” कोडिंग का इस्तेमाल कई बार किसी जाने-माने ब्रांड जैसा नकली वेब पता दिखाने के लिए किया जाता है।',
    },
    url_ip_host: {
      factorName: 'वेबसाइट नाम के बजाय सीधे नंबर वाला IP पता',
      explanation:
        'असली बैंक और सरकारी पोर्टल हमेशा आधिकारिक डोमेन नाम का उपयोग करते हैं, न कि कच्चे IP नंबर का।',
    },
    url_shortener: {
      factorName: 'छोटा (shortened) लिंक जो असली वेबसाइट छिपाता है',
      explanation:
        'छोटे लिंक यह छिपा देते हैं कि वे आपको वास्तव में किस वेबसाइट पर ले जाएंगे।',
    },
    url_at_userinfo: {
      factorName: 'असली वेबसाइट छिपाने के लिए लिंक में "@" चिह्न का उपयोग',
      explanation:
        'ब्राउज़र "@" से पहले के हिस्से को अनदेखा कर बाद वाले पते पर जाता है—यह नकली लिंक को असली दिखाने की चाल है।',
    },
    url_lookalike_brand: {
      factorName: 'किसी भरोसेमंद ब्रांड जैसा नकली या अनधिकृत डोमेन',
      explanation:
        'इस लिंक में जाने-माने ब्रांड का नाम अनधिकृत डोमेन में जोड़ा गया है, यह असली आधिकारिक वेबसाइट नहीं है।',
    },
    url_odd_tld: {
      factorName: 'असामान्य या ठगी में ज़्यादा उपयोग होने वाला डोमेन अंत',
      explanation:
        'असली बैंक और सरकारी वेबसाइटें ऐसे अजीब डोमेन अंत का उपयोग नहीं करतीं।',
    },
    url_excessive_subdomains: {
      factorName: 'वेब पते में ज़रूरत से ज़्यादा सबडोमेन जोड़ना',
      explanation:
        'असली डोमेन से पहले कई शब्द जोड़कर फोन स्क्रीन पर असली मालिक का नाम छिपाया जाता है।',
    },
    url_insecure_sensitive: {
      factorName: 'लॉगिन या KYC के लिए असुरक्षित http:// लिंक',
      explanation:
        'असली बैंक पोर्टल लॉगिन या KYC के लिए बिना एन्क्रिप्शन वाले "http://" का उपयोग नहीं करते।',
    },
    email_freemail_impersonation: {
      factorName: 'मुफ़्त निजी ईमेल पते से सरकारी या बैंक अधिकारी होने का दावा',
      explanation:
        'असली बैंक और सरकारी विभाग सत्यापित आधिकारिक डोमेन से ईमेल भेजते हैं, मुफ़्त निजी ईमेल से नहीं।',
    },
    email_display_domain_mismatch: {
      factorName: 'भेजने वाले का नाम और ईमेल डोमेन मेल नहीं खाते',
      explanation:
        'कोई भी व्यक्ति किसी अलग निजी ईमेल से आधिकारिक जैसा नाम लिखकर ईमेल भेज सकता है।',
    },
  },
  bn: {
    phish_credential_request: {
      factorName: 'OTP, PIN, পাসওয়ার্ড বা ব্যাংক কার্ডের তথ্য চাওয়া হয়েছে',
      explanation:
        'আসল ব্যাংক বা সরকারি দপ্তর কখনোই মেসেজে OTP, UPI PIN, CVV বা পাসওয়ার্ড চায় না।',
    },
    phish_remote_app: {
      factorName: 'রিমোট-অ্যাক্সেস বা স্ক্রিন-শেয়ারিং অ্যাপ ইনস্টল করার অনুরোধ',
      explanation:
        'AnyDesk বা TeamViewer-এর মতো অ্যাপ দিয়ে প্রতারকরা আপনার স্ক্রিন ও OTP দেখে টাকা চুরি করতে পারে।',
    },
    phish_kyc_account_lock: {
      factorName: 'KYC মেয়াদ শেষ বা অ্যাকাউন্ট বন্ধ হওয়ার ভয় দেখানো',
      explanation:
        'তাৎক্ষণিক অ্যাকাউন্ট ব্লকের ভয় দেখিয়ে আপনাকে ভুয়া লিঙ্কে ক্লিক করাতে চাওয়া হয়।',
    },
    web_fake_login_form: {
      factorName: 'নেটব্যাংকিং লগইন, কাস্টমার আইডি বা কার্ডের তথ্য চাওয়া ওয়েবপেজ',
      explanation:
        'ভুয়া ব্যাংক ওয়েবসাইট একই ফর্মে পাসওয়ার্ড, কার্ড নম্বর, CVV ও OTP চেয়ে অ্যাকাউন্ট দখল করে।',
    },
    offer_advance_fee: {
      factorName: 'পুরস্কার, রিফান্ড বা চাকরির আগে অগ্রিম ফি চাওয়া',
      explanation:
        'আসল পুরস্কার বা চাকরির টাকা পেতে কখনো আগে প্রসেসিং বা যাচাইকরণ ফি দিতে হয় না।',
    },
    offer_prize_lottery: {
      factorName: 'অপ্রত্যাশিত লটারি, পুরস্কার বা বড় ক্যাশব্যাকের দাবি',
      explanation:
        'হঠাৎ লটারি বা বড় পুরস্কারের খবর সাধারণত টাকা বা ব্যক্তিগত তথ্য চুরির ফাঁদ।',
    },
    offer_unrealistic_earning: {
      factorName: 'ঘরে বসে অস্বাভাবিক দৈনিক আয়ের লোভ',
      explanation:
        'সহজ কাজে বিশাল নিশ্চিত আয়ের প্রতিশ্রুতি প্রিপেইড টাস্ক প্রতারণার পরিচিত লক্ষণ।',
    },
    email_risky_attachment: {
      factorName: 'ঝুঁকিপূর্ণ ফাইল (.apk, .zip, .exe, .html) ডাউনলোডের ফাঁদ',
      explanation:
        'অপরিচিত .apk বা .zip ফাইল খুললে ক্ষতিকর সফটওয়্যার ইনস্টল হয়ে OTP চুরি হতে পারে।',
    },
    se_urgency: {
      factorName: 'তাড়াহুড়ো বা কৃত্রিম সময়সীমার চাপ',
      explanation:
        '“২ ঘণ্টার মধ্যে” বা “শেষ সতর্কতা” লিখে আপনাকে যাচাই করার আগে দ্রুত কাজ করাতে চাওয়া হয়।',
    },
    se_fear_threat: {
      factorName: 'গ্রেপ্তার, পুলিশি মামলা বা বিদ্যুৎ বিচ্ছিন্ন হওয়ার হুমকি',
      explanation:
        'ডিজিটাল অ্যারেস্ট বা বিদ্যুৎ কাটার ভয় দেখিয়ে আতঙ্ক তৈরি করা প্রতারণার কৌশল।',
    },
    se_fake_authority: {
      factorName: 'পুলিশ, সিবিআই, সাইবার সেল বা সরকারি সংস্থার ভুয়া পরিচয়',
      explanation:
        'প্রতারকরা বড় সরকারি সংস্থার নাম নিয়ে ভয় দেখিয়ে কথা মানতে বাধ্য করে।',
    },
    se_secrecy_isolation: {
      factorName: 'কাউকে না বলা বা ভিডিও কলে থাকার চাপ',
      explanation:
        'পরিবারকে জানাতে নিষেধ করা “ডিজিটাল অ্যারেস্ট” প্রতারণার পরিচিত বিচ্ছিন্নকরণ কৌশল।',
    },
    se_unusual_payment: {
      factorName: 'টাকা পেতে QR স্ক্যান বা ব্যক্তিগত UPI-তে পাঠানোর নির্দেশ',
      explanation:
        'টাকা বা রিফান্ড পেতে কখনো QR কোড স্ক্যান বা UPI PIN দিতে হয় না।',
    },
    url_mismatched_text: {
      factorName: 'দৃশ্যমান লিঙ্কের নাম ও প্রকৃত ঠিকানা ভিন্ন',
      explanation:
        'লিঙ্কে দেখানো নামটি প্রকৃত ওয়েব ঠিকানার সাথে মেলে না—এটি ফিশিংয়ের ছদ্মবেশ।',
    },
    url_punycode: {
      factorName: 'Punycode (xn--) সদৃশ ভুয়া ডোমেইন',
      explanation:
        '“xn--” ব্যবহার করে পরিচিত ব্র্যান্ডের মতো দেখতে ভুয়া ঠিকানা বানানো হয়।',
    },
    url_ip_host: {
      factorName: 'ডোমেইন নামের বদলে সরাসরি IP সংখ্যার ঠিকানা',
      explanation:
        'আসল ব্যাংক বা সরকারি সাইট কখনো শুধু IP নম্বর ব্যবহার করে না।',
    },
    url_shortener: {
      factorName: 'সংক্ষিপ্ত লিঙ্ক যা প্রকৃত ওয়েবসাইট লুকিয়ে রাখে',
      explanation:
        'ছোট লিঙ্ক ক্লিক করার আগে আসল গন্তব্য বোঝা কঠিন করে তোলে।',
    },
    url_at_userinfo: {
      factorName: 'আসল ডোমেইন লুকাতে লিঙ্কে "@" চিহ্নের ব্যবহার',
      explanation:
        'ব্রাউজার "@" এর আগের অংশ বাদ দিয়ে পরের ঠিকানায় যায়—এটি প্রতারণার কৌশল।',
    },
    url_lookalike_brand: {
      factorName: 'পরিচিত ব্র্যান্ডের ছদ্মবেশে অননুমোদিত ডোমেইন',
      explanation:
        'এই ঠিকানায় পরিচিত ব্র্যান্ডের নাম থাকলেও এটি আসল অফিসিয়াল ওয়েবসাইট নয়।',
    },
    url_odd_tld: {
      factorName: 'অস্বাভাবিক বা প্রতারণায় বহুল ব্যবহৃত ডোমেইন শেষাংশ',
      explanation:
        'আসল ব্যাংক বা সরকারি পোর্টাল সাধারণত এমন অদ্ভুত ডোমেইন শেষাংশ ব্যবহার করে না।',
    },
    url_excessive_subdomains: {
      factorName: 'ওয়েব ঠিকানায় অতিরিক্ত সাবডোমেইন যোগ করা',
      explanation:
        'আসল ডোমেইনের আগে অনেক শব্দ বসিয়ে ফোনের স্ক্রিনে প্রকৃত মালিককে আড়াল করা হয়।',
    },
    url_insecure_sensitive: {
      factorName: 'লগইন বা KYC-এর জন্য অনিরাপদ http:// লিঙ্ক',
      explanation:
        'আসল আর্থিক সাইট সংবেদনশীল কাজের জন্য অনিরাপদ "http://" ব্যবহার করে না।',
    },
    email_freemail_impersonation: {
      factorName: 'ফ্রি ব্যক্তিগত ইমেইল থেকে সরকারি বা ব্যাংকের দাবি',
      explanation:
        'আসল ব্যাংক ও সরকারি দপ্তর যাচাইকৃত অফিসিয়াল ডোমেইন থেকে ইমেইল পাঠায়।',
    },
    email_display_domain_mismatch: {
      factorName: 'প্রেরকের প্রদর্শিত নাম ও ইমেইল ডোমেইন মেলে না',
      explanation:
        'অন্য কোনো ব্যক্তিগত ঠিকানা থেকেও যে কেউ অফিসিয়াল নাম লিখে ইমেইল পাঠাতে পারে।',
    },
  },
  mr: {
    phish_credential_request: {
      factorName: 'OTP, PIN, पासवर्ड किंवा बँक कार्ड माहितीची मागणी',
      explanation:
        'खऱ्या बँका किंवा सरकारी कार्यालये मेसेजवर कधीही OTP, UPI PIN, CVV किंवा पासवर्ड मागत नाहीत.',
    },
    phish_remote_app: {
      factorName: 'रिमोट-अ‍ॅक्सेस किंवा स्क्रीन-शेअरिंग अ‍ॅप बसवण्याचा आग्रह',
      explanation:
        'AnyDesk किंवा TeamViewer सारख्या अ‍ॅपद्वारे फसवणूक करणारे तुमची स्क्रीन आणि OTP पाहू शकतात.',
    },
    phish_kyc_account_lock: {
      factorName: 'KYC संपण्याची किंवा खाते बंद होण्याची भीती',
      explanation:
        'खाते तात्काळ बंद होईल अशी धमकी देऊन बनावट लिंकवर क्लिक करायला लावले जाते.',
    },
    web_fake_login_form: {
      factorName: 'नेटबँकिंग लॉगिन, कस्टमर आयडी किंवा कार्ड माहिती मागणारे वेबपेज',
      explanation:
        'बनावट बँक वेबसाइट एकाच फॉर्मवर पासवर्ड, CVV आणि OTP मागून खाते ताब्यात घेतात.',
    },
    offer_advance_fee: {
      factorName: 'बक्षीस, परतावा किंवा नोकरीसाठी आधी शुल्क मागणे',
      explanation:
        'खऱ्या बक्षिसासाठी किंवा नोकरीसाठी आधी प्रक्रिया किंवा नोंदणी शुल्क भरावे लागत नाही.',
    },
    offer_prize_lottery: {
      factorName: 'न मागता आलेली लॉटरी, बक्षीस किंवा मोठ्या कॅशबॅकचा दावा',
      explanation:
        'अचानक मोठे बक्षीस जिंकल्याचे संदेश बहुधा पैसे किंवा माहिती उकळण्याचा सापळा असतात.',
    },
    offer_unrealistic_earning: {
      factorName: 'घरी बसून असामान्य दैनंदिन उत्पन्नाचे आमिष',
      explanation:
        'सोप्या कामातून मोठ्या निश्चित कमाईचे आश्वासन ही ऑनलाइन टास्क फसवणुकीची खूण आहे.',
    },
    email_risky_attachment: {
      factorName: 'धोकादायक फाइल (.apk, .zip, .exe, .html) उघडण्याचे आमिष',
      explanation:
        'अनोळखी .apk किंवा .zip फाइलमधून स्पायवेअर येऊन तुमचे OTP व पासवर्ड चोरले जाऊ शकतात.',
    },
    se_urgency: {
      factorName: 'घाई किंवा कृत्रिम कालमर्यादेचा दबाव',
      explanation:
        '“तात्काळ” किंवा “अंतिम सूचना” या शब्दांनी तुम्हाला विचार व पडताळणी करण्यापासून रोखले जाते.',
    },
    se_fear_threat: {
      factorName: 'अटक, पोलिस कारवाई किंवा वीज खंडित करण्याची धमकी',
      explanation:
        'डिजिटल अरेस्ट किंवा वीज कापण्याची भीती दाखवून घाबरवणे ही फसवणुकीची पद्धत आहे.',
    },
    se_fake_authority: {
      factorName: 'पोलिस, सायबर सेल, प्राप्तिकर किंवा सरकारी संस्थेचा बनावट दावा',
      explanation:
        'फसवणूक करणारे सरकारी यंत्रणांची नावे वापरून भीती निर्माण करतात.',
    },
    se_secrecy_isolation: {
      factorName: 'कोणालाही न सांगण्याचा किंवा व्हिडिओ कॉलवर राहण्याचा आग्रह',
      explanation:
        'कुटुंबापासून लपवायला सांगणे ही “डिजिटल अरेस्ट” फसवणुकीची ठळक खूण आहे.',
    },
    se_unusual_payment: {
      factorName: 'पैसे मिळवण्यासाठी QR स्कॅन किंवा वैयक्तिक UPI वर पेमेंटची सूचना',
      explanation:
        'पैसे किंवा परतावा मिळवण्यासाठी कधीही QR कोड स्कॅन किंवा UPI PIN टाकावा लागत नाही.',
    },
    url_mismatched_text: {
      factorName: 'दिसणारे लिंक नाव आणि प्रत्यक्ष वेब पत्ता वेगळा आहे',
      explanation:
        'लिंकवर दाखवलेले नाव आणि प्रत्यक्ष वेबसाइट वेगळी असणे हे फिशिंगचे लक्षण आहे.',
    },
    url_punycode: {
      factorName: 'Punycode (xn--) बनावट सारखा दिसणारा डोमेन',
      explanation:
        '“xn--” कोडिंग वापरून परिचित ब्रँडसारखा बनावट वेब पत्ता तयार केला जाऊ शकतो.',
    },
    url_ip_host: {
      factorName: 'डोमेन नावाऐवजी थेट अंकीय IP पत्ता',
      explanation:
        'अधिकृत बँका आणि सरकारी पोर्टल थेट IP क्रमांक वापरत नाहीत.',
    },
    url_shortener: {
      factorName: 'खरी वेबसाइट लपवणारी छोटी (shortened) लिंक',
      explanation:
        'लहान केलेल्या लिंकमुळे खरी वेबसाइट कोणती आहे हे क्लिक करण्यापूर्वी कळत नाही.',
    },
    url_at_userinfo: {
      factorName: 'खरा पत्ता लपवण्यासाठी लिंकमध्ये "@" चिन्हाचा वापर',
      explanation:
        'ब्राउझर "@" आधीचा भाग दुर्लक्षित करून पुढच्या पत्त्यावर जातो—ही फसवी युक्ती आहे.',
    },
    url_lookalike_brand: {
      factorName: 'विश्वासार्ह ब्रँडसारखा दिसणारा अनधिकृत डोमेन',
      explanation:
        'या पत्त्यात प्रसिद्ध ब्रँडचे नाव असले तरी ती अधिकृत वेबसाइट नाही.',
    },
    url_odd_tld: {
      factorName: 'असामान्य किंवा फसवणुकीत वारंवार वापरला जाणारा डोमेन शेवट',
      explanation:
        'खऱ्या बँका आणि सरकारी संस्था असे असामान्य डोमेन शेवट वापरत नाहीत.',
    },
    url_excessive_subdomains: {
      factorName: 'वेब पत्त्यात गरजेपेक्षा जास्त सबडोमेन जोडणे',
      explanation:
        'खऱ्या डोमेनआधी अनेक शब्द टाकून फोनवर खरा मालक लपवला जातो.',
    },
    url_insecure_sensitive: {
      factorName: 'लॉगिन किंवा KYC साठी असुरक्षित http:// लिंक',
      explanation:
        'अधिकृत आर्थिक पोर्टल संवेदनशील कामांसाठी असुरक्षित "http://" वापरत नाहीत.',
    },
    email_freemail_impersonation: {
      factorName: 'मोफत वैयक्तिक ईमेलवरून अधिकृत संस्थेचा दावा',
      explanation:
        'अधिकृत बँका आणि सरकारी कार्यालये सत्यापित संस्थात्मक डोमेनवरूनच ईमेल पाठवतात.',
    },
    email_display_domain_mismatch: {
      factorName: 'पाठवणाऱ्याचे नाव आणि ईमेल डोमेन जुळत नाही',
      explanation:
        'कोणीही अनोळखी वैयक्तिक पत्त्यावरून अधिकृत वाटणारे नाव टाकून ईमेल पाठवू शकतो.',
    },
  },
};
