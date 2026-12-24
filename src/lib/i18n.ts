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
  quiz: {
    badge: string;
    title: string;
    subtitle: string;
    startBtn: string;
    questionPrefix: string;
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
    istTimeLabel: string;
    areaLabel: string;
    areaValue: string;
    scoreLabel: string;
    revealedMsgLabel: string;
    downloadBtn: string;
    shareBtn: string;
    generatingBtn: string;
    downloadedStatus: string;
    sharedStatus: string;
    errorStatus: string;
  };
  brands: {
    heading: string;
    mediaKitBtn: string;
    brandLabel: string;
    personLabel: string;
    emailLabel: string;
    designationLabel: string;
    notesLabel: string;
    sendBtn: string;
    sending: string;
    requiredError: string;
    sentSuccess: string;
    queuedSuccess: string;
    retryError: string;
    networkError: string;
    scannedEyebrow: string;
    quizEyebrow: string;
    scannedHeading: string;
    scannedSubcopy: string;
    chatPrompt: string;
  };
  madeBy: {
    heading: string;
    line1: string;
    line2: string;
    /** `{email}` marks where the contact email link goes. */
    ask: string;
  };
  proof: {
    location: string;
    copyright: string;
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
        {
          id: "m6",
          tag: "TODAY'S COSMIC UPDATE",
          headline: "You are exactly where you need to be.",
          body: "You are exactly where you need to be. Even if where you need to be is stuck behind a bus.",
        },
      ],
    },
    quiz: {
      badge: "MUMBAIKAR CHECK",
      title: "Are you a true Mumbaikar?",
      subtitle: "Take a 30 sec Quiz",
      startBtn: "Start Quiz",
      questionPrefix: "Question",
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
      istTimeLabel: "IST TIME:",
      areaLabel: "AREA:",
      areaValue: "Western Suburbs",
      scoreLabel: "QUIZ SCORE:",
      revealedMsgLabel: "REVEALED MESSAGE",
      downloadBtn: "Download Card",
      shareBtn: "Share",
      generatingBtn: "Generating...",
      downloadedStatus: "Score card downloaded!",
      sharedStatus: "Shared!",
      errorStatus: "Tap & hold card or try again.",
    },
    brands: {
      heading: "Put your brand inside auto rickshaws across Mumbai",
      mediaKitBtn: "Request Media Kit and Pricing",
      brandLabel: "Company Name",
      personLabel: "Name",
      emailLabel: "Email id",
      designationLabel: "Designation",
      notesLabel: "Optional Notes",
      sendBtn: "Send Media Kit Request",
      sending: "Sending...",
      requiredError:
        "Company Name, Name, Email id, and Designation are required.",
      sentSuccess: "Media kit sent to {email}. Please check your inbox.",
      queuedSuccess:
        "Request saved! Our team will email the media kit to {email} shortly.",
      retryError: "Could not send your request right now. Please try again.",
      networkError: "Network error. Please try WhatsApp or retry.",
      scannedEyebrow: "What you just scanned",
      quizEyebrow: "Samne Presents",
      scannedHeading: "Mumbai's most captive attention network.",
      scannedSubcopy: "Samne puts your brand inside every rickshaw ride.",
      chatPrompt:
        "Curious what this could do for your brand? We'd love to show you. Let's chat!",
    },
    madeBy: {
      heading: "Who put this in your auto?",
      line1:
        "We're Samne, a small team in Mumbai that spends an unhealthy amount of time thinking about how to make auto rides a little more interesting.",
      line2:
        "We thought your ride deserved better than another boring ad. So we decided to try something different.",
      ask: "Hope you had a little fun. How did we do? Write to us at {email}.",
    },
    proof: {
      location: "Mumbai, Maharashtra",
      copyright: "© 2026 Samne. All rights reserved.",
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
        {
          id: "m6",
          tag: "आज का कॉस्मिक अपडेट",
          headline: "आप बिल्कुल वहीं हैं जहाँ आपको होना चाहिए।",
          body: "आप बिल्कुल वहीं हैं जहाँ आपको होना चाहिए। भले ही वो जगह एक बस के ठीक पीछे फंसी हो।",
        },
      ],
    },
    quiz: {
      badge: "मुंबईकर टेस्ट",
      title: "क्या आप सच्चे मुंबईकर हैं?",
      subtitle: "30 सेकंड का क्विज़ खेलें",
      startBtn: "क्विज़ शुरू करें",
      questionPrefix: "सवाल",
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
      istTimeLabel: "समय (IST):",
      areaLabel: "क्षेत्र:",
      areaValue: "वेस्टर्न सबर्ब्स",
      scoreLabel: "क्विज़ स्कोर:",
      revealedMsgLabel: "आपका मैसेज",
      downloadBtn: "कार्ड डाउनलोड करें",
      shareBtn: "शेयर करें",
      generatingBtn: "तैयार हो रहा है...",
      downloadedStatus: "स्कोर कार्ड डाउनलोड हो गया!",
      sharedStatus: "शेयर किया गया!",
      errorStatus: "कार्ड को दबाकर रखें या फिर प्रयास करें।",
    },
    brands: {
      heading: "मुंबई के ऑटो रिक्शा में अपना ब्रांड दिखाएं",
      mediaKitBtn: "मीडिया किट और कीमत मांगें",
      brandLabel: "कंपनी का नाम",
      personLabel: "नाम",
      emailLabel: "ईमेल आईडी",
      designationLabel: "पद (Designation)",
      notesLabel: "वैकल्पिक नोट्स",
      sendBtn: "मीडिया किट अनुरोध भेजें",
      sending: "भेजा जा रहा है...",
      requiredError:
        "कंपनी का नाम, नाम, ईमेल आईडी और पद आवश्यक हैं।",
      sentSuccess:
        "मीडिया किट {email} पर भेज दी गई है। कृपया अपना इनबॉक्स देखें।",
      queuedSuccess:
        "अनुरोध सहेजा गया! हमारी टीम जल्द ही {email} पर मीडिया किट भेजेगी।",
      retryError: "अभी अनुरोध भेजा नहीं जा सका। कृपया पुनः प्रयास करें।",
      networkError: "नेटवर्क त्रुटि। कृपया WhatsApp करें या पुनः प्रयास करें।",
      scannedEyebrow: "आपने अभी जो स्कैन किया",
      quizEyebrow: "Samne प्रस्तुत",
      scannedHeading: "मुंबई का सबसे ध्यान केंद्रित नेटवर्क।",
      scannedSubcopy: "Samne आपके ब्रांड को हर रिक्शा सफर के अंदर पहुंचाता है।",
      chatPrompt:
        "जानना चाहते हैं कि यह आपके ब्रांड के लिए क्या कर सकता है? आइए बात करें!",
    },
    madeBy: {
      heading: "यह आपके ऑटो में किसने लगाया?",
      line1:
        "हम Samne हैं, मुंबई की एक छोटी सी टीम, जो ऑटो के सफर को थोड़ा और मज़ेदार बनाने के तरीकों पर ज़रूरत से ज़्यादा समय लगाती है।",
      line2:
        "हमें लगा कि आपका सफर एक और बोरिंग विज्ञापन से कुछ बेहतर का हकदार है। इसलिए हमने कुछ अलग करने की कोशिश की।",
      ask: "उम्मीद है आपको मज़ा आया। कैसा लगा? हमें {email} पर लिखें।",
    },
    proof: {
      location: "मुंबई, महाराष्ट्र",
      copyright: "© 2026 Samne. सर्वाधिकार सुरक्षित।",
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
        {
          id: "m6",
          tag: "आजचा कॉस्मिक अपडेट",
          headline: "तुम्ही अगदी बरोबर ठिकाणी आहात.",
          body: "तुम्ही अगदी बरोबर ठिकाणी आहात. मग ते ठिकाण एखाद्या बसच्या मागे अडकलेलं का असेना.",
        },
      ],
    },
    quiz: {
      badge: "मुंबईकर परीक्षा",
      title: "तुम्ही खरे मुंबईकर आहात का?",
      subtitle: "30 सेकंदांचा क्विझ खेळा",
      startBtn: "क्विझ सुरू करा",
      questionPrefix: "प्रश्न",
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
      istTimeLabel: "वेळ (IST):",
      areaLabel: "परिसर:",
      areaValue: "वेस्टर्न सबर्ब्स",
      scoreLabel: "क्विझ गुण:",
      revealedMsgLabel: "तुमचा संदेश",
      downloadBtn: "कार्ड डाउनलोड करा",
      shareBtn: "शेअर करा",
      generatingBtn: "तयार होत आहे...",
      downloadedStatus: "स्कोअर कार्ड डाउनलोड झाले!",
      sharedStatus: "शेअर केले!",
      errorStatus: "कार्ड दाबून धरा किंवा पुन्हा प्रयत्न करा.",
    },
    brands: {
      heading: "मुंबईतील रिक्षांमध्ये तुमचा ब्रँड पोहोचवा",
      mediaKitBtn: "मीडिया किट आणि दर मागवा",
      brandLabel: "कंपनीचे नाव",
      personLabel: "नाव",
      emailLabel: "ईमेल आयडी",
      designationLabel: "पद (Designation)",
      notesLabel: "ऐच्छिक नोंदी",
      sendBtn: "मीडिया किट विनंती पाठवा",
      sending: "पाठवत आहे...",
      requiredError:
        "कंपनीचे नाव, नाव, ईमेल आयडी आणि पद आवश्यक आहे.",
      sentSuccess:
        "मीडिया किट {email} वर पाठवले आहे. कृपया तुमचा इनबॉक्स तपासा.",
      queuedSuccess:
        "विनंती जतन केली आहे! आमची टीम लवकरच {email} वर मीडिया किट पाठवेल.",
      retryError: "सध्या विनंती पाठवता आली नाही. कृपया पुन्हा प्रयत्न करा.",
      networkError: "नेटवर्क त्रुटी. कृपया WhatsApp करा किंवा पुन्हा प्रयत्न करा.",
      scannedEyebrow: "तुम्ही आत्ता जे स्कॅन केले",
      quizEyebrow: "Samne प्रस्तुत",
      scannedHeading: "मुंबईतील सर्वात लक्षवेधी जाहिरात नेटवर्क.",
      scannedSubcopy: "Samne तुमचा ब्रँड प्रत्येक रिक्षा प्रवासात पोहोचवते.",
      chatPrompt:
        "हे तुमच्या ब्रँडसाठी काय करू शकते हे जाणून घ्यायचे आहे का? चला बोलूया!",
    },
    madeBy: {
      heading: "हे तुमच्या रिक्षात कोणी लावलं?",
      line1:
        "आम्ही Samne, मुंबईतली एक छोटीशी टीम. रिक्षाचा प्रवास थोडा मजेदार कसा करता येईल यावर आम्ही गरजेपेक्षा जास्त वेळ विचार करत असतो.",
      line2:
        "तुमच्या प्रवासाला आणखी एका कंटाळवाण्या जाहिरातीपेक्षा काहीतरी चांगलं मिळायला हवं असं आम्हाला वाटलं. म्हणून आम्ही काहीतरी वेगळं करून पाहिलं.",
      ask: "तुम्हाला थोडी मजा आली असेल अशी आशा आहे. कसं वाटलं? आम्हाला {email} वर लिहा.",
    },
    proof: {
      location: "मुंबई, महाराष्ट्र",
      copyright: "© 2026 Samne. सर्व हक्क राखीव.",
    },
  },
};
