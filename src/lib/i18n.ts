export type Lang = "en" | "hi" | "mr";

export interface LocalizedMessage {
  id: string;
  tag: string;
  headline: string;
  body: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  comment: string;
}

export interface ScoreIdentity {
  title: string;
  tagline: string;
}

export interface TranslationDict {
  header: {
    contactUs: string;
  };
  scratch: {
    foilLine1: string;
    foilLine2: string;
    foilHint: string;
    instantFallback: string;
    messages: LocalizedMessage[];
  };
  relay: {
    readPreviousBtn: string;
    fromEarlierLabel: string;
    recentRider: string;
    sampleNote: string;
    loadingNote: string;
    fallbackNote: string;
    leaveTitle: string;
    leaveHint: string;
    quickChips: [string, string, string];
    inputPlaceholder: string;
    saveBtn: string;
    savingBtn: string;
    savedFeedback: string;
    addedLocalFeedback: string;
    invalidFeedback: string;
    moderatedFeedback: string;
  };
  quiz: {
    badge: string;
    title: string;
    subtitle: string;
    locked: string;
    selectHint: string;
    scorePrefix: string;
    questions: QuizQuestion[];
    identities: {
      low: ScoreIdentity;
      mid: ScoreIdentity;
      high: ScoreIdentity;
    };
  };
  scoreCard: {
    header: string;
    stamp: string;
    istTimeLabel: string;
    areaLabel: string;
    areaValue: string;
    scoreLabel: string;
    revealedMsgLabel: string;
    noteLabel: string;
    defaultGoodVibes: string;
    footerTag: string;
    downloadBtn: string;
    shareBtn: string;
    generatingBtn: string;
    downloadedStatus: string;
    sharedStatus: string;
    errorStatus: string;
  };
  about: {
    heading: string;
    body: string;
  };
  brands: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    popularBadge: string;
    tiers: {
      "20": { label: string; passengers: string; exposure: string; summary: string };
      "50": { label: string; passengers: string; exposure: string; summary: string };
      "100": { label: string; passengers: string; exposure: string; summary: string };
    };
    passengersLabel: string;
    exposureLabel: string;
    whatsappCta: string;
    mediaKitBtn: string;
    brandPlaceholder: string;
    personPlaceholder: string;
    contactPlaceholder: string;
    sendPrefix: string;
    sendSuffix: string;
    sending: string;
    requiredError: string;
    networkError: string;
  };
  proof: {
    metrics: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string }
    ];
    howHeading: string;
    steps: [
      { step: string; title: string; description: string },
      { step: string; title: string; description: string },
      { step: string; title: string; description: string }
    ];
    footerTagline: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationDict> = {
  en: {
    header: {
      contactUs: "Contact Us",
    },
    scratch: {
      foilLine1: "SCRATCH TO REVEAL",
      foilLine2: "YOUR RIDE MESSAGE",
      foilHint: "Swipe your finger across the foil",
      instantFallback: "Bumpy road? Tap to reveal instantly →",
      messages: [
        {
          id: "m1",
          tag: "MUMBAI AUTO FORTUNE",
          headline: "Rare cosmic alignment on your ride.",
          body: "Rare cosmic alignment: your auto driver knows the shortcut and didn't ask 'kidhar jaana hai' twice.",
        },
        {
          id: "m2",
          tag: "END OF DAY DISPATCH",
          headline: "You earned the unwind.",
          body: "You survived another Mumbai workday. Whether it's sea breeze or hot vada pav waiting next, you earned the unwind.",
        },
        {
          id: "m3",
          tag: "ZERO SURGE CLUB",
          headline: "Auto rides hit different.",
          body: "Night auto rides hit different. Cool breeze, zero surge pricing, and a driver keeping Mumbai moving.",
        },
        {
          id: "m4",
          tag: "TRAFFIC MULTITASKING",
          headline: "Pretending you're on schedule.",
          body: "Peak Mumbai multitasking: checking texts, dodging potholes, and pretending you're on schedule.",
        },
        {
          id: "m5",
          tag: "TRUST THE PROCESS",
          headline: "Mumbai traffic has its own plan.",
          body: "If your auto uncle takes a tiny detour, trust the process. Mumbai traffic has a mind of its own.",
        },
      ],
    },
    relay: {
      readPreviousBtn: "Read the previous rider's message",
      fromEarlierLabel: "From an earlier passenger",
      recentRider: "Recent rider",
      sampleNote: "Sample note",
      loadingNote: "Loading note...",
      fallbackNote: "Hope your driver takes the breezy lane and your chai is waiting.",
      leaveTitle: "Leave a message for the next rider",
      leaveHint: "Optional, max 90 characters. Tap a quick note or write your own.",
      quickChips: [
        "Have a smooth ride!",
        "Grab a cutting chai after",
        "You're right on time",
      ],
      inputPlaceholder: "Write a short note for the next passenger...",
      saveBtn: "Save to Receipt / Pass It On",
      savingBtn: "Saving...",
      savedFeedback: "Saved to your receipt & passed on!",
      addedLocalFeedback: "Added to your receipt!",
      invalidFeedback: "Please enter a short note (2–90 chars).",
      moderatedFeedback: "Let's keep notes friendly for the next passenger.",
    },
    quiz: {
      badge: "MUMBAIKAR CHECK",
      title: "Are you a true Mumbaikar?",
      subtitle: "Take this 60-second quiz to find out.",
      locked: "Locked",
      selectHint: "Select",
      scorePrefix: "Score",
      questions: [
        {
          id: "q1",
          question: "You've finished your pani puri. What do you get at the end?",
          options: ["Meetha puri", "Aloo slice", "Sukha puri"],
          correctIndex: 2,
          comment: "Not a freebie. A fundamental right.",
        },
        {
          id: "q2",
          question: "Which local train is impossible to get off once you board?",
          options: ["Virar fast", "Churchgate slow", "Borivali slow"],
          correctIndex: 0,
          comment: "Board at your own risk!",
        },
        {
          id: "q3",
          question: "When you say 'Ek cutting dena.' You'll get:",
          options: ["Half glass chai", "A haircut", "A local shortcut"],
          correctIndex: 0,
          comment: "Half the glass, double the gossip.",
        },
        {
          id: "q4",
          question: "In an auto 'meter down karo' means:",
          options: ["Start the meter", "Turn off the radio", "Slow down"],
          correctIndex: 0,
          comment: "Alexa play Meter Down by Adnan Sami.",
        },
        {
          id: "q5",
          question: "A proper vada pav is incomplete without?",
          options: ["Sukha garlic chutney", "Mayo", "Tomato ketchup"],
          correctIndex: 0,
          comment: "If you picked Mayo or ketchup, we need to talk.",
        },
      ],
      identities: {
        low: {
          title: "Lost in Transit",
          tagline: "Like a Mumbai monsoon forecast: confident, and completely wrong.",
        },
        mid: {
          title: "Cutting Chai Connoisseur",
          tagline: "Not the full glass yet, but the taste is right.",
        },
        high: {
          title: "Your Blood Group Is Vada Pav Positive",
          tagline: "Mumbai runs through your veins. Probably with extra chutney.",
        },
      },
    },
    scoreCard: {
      header: "MUMBAIKAR SCORE CARD",
      stamp: "METER ACTIVE • ZERO SURGE",
      istTimeLabel: "IST TIME:",
      areaLabel: "AREA:",
      areaValue: "Western Suburbs",
      scoreLabel: "QUIZ SCORE:",
      revealedMsgLabel: "REVEALED MESSAGE",
      noteLabel: "NOTE FOR NEXT RIDER",
      defaultGoodVibes: "PASSED ON GOOD VIBES",
      footerTag: "IN-AUTO TRANSIT MEDIA",
      downloadBtn: "Download Card (PNG)",
      shareBtn: "Share",
      generatingBtn: "Generating PNG...",
      downloadedStatus: "Score card PNG downloaded!",
      sharedStatus: "Shared!",
      errorStatus: "Tap & hold card or try again.",
    },
    about: {
      heading: "About Samne",
      body: "Samne places eye-level, backlit brand displays inside Mumbai auto-rickshaws so brands capture 12–15 minutes of uninterrupted passenger attention. Everyday rides become measurable QR-tracked engagement instead of fleeting exterior wraps.",
    },
    brands: {
      eyebrow: "For brands and agencies",
      heading: "Put your brand inside 50+ Mumbai autos",
      subcopy:
        "Commuters engage with what sits right in front of them. Run an illuminated, QR-tracked campaign with 12–15 minutes of eye-level attention per ride.",
      popularBadge: "Popular",
      tiers: {
        "20": {
          label: "20 Autos",
          passengers: "21,600",
          exposure: "~4,300+ hrs",
          summary: "Hyperlocal corridor test",
        },
        "50": {
          label: "50 Autos",
          passengers: "54,000",
          exposure: "~10,800+ hrs",
          summary: "Western Suburbs dominance",
        },
        "100": {
          label: "100 Autos",
          passengers: "1,08,000",
          exposure: "~21,600+ hrs",
          summary: "High-frequency city cluster blitz",
        },
      },
      passengersLabel: "Monthly captive passengers",
      exposureLabel: "Eye-level exposure",
      whatsappCta: "Book Pilot on WhatsApp",
      mediaKitBtn: "Request Media Kit & Pricing",
      brandPlaceholder: "Brand Name",
      personPlaceholder: "Person Name",
      contactPlaceholder: "Phone / Email",
      sendPrefix: "Send",
      sendSuffix: "-Auto Media Kit",
      sending: "Sending...",
      requiredError: "Brand Name, Person Name, and Phone / Email are required.",
      networkError: "Network error. Please try WhatsApp or retry.",
    },
    proof: {
      metrics: [
        { value: "500+", label: "Organic QR scans logged in 50-auto pilot" },
        { value: "12–15 Min", label: "Uninterrupted captive dwell time per ride" },
        { value: "100%", label: "Geotagged photo verification & live QR analytics" },
      ],
      howHeading: "How it works",
      steps: [
        {
          step: "01",
          title: "Backlit Creative Prep",
          description:
            "Share your campaign goal and QR destination. We format your artwork for high-contrast, glare-free illumination inside the cabin.",
        },
        {
          step: "02",
          title: "Eye-Level Cabin Rollout",
          description:
            "Installed directly facing passengers across active Mumbai auto routes within 72 hours, capturing 12–15 minutes of undivided ride time.",
        },
        {
          step: "03",
          title: "Verified Proof & Live Scans",
          description:
            "Track real-time QR engagement alongside geotagged installation photos for complete on-ground accountability.",
        },
      ],
      footerTagline: "Samne • Mumbai",
    },
  },
  hi: {
    header: {
      contactUs: "संपर्क करें",
    },
    scratch: {
      foilLine1: "मैसेज देखने के लिए",
      foilLine2: "यहाँ स्क्रैच करें",
      foilHint: "अपनी उंगली से फॉइल स्क्रैच करें",
      instantFallback: "रास्ता खराब है? तुरंत देखने के लिए टैप करें →",
      messages: [
        {
          id: "m1",
          tag: "मुंबई ऑटो फॉर्च्यून",
          headline: "आज सफर में किस्मत मेहरबान है।",
          body: "आज किस्मत साथ है: आपके ऑटो वाले को शॉर्टकट पता है और उन्होंने दो बार 'किधर जाना है' नहीं पूछा।",
        },
        {
          id: "m2",
          tag: "शाम का पैगाम",
          headline: "आज का सुकून आपका हक है।",
          body: "आपने मुंबई का एक और कामकाजी दिन पार कर लिया। आगे समंदर की हवा हो या गरम वड़ा पाव, यह सुकून आपका है।",
        },
        {
          id: "m3",
          tag: "जीरो सर्ज क्लब",
          headline: "रात का ऑटो सफर अलग ही होता है।",
          body: "रात के ऑटो सफर का मज़ा ही अलग है। ठंडी हवा, जीरो सर्ज प्राइसिंग और मुंबई को चलाते ड्राइवर।",
        },
        {
          id: "m4",
          tag: "ट्रैफिक मल्टीटास्किंग",
          headline: "समय पर पहुंचने का नाटक जारी है।",
          body: "असली मुंबई मल्टीटास्किंग: मैसेज चेक करना, गड्ढे बचाना और समय पर पहुंचने की एक्टिंग करना।",
        },
        {
          id: "m5",
          tag: "भरोसा रखें",
          headline: "मुंबई ट्रैफिक का अपना मूड है।",
          body: "अगर ऑटो अंकल छोटा सा चक्कर काट लें, तो भरोसा रखें। मुंबई के ट्रैफिक की अपनी ही मर्जी चलती है।",
        },
      ],
    },
    relay: {
      readPreviousBtn: "पिछले यात्री का मैसेज पढ़ें",
      fromEarlierLabel: "पिछले यात्री की ओर से",
      recentRider: "ताज़ा यात्री",
      sampleNote: "सैंपल नोट",
      loadingNote: "मैसेज लोड हो रहा है...",
      fallbackNote: "उम्मीद है आपका सफर सुहाना हो और आगे गरम चाय इंतज़ार कर रही हो।",
      leaveTitle: "अगले यात्री के लिए एक मैसेज छोड़ें",
      leaveHint: "वैकल्पिक, अधिकतम 90 अक्षर। जल्दी से एक विकल्प चुनें या खुद लिखें।",
      quickChips: [
        "आपका सफर शुभ हो!",
        "उतरने के बाद एक कटिंग चाय पीना",
        "आप बिल्कुल समय पर हैं",
      ],
      inputPlaceholder: "अगले यात्री के लिए छोटा सा नोट लिखें...",
      saveBtn: "रसीद में सेव करें / आगे भेजें",
      savingBtn: "सेव हो रहा है...",
      savedFeedback: "रसीद में सेव हुआ और आगे भेजा गया!",
      addedLocalFeedback: "आपकी रसीद में जुड़ गया!",
      invalidFeedback: "कृपया 2 से 90 अक्षरों का छोटा नोट लिखें।",
      moderatedFeedback: "कृपया अगले यात्री के लिए साफ और अच्छा संदेश लिखें।",
    },
    quiz: {
      badge: "मुंबईकर टेस्ट",
      title: "क्या आप असली मुंबईकर हैं?",
      subtitle: "जानने के लिए यह 60-सेकंड का क्विज़ खेलें।",
      locked: "लॉक",
      selectHint: "चुनें",
      scorePrefix: "स्कोर",
      questions: [
        {
          id: "q1",
          question: "पानी पूरी खत्म हो गई। आखिर में क्या मिलता है?",
          options: ["मीठी पूरी", "आलू स्लाइस", "सूखा पूरी"],
          correctIndex: 2,
          comment: "यह फ्रीबी नहीं, बुनियादी हक है।",
        },
        {
          id: "q2",
          question: "एक बार चढ़ने के बाद किस लोकल ट्रेन से उतरना नामुमकिन है?",
          options: ["विरार फास्ट", "चर्चगेट स्लो", "बोरीवली स्लो"],
          correctIndex: 0,
          comment: "अपने जोखिम पर ही चढ़ें!",
        },
        {
          id: "q3",
          question: "जब आप कहते हैं 'एक कटिंग देना', तो आपको क्या मिलता है?",
          options: ["आधा गिलास चाय", "हेयरकट", "लोकल शॉर्टकट"],
          correctIndex: 0,
          comment: "आधा गिलास, दोगुनी गपशप।",
        },
        {
          id: "q4",
          question: "ऑटो में 'मीटर डाउन करो' का मतलब क्या है?",
          options: ["मीटर चालू करना", "रेडियो बंद करना", "धीमे चलना"],
          correctIndex: 0,
          comment: "अदनान सामी का 'मीटर डाउन' याद आ गया।",
        },
        {
          id: "q5",
          question: "असली वड़ा पाव किसके बिना अधूरा है?",
          options: ["सूखी लहसुन चटनी", "मेयो", "टमाटर केचप"],
          correctIndex: 0,
          comment: "अगर आपने मेयो या केचप चुना, तो बात करनी पड़ेगी।",
        },
      ],
      identities: {
        low: {
          title: "सफर में खोए हुए",
          tagline: "मुंबई के मानसून पूर्वानुमान की तरह: आत्मविश्वास पूरा, पर अंदाज़ा गलत।",
        },
        mid: {
          title: "कटिंग चाय के पारखी",
          tagline: "अभी पूरा गिलास नहीं भरा, पर स्वाद बिल्कुल सही है।",
        },
        high: {
          title: "आपका ब्लड ग्रुप वड़ा पाव पॉज़िटिव है",
          tagline: "आपकी रगों में मुंबई दौड़ती है। शायद एक्स्ट्रा चटनी के साथ।",
        },
      },
    },
    scoreCard: {
      header: "मुंबईकर स्कोर कार्ड",
      stamp: "मीटर चालू • जीरो सर्ज",
      istTimeLabel: "समय (IST):",
      areaLabel: "क्षेत्र:",
      areaValue: "वेस्टर्न सबर्ब्स",
      scoreLabel: "क्विज़ स्कोर:",
      revealedMsgLabel: "आपका मैसेज",
      noteLabel: "अगले यात्री के लिए नोट",
      defaultGoodVibes: "अच्छी वाइब्स आगे भेजीं",
      footerTag: "इन-ऑटो ट्रांजिट मीडिया",
      downloadBtn: "कार्ड डाउनलोड करें (PNG)",
      shareBtn: "शेयर करें",
      generatingBtn: "PNG बन रहा है...",
      downloadedStatus: "स्कोर कार्ड PNG डाउनलोड हो गया!",
      sharedStatus: "शेयर किया गया!",
      errorStatus: "कार्ड को दबाकर रखें या फिर प्रयास करें।",
    },
    about: {
      heading: "Samne के बारे में",
      body: "Samne मुंबई के ऑटो-रिक्शा के अंदर आंखों के स्तर पर बैकलिट ब्रांड डिस्प्ले लगाता है, जिससे ब्रांड्स को 12–15 मिनट का निर्बाध यात्री ध्यान मिलता है। रोज़मर्रा के सफर मापने योग्य QR जुड़ाव बन जाते हैं।",
    },
    brands: {
      eyebrow: "ब्रांड्स और एजेंसियों के लिए",
      heading: "अपने ब्रांड को 50+ मुंबई ऑटो में पहुँचाएं",
      subcopy:
        "यात्री अपने ठीक सामने दिखने वाली चीज़ों से जुड़ते हैं। हर सफर में 12–15 मिनट के ध्यान के साथ QR-ट्रैक्ड अभियान चलाएं।",
      popularBadge: "लोकप्रिय",
      tiers: {
        "20": {
          label: "20 ऑटो",
          passengers: "21,600",
          exposure: "~4,300+ घंटे",
          summary: "हाइपरलोकल कॉरिडोर टेस्ट",
        },
        "50": {
          label: "50 ऑटो",
          passengers: "54,000",
          exposure: "~10,800+ घंटे",
          summary: "वेस्टर्न सबर्ब्स में मज़बूत पकड़",
        },
        "100": {
          label: "100 ऑटो",
          passengers: "1,08,000",
          exposure: "~21,600+ घंटे",
          summary: "हाई-फ़्रीक्वेंसी सिटी क्लस्टर अभियान",
        },
      },
      passengersLabel: "मासिक यात्री पहुंच",
      exposureLabel: "आंखों के स्तर पर समय",
      whatsappCta: "WhatsApp पर पायलट बुक करें",
      mediaKitBtn: "मीडिया किट और कीमत मांगें",
      brandPlaceholder: "ब्रांड का नाम",
      personPlaceholder: "आपका नाम",
      contactPlaceholder: "फ़ोन / ईमेल",
      sendPrefix: "भेजें:",
      sendSuffix: "ऑटो मीडिया किट",
      sending: "भेजा जा रहा है...",
      requiredError: "ब्रांड का नाम, आपका नाम और फ़ोन / ईमेल आवश्यक हैं।",
      networkError: "नेटवर्क त्रुटि। कृपया WhatsApp करें या पुनः प्रयास करें।",
    },
    proof: {
      metrics: [
        { value: "500+", label: "50-ऑटो पायलट में ऑर्गेनिक QR स्कैन" },
        { value: "12–15 Min", label: "प्रति सफर निर्बाध यात्री समय" },
        { value: "100%", label: "जियोटैग फ़ोटो और लाइव QR एनालिटिक्स" },
      ],
      howHeading: "यह कैसे काम करता है",
      steps: [
        {
          step: "01",
          title: "बैकलिट क्रिएटिव तैयारी",
          description:
            "अपना अभियान लक्ष्य और QR लिंक साझा करें। हम केबिन के अंदर साफ और चमक-रहित रोशनी के लिए आर्टवर्क तैयार करते हैं।",
        },
        {
          step: "02",
          title: "आंखों के स्तर पर केबिन रोलआउट",
          description:
            "72 घंटों के भीतर सक्रिय मुंबई ऑटो रूट्स में यात्रियों के ठीक सामने इंस्टॉल, जिससे हर सफर में 12–15 मिनट का पूरा ध्यान मिले।",
        },
        {
          step: "03",
          title: "प्रमाणित प्रूफ़ और लाइव स्कैन",
          description:
            "जियोटैग इंस्टॉलेशन फ़ोटो के साथ रीयल-टाइम QR जुड़ाव ट्रैक करें।",
        },
      ],
      footerTagline: "Samne • मुंबई",
    },
  },
  mr: {
    header: {
      contactUs: "संपर्क साधा",
    },
    scratch: {
      foilLine1: "संदेश पाहण्यासाठी",
      foilLine2: "येथे स्क्रॅच करा",
      foilHint: "बोटाने फॉइलवर स्क्रॅच करा",
      instantFallback: "खड्ड्यांचा रस्ता? झटपट पाहण्यासाठी टॅप करा →",
      messages: [
        {
          id: "m1",
          tag: "मुंबई ऑटो नशीब",
          headline: "आज प्रवासात नशीब जोरात आहे.",
          body: "आज दुर्मिळ योग: तुमच्या रिक्षावाल्याला शॉर्टकट माहिती आहे आणि त्यांनी दोनदा 'कुठे जायचंय' विचारलं नाही.",
        },
        {
          id: "m2",
          tag: "दिवसभराचा निरोप",
          headline: "हा आराम तुमचा हक्क आहे.",
          body: "मुंबईचा आणखी एक कामाचा दिवस पार पडला. पुढे समुद्राची हवा असो वा गरम वडापाव, हा आराम तुमचा आहे.",
        },
        {
          id: "m3",
          tag: "झिरो सर्ज क्लब",
          headline: "रात्रीचा रिक्षा प्रवास खास असतो.",
          body: "रात्रीच्या रिक्षा प्रवासाची मजाच वेगळी. थंड वारा, झिरो सर्ज आणि मुंबईला धावत ठेवणारे रिक्षाचालक.",
        },
        {
          id: "m4",
          tag: "ट्रॅफिक मल्टीटास्किंग",
          headline: "वेळेवर असल्याचा अभिनय सुरू आहे.",
          body: "मुंबईतील खरं मल्टीटास्किंग: मेसेज तपासणं, खड्डे चुकवणं आणि वेळेवर पोहोचतोय असा आव आणणं.",
        },
        {
          id: "m5",
          tag: "विश्वास ठेवा",
          headline: "मुंबई ट्रॅफिकचा स्वतःचा मूड असतो.",
          body: "रिक्षा काकांनी थोडा वळसा घेतला तर विश्वास ठेवा. मुंबईच्या ट्रॅफिकचं स्वतःचं वेगळं डोकं असतं.",
        },
      ],
    },
    relay: {
      readPreviousBtn: "मागील प्रवाशाचा संदेश वाचा",
      fromEarlierLabel: "आधीच्या प्रवाशाकडून",
      recentRider: "ताजा प्रवासी",
      sampleNote: "नमुना संदेश",
      loadingNote: "संदेश लोड होत आहे...",
      fallbackNote: "तुमचा प्रवास सुखकर होवो आणि पुढे गरम चहा तुमची वाट पाहत असो.",
      leaveTitle: "पुढच्या प्रवाशासाठी एक संदेश लिहा",
      leaveHint: "ऐच्छिक, कमाल 90 अक्षरे. झटपट पर्याय निवडा किंवा स्वतः लिहा.",
      quickChips: [
        "तुमचा प्रवास सुखकर होवो!",
        "उतरल्यावर एक कटिंग चहा घ्या",
        "तुम्ही अगदी वेळेवर आहात",
      ],
      inputPlaceholder: "पुढच्या प्रवाशासाठी छोटा संदेश लिहा...",
      saveBtn: "पावतीवर सेव्ह करा / पुढे पाठवा",
      savingBtn: "सेव्ह होत आहे...",
      savedFeedback: "पावतीवर सेव्ह झाला आणि पुढे पाठवला!",
      addedLocalFeedback: "तुमच्या पावतीवर जोडला!",
      invalidFeedback: "कृपया 2 ते 90 अक्षरांचा छोटा संदेश लिहा.",
      moderatedFeedback: "कृपया पुढच्या प्रवाशासाठी छान आणि सभ्य संदेश लिहा.",
    },
    quiz: {
      badge: "मुंबईकर परीक्षा",
      title: "तुम्ही खरे मुंबईकर आहात का?",
      subtitle: "ओळखण्यासाठी ही 60-सेकंदांची प्रश्नमंजुषा खेळा.",
      locked: "लॉक",
      selectHint: "निवडा",
      scorePrefix: "गुण",
      questions: [
        {
          id: "q1",
          question: "पाणीपुरी खाऊन झाली. शेवटी तुम्हाला काय मिळते?",
          options: ["गोड पुरी", "बटाट्याची चकती", "सुकी पुरी"],
          correctIndex: 2,
          comment: "ही फुकटची गोष्ट नाही, मूलभूत हक्क आहे.",
        },
        {
          id: "q2",
          question: "एकदा चढल्यावर कोणत्या लोकल ट्रेनमधून उतरणे अशक्य असते?",
          options: ["विरार फास्ट", "चर्चगेट स्लो", "बोरिवली स्लो"],
          correctIndex: 0,
          comment: "स्वतःच्या जबाबदारीवरच चढा!",
        },
        {
          id: "q3",
          question: "जेव्हा तुम्ही म्हणता 'एक कटिंग देना', तेव्हा काय मिळते?",
          options: ["अर्धा ग्लास चहा", "केस कापणे", "लोकल शॉर्टकट"],
          correctIndex: 0,
          comment: "अर्धा ग्लास, दुप्पट गप्पा.",
        },
        {
          id: "q4",
          question: "रिक्षामध्ये 'मीटर डाऊन करो' म्हणजे काय?",
          options: ["मीटर सुरू करणे", "रेडिओ बंद करणे", "हळू चालवणे"],
          correctIndex: 0,
          comment: "अदनान सामीचं 'मीटर डाऊन' गाणं आठवलं ना.",
        },
        {
          id: "q5",
          question: "अस्सल वडापाव कशाशिवाय अपूर्ण आहे?",
          options: ["सुकी लसूण चटणी", "मेयो", "टोमॅटो केचप"],
          correctIndex: 0,
          comment: "मेयो किंवा केचप निवडलं असेल तर बोलावं लागेल.",
        },
      ],
      identities: {
        low: {
          title: "प्रवासात हरवलेले",
          tagline: "मुंबईच्या पावसाच्या अंदाजासारखे: आत्मविश्वास पूर्ण, पण अंदाज चुकलेला.",
        },
        mid: {
          title: "कटिंग चहाचे शौकीन",
          tagline: "अजून पूर्ण ग्लास भरलेला नाही, पण चव अगदी बरोबर आहे.",
        },
        high: {
          title: "तुमचा ब्लड ग्रुप वडापाव पॉझिटिव्ह आहे",
          tagline: "तुमच्या नसांमध्ये मुंबई वाहते. कदाचित एक्स्ट्रा चटणीसोबत.",
        },
      },
    },
    scoreCard: {
      header: "मुंबईकर स्कोअर कार्ड",
      stamp: "मीटर चालू • झिरो सर्ज",
      istTimeLabel: "वेळ (IST):",
      areaLabel: "परिसर:",
      areaValue: "वेस्टर्न सबर्ब्स",
      scoreLabel: "क्विझ गुण:",
      revealedMsgLabel: "तुमचा संदेश",
      noteLabel: "पुढच्या प्रवाशासाठी संदेश",
      defaultGoodVibes: "चांगल्या शुभेच्छा पुढे पाठवल्या",
      footerTag: "इन-ऑटो ट्रान्झिट मीडिया",
      downloadBtn: "कार्ड डाउनलोड करा (PNG)",
      shareBtn: "शेअर करा",
      generatingBtn: "PNG तयार होत आहे...",
      downloadedStatus: "स्कोअर कार्ड PNG डाउनलोड झाले!",
      sharedStatus: "शेअर केले!",
      errorStatus: "कार्ड दाबून धरा किंवा पुन्हा प्रयत्न करा.",
    },
    about: {
      heading: "Samne बद्दल",
      body: "Samne मुंबईतील रिक्षांच्या आत डोळ्यांच्या पातळीवर बॅकलिट ब्रँड डिस्प्ले लावते, ज्यामुळे ब्रँड्सना 12–15 मिनिटांचे अखंड प्रवासी लक्ष मिळते. रोजचे प्रवास मोजता येणाऱ्या QR संवादात बदलतात.",
    },
    brands: {
      eyebrow: "ब्रँड्स आणि एजन्सींसाठी",
      heading: "तुमचा ब्रँड 50+ मुंबई रिक्षांमध्ये पोहोचवा",
      subcopy:
        "प्रवासी समोर असलेल्या गोष्टींशी जोडले जातात. प्रत्येक प्रवासात 12–15 मिनिटांच्या लक्षवेधी वेळेसह QR-ट्रॅक्ड मोहीम राबवा.",
      popularBadge: "लोकप्रिय",
      tiers: {
        "20": {
          label: "20 रिक्षा",
          passengers: "21,600",
          exposure: "~4,300+ तास",
          summary: "हायपरलोकल कॉरिडॉर चाचणी",
        },
        "50": {
          label: "50 रिक्षा",
          passengers: "54,000",
          exposure: "~10,800+ तास",
          summary: "वेस्टर्न सबर्ब्समध्ये मजबूत पकड",
        },
        "100": {
          label: "100 रिक्षा",
          passengers: "1,08,000",
          exposure: "~21,600+ तास",
          summary: "हाय-फ्रिक्वेन्सी सिटी क्लस्टर मोहीम",
        },
      },
      passengersLabel: "मासिक प्रवासी पोहोच",
      exposureLabel: "डोळ्यांच्या पातळीवरील वेळ",
      whatsappCta: "WhatsApp वर पायलट बुक करा",
      mediaKitBtn: "मीडिया किट आणि दर मागवा",
      brandPlaceholder: "ब्रँडचे नाव",
      personPlaceholder: "तुमचे नाव",
      contactPlaceholder: "फोन / ईमेल",
      sendPrefix: "पाठवा:",
      sendSuffix: "रिक्षा मीडिया किट",
      sending: "पाठवत आहे...",
      requiredError: "ब्रँडचे नाव, तुमचे नाव आणि फोन / ईमेल आवश्यक आहे.",
      networkError: "नेटवर्क त्रुटी. कृपया WhatsApp करा किंवा पुन्हा प्रयत्न करा.",
    },
    proof: {
      metrics: [
        { value: "500+", label: "50-रिक्षा पायलटमधील ऑरगॅनिक QR स्कॅन" },
        { value: "12–15 Min", label: "प्रत्येक प्रवासातील अखंड लक्षवेधी वेळ" },
        { value: "100%", label: "जिओटॅग फोटो पडताळणी आणि लाइव्ह QR विश्लेषण" },
      ],
      howHeading: "हे कसे काम करते",
      steps: [
        {
          step: "01",
          title: "बॅकलिट क्रिएटिव्ह तयारी",
          description:
            "तुमचे मोहिमेचे उद्दिष्ट आणि QR लिंक शेअर करा. केबिनमध्ये स्पष्ट आणि चकाकी-रहित दिसण्यासाठी आम्ही डिझाइन तयार करतो.",
        },
        {
          step: "02",
          title: "डोळ्यांच्या पातळीवर केबिन रोलआउट",
          description:
            "72 तासांत सक्रिय मुंबई रिक्षा मार्गांवर प्रवाशांच्या समोर इन्स्टॉलेशन, प्रत्येक प्रवासात 12–15 मिनिटे अखंड लक्ष.",
        },
        {
          step: "03",
          title: "सत्यापित पुरावे आणि लाइव्ह स्कॅन",
          description:
            "जिओटॅग इन्स्टॉलेशन फोटोंसह रिअल-टाइम QR सहभाग ट्रॅक करा.",
        },
      ],
      footerTagline: "Samne • मुंबई",
    },
  },
};
