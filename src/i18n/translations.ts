import type { LanguageCode } from '../types';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  speechLang: string;
  welcomeSpoken: string;
  tapHint: string;
}

export const LANGUAGES: LanguageOption[] = [
  {
    code: 'te',
    nativeName: 'తెలుగు',
    englishName: 'Telugu',
    speechLang: 'te-IN',
    welcomeSpoken: 'నమస్కారం! న్యాయ సాథీకి స్వాగతం. తెలుగులో మీ హక్కుల గురించి తెలుసుకోవడానికి ఇక్కడ నొక్కండి.',
    tapHint: 'తెలుగులో కొనసాగండి',
  },
  {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    speechLang: 'hi-IN',
    welcomeSpoken: 'नमस्ते! न्याय साथी में आपका स्वागत है। हिन्दी में अपने अधिकारों की जानकारी पाने के लिए यहाँ दबाएँ।',
    tapHint: 'हिन्दी में आगे बढ़ें',
  },
  {
    code: 'mr',
    nativeName: 'मराठी',
    englishName: 'Marathi',
    speechLang: 'mr-IN',
    welcomeSpoken: 'नमस्कार! न्याय साथी मध्ये आपले स्वागत आहे. मराठीत तुमच्या हक्कांची माहिती मिळवण्यासाठी येथे दाबा.',
    tapHint: 'मराठीत पुढे जा',
  },
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    speechLang: 'en-IN',
    welcomeSpoken: 'Welcome to Nyaya Saathi, Your Voice, Your Rights. Tap here to continue in English.',
    tapHint: 'Continue in English',
  },
];

export interface TranslationStrings {
  brandName: string;
  tagline: string;
  navHome: string;
  navVoiceHelp: string;
  navLawyer: string;
  navDraft: string;
  changeLanguage: string;
  languageTitle: string;
  languageSubtitle: string;
  hearLanguage: string;
  homeWelcomeTitle: string;
  homeWelcomeBody: string;
  listenInstructions: string;
  stopListeningAudio: string;
  homeSpokenInstructions: string;
  speakProblemTitle: string;
  speakProblemDesc: string;
  talkLawyerTitle: string;
  talkLawyerDesc: string;
  tryExampleTitle: string;
  tryExampleButton: string;
  openDraftButton: string;
  demoModeNotice: string;
  liveModeLabel: string;
  demoModeLabel: string;
  toggleDemoLabel: string;
  temporaryNotice: string;
  micSpeak: string;
  micListening: string;
  micStop: string;
  micUnsupported: string;
  micUnclearPrompt: string;
  repeatPromptButton: string;
  editRecognizedLabel: string;
  sendRecognizedButton: string;
  clearTranscriptButton: string;
  textFallbackPlaceholder: string;
  sendMessageButton: string;
  speakerMute: string;
  speakerUnmute: string;
  replayVoice: string;
  assistantTitle: string;
  assistantSubtitle: string;
  assistantInitialGreeting: string;
  needsGeneralInfo: string;
  needsLegalAssistance: string;
  needsClarification: string;
  connectToLawyerBtn: string;
  generateDraftBtn: string;
  editMessageBtn: string;
  saveEditBtn: string;
  cancelEditBtn: string;
  lawyerTitle: string;
  lawyerName: string;
  lawyerRole: string;
  lawyerCallActive: string;
  lawyerSpeaking: string;
  lawyerListening: string;
  lawyerInitialGreeting: string;
  loadWagesExampleBtn: string;
  endCallBtn: string;
  showTranscriptBtn: string;
  hideTranscriptBtn: string;
  legalAidTitle: string;
  legalAidSubtitle: string;
  generatingDraft: string;
  summarySectionTitle: string;
  fieldIssue: string;
  fieldWho: string;
  fieldWhat: string;
  fieldTimeline: string;
  fieldEvidence: string;
  fieldGuidance: string;
  fieldNextSteps: string;
  draftSectionTitle: string;
  copyDraftBtn: string;
  copiedDraftBtn: string;
  downloadDraftBtn: string;
  regenerateDraftBtn: string;
  disclaimerTitle: string;
  disclaimerBody: string;
  helplinesTitle: string;
  helplinesSubtitle: string;
  noConversationTitle: string;
  noConversationBody: string;
  backToHomeBtn: string;
  exampleWagesMessages: {
    user1: string;
    user2: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationStrings> = {
  en: {
    brandName: 'NYAYA SAATHI',
    tagline: 'Your Voice, Your Rights',
    navHome: 'Home',
    navVoiceHelp: 'Voice Help',
    navLawyer: 'AI Lawyer',
    navDraft: 'Legal Draft',
    changeLanguage: 'Language',
    languageTitle: 'Choose Your Language',
    languageSubtitle: 'Tap a language to hear and read legal guidance in your own words.',
    hearLanguage: 'Listen',
    homeWelcomeTitle: 'Speak freely. Understand your rights clearly.',
    homeWelcomeBody: 'Ask everyday legal questions by voice, talk with an AI legal guide on a call, and prepare a simple complaint draft to check with a human lawyer.',
    listenInstructions: 'Listen to Instructions',
    stopListeningAudio: 'Stop Voice',
    homeSpokenInstructions:
      'Welcome to Nyaya Saathi, Your Voice, Your Rights. Tap the first big button, Speak About Your Problem, to explain your issue using your microphone. Or tap the second big button, Talk to AI Lawyer, for a guided video-style consultation. You can also try our Unpaid Wages example anytime.',
    speakProblemTitle: 'Speak About Your Problem',
    speakProblemDesc: 'Use your voice or type simply. We listen, clarify, and explain your options.',
    talkLawyerTitle: 'Talk to AI Lawyer',
    talkLawyerDesc: 'Join a calm voice & video consultation with our guided AI Advocate.',
    tryExampleTitle: 'Want to test right away?',
    tryExampleButton: 'Try Example: Unpaid Wages',
    openDraftButton: 'View Summary & Draft',
    demoModeNotice: 'Demo Mode is active because no server AI key is configured. Sample conversations and drafts are provided for testing.',
    liveModeLabel: 'Live AI Mode',
    demoModeLabel: 'Demo Mode',
    toggleDemoLabel: 'Switch Mode',
    temporaryNotice: 'Conversations stay temporary for this session only. Avoid sharing sensitive ID numbers or bank passwords.',
    micSpeak: 'Tap to Speak',
    micListening: 'Listening... Speak now',
    micStop: 'Stop Mic',
    micUnsupported: 'Voice microphone is unavailable in this browser. You can type your message below.',
    micUnclearPrompt: 'Sorry, I could not hear that clearly. Please speak again slowly or edit the text below.',
    repeatPromptButton: 'Try Speaking Again',
    editRecognizedLabel: 'Check or fix what we heard before sending:',
    sendRecognizedButton: 'Send',
    clearTranscriptButton: 'Clear',
    textFallbackPlaceholder: 'Or type your problem here in simple words...',
    sendMessageButton: 'Send',
    speakerMute: 'Mute Voice',
    speakerUnmute: 'Voice On',
    replayVoice: 'Read Aloud',
    assistantTitle: 'General AI Voice Assistant',
    assistantSubtitle: 'Tell us what happened. You can speak in English or mixed everyday words.',
    assistantInitialGreeting:
      'Namaste! I am Nyaya Saathi. Please tap the microphone and tell me in simple words what problem you are facing today.',
    needsGeneralInfo: 'Identified: General Information Needed',
    needsLegalAssistance: 'Identified: Legal Assistance Recommended',
    needsClarification: 'Clarifying Details',
    connectToLawyerBtn: 'Connect to AI Lawyer',
    generateDraftBtn: 'Create Summary & Draft',
    editMessageBtn: 'Edit',
    saveEditBtn: 'Update & Resend',
    cancelEditBtn: 'Cancel',
    lawyerTitle: 'AI Lawyer Consultation',
    lawyerName: 'Adv. Meera (AI Legal Guide)',
    lawyerRole: 'Guided Legal Information Session',
    lawyerCallActive: 'Consultation Active',
    lawyerSpeaking: 'Speaking...',
    lawyerListening: 'Listening to you...',
    lawyerInitialGreeting:
      'Namaste, I am Advocate Meera, your AI legal guide. I will ask a few short questions first so we understand the full picture. What issue would you like help with today?',
    loadWagesExampleBtn: 'Load Example: Unpaid Wages',
    endCallBtn: 'End Call & Prepare Draft',
    showTranscriptBtn: 'Show Transcript',
    hideTranscriptBtn: 'Hide Transcript',
    legalAidTitle: 'Legal Assistance & Complaint Draft',
    legalAidSubtitle: 'Review your problem summary, edit or copy the basic draft, and connect with free human legal aid.',
    generatingDraft: 'Preparing your summary and complaint draft...',
    summarySectionTitle: 'Summary of Your Problem',
    fieldIssue: 'Issue',
    fieldWho: 'People / Workplace Involved',
    fieldWhat: 'What Happened',
    fieldTimeline: 'Timeframe & Amount',
    fieldEvidence: 'Records or Proof Mentioned',
    fieldGuidance: 'Guidance Area',
    fieldNextSteps: 'Practical Next Steps',
    draftSectionTitle: 'Basic Complaint Draft',
    copyDraftBtn: 'Copy Draft',
    copiedDraftBtn: 'Copied!',
    downloadDraftBtn: 'Download Draft',
    regenerateDraftBtn: 'Refresh Draft',
    disclaimerTitle: 'Important Legal Notice',
    disclaimerBody:
      'This summary and draft provide general legal information only and do not constitute formal legal advice or guarantee any legal outcome. Please have this document checked by a qualified lawyer or Legal Services Authority officer before submitting it formally.',
    helplinesTitle: 'Free Legal Aid & Human Lawyer Support',
    helplinesSubtitle: 'In India, eligible citizens—including workers, women, senior citizens, and low-income earners—can receive free legal advice and representation.',
    noConversationTitle: 'Start a conversation first',
    noConversationBody: 'Speak with the Voice Assistant or AI Lawyer, or load the Unpaid Wages example to generate a personalized summary and draft.',
    backToHomeBtn: 'Back to Home',
    exampleWagesMessages: {
      user1: 'My contractor at a construction site has not paid my wages for the last two months. It is around 24,000 rupees.',
      user2: 'His name is Ramesh Builders in Pune. I have WhatsApp messages where he promised to pay last week and two coworkers saw me working.',
    },
  },
  hi: {
    brandName: 'न्याय साथी',
    tagline: 'आपकी आवाज़, आपके अधिकार',
    navHome: 'होम',
    navVoiceHelp: 'आवाज़ सहायता',
    navLawyer: 'AI वकील',
    navDraft: 'शिकायत ड्राफ्ट',
    changeLanguage: 'भाषा',
    languageTitle: 'अपनी भाषा चुनें',
    languageSubtitle: 'अपनी भाषा में कानूनी जानकारी सुनने और पढ़ने के लिए नीचे बटन दबाएँ।',
    hearLanguage: 'सुनें',
    homeWelcomeTitle: 'खुलकर बोलें। अपने अधिकारों को सरल भाषा में समझें।',
    homeWelcomeBody: 'आवाज़ के ज़रिए आम कानूनी सवाल पूछें, AI वकील से कॉल की तरह बात करें, और किसी असली वकील को दिखाने के लिए शिकायत का ड्राफ्ट तैयार करें।',
    listenInstructions: 'निर्देश सुनें',
    stopListeningAudio: 'आवाज़ रोकें',
    homeSpokenInstructions:
      'न्याय साथी में आपका स्वागत है, आपकी आवाज़, आपके अधिकार। अपनी समस्या बोलकर बताने के लिए पहला बड़ा बटन, अपनी समस्या के बारे में बोलें, दबाएँ। या AI वकील से बात करने के लिए दूसरा बड़ा बटन दबाएँ। आप बिना वेतन वाले उदाहरण को भी आज़मा सकते हैं।',
    speakProblemTitle: 'अपनी समस्या के बारे में बोलें',
    speakProblemDesc: 'बोलकर या लिखकर अपनी बात बताएँ। हम सुनेंगे और सरल मार्गदर्शन देंगे।',
    talkLawyerTitle: 'AI वकील से बात करें',
    talkLawyerDesc: 'वीडियो-कॉल जैसे स्क्रीन पर हमारे AI कानूनी मार्गदर्शक से बात करें।',
    tryExampleTitle: 'अभी जाँच कर देखना चाहते हैं?',
    tryExampleButton: 'उदाहरण आज़माएँ: बकाया वेतन',
    openDraftButton: 'सारांश और ड्राफ्ट देखें',
    demoModeNotice: 'अभी डेमो मोड सक्रिय है क्योंकि सर्वर पर AI कुंजी उपलब्ध नहीं है। परीक्षण के लिए सैंपल बातचीत और ड्राफ्ट दिए जा रहे हैं।',
    liveModeLabel: 'लाइव AI मोड',
    demoModeLabel: 'डेमो मोड',
    toggleDemoLabel: 'मोड बदलें',
    temporaryNotice: 'आपकी बातचीत केवल इसी सेशन के लिए अस्थायी है। कृपया आधार नंबर या बैंक पासवर्ड जैसी निजी जानकारी न दें।',
    micSpeak: 'बोलने के लिए दबाएँ',
    micListening: 'सुन रहे हैं... अब बोलें',
    micStop: 'माइक बंद करें',
    micUnsupported: 'इस ब्राउज़र में माइक उपलब्ध नहीं है। कृपया नीचे अपना संदेश टाइप करें।',
    micUnclearPrompt: 'क्षमा करें, आपकी आवाज़ साफ़ नहीं सुनाई दी। कृपया धीरे से दोबारा बोलें या नीचे लिखा संदेश सुधारें।',
    repeatPromptButton: 'दोबारा बोलें',
    editRecognizedLabel: 'भेजने से पहले लिखा हुआ टेक्स्ट जाँचें या सुधारें:',
    sendRecognizedButton: 'भेजें',
    clearTranscriptButton: 'साफ़ करें',
    textFallbackPlaceholder: 'या अपनी समस्या यहाँ सरल शब्दों में लिखें...',
    sendMessageButton: 'भेजें',
    speakerMute: 'आवाज़ बंद',
    speakerUnmute: 'आवाज़ चालू',
    replayVoice: 'सुनें',
    assistantTitle: 'सामान्य AI आवाज़ सहायक',
    assistantSubtitle: 'बताएँ क्या हुआ। आप हिन्दी या मिली-जुली बोलचाल की भाषा में बोल सकते हैं।',
    assistantInitialGreeting:
      'नमस्ते! मैं न्याय साथी हूँ। कृपया माइक का बटन दबाएँ और सरल शब्दों में बताएँ कि आज आपको क्या समस्या है।',
    needsGeneralInfo: 'पहचान: सामान्य जानकारी की आवश्यकता',
    needsLegalAssistance: 'पहचान: कानूनी सहायता की आवश्यकता',
    needsClarification: 'जानकारी स्पष्ट की जा रही है',
    connectToLawyerBtn: 'AI वकील से जुड़ें',
    generateDraftBtn: 'सारांश और ड्राफ्ट बनाएँ',
    editMessageBtn: 'सुधारें',
    saveEditBtn: 'सुधार कर भेजें',
    cancelEditBtn: 'रद्द करें',
    lawyerTitle: 'AI वकील परामर्श',
    lawyerName: 'एडवोकेट मीरा (AI कानूनी मार्गदर्शक)',
    lawyerRole: 'मार्गदर्शित कानूनी जानकारी सत्र',
    lawyerCallActive: 'कॉल चालू है',
    lawyerSpeaking: 'बोल रही हैं...',
    lawyerListening: 'आपकी बात सुन रही हैं...',
    lawyerInitialGreeting:
      'नमस्ते, मैं एडवोकेट मीरा हूँ, आपकी AI कानूनी मार्गदर्शक। सही रास्ता बताने से पहले मैं कुछ छोटे सवाल पूछूँगी। आज आप किस समस्या के बारे में बात करना चाहते हैं?',
    loadWagesExampleBtn: 'उदाहरण लोड करें: बकाया वेतन',
    endCallBtn: 'कॉल समाप्त करें और ड्राफ्ट बनाएँ',
    showTranscriptBtn: 'बातचीत दिखाएँ',
    hideTranscriptBtn: 'बातचीत छुपाएँ',
    legalAidTitle: 'कानूनी सहायता और शिकायत ड्राफ्ट',
    legalAidSubtitle: 'अपनी समस्या का सारांश पढ़ें, शिकायत का ड्राफ्ट कॉपी या डाउनलोड करें और मुफ़्त कानूनी सहायता से जुड़ें।',
    generatingDraft: 'आपकी समस्या का सारांश और शिकायत ड्राफ्ट तैयार हो रहा है...',
    summarySectionTitle: 'आपकी समस्या का सारांश',
    fieldIssue: 'विषय',
    fieldWho: 'संबंधित व्यक्ति / कार्यस्थल',
    fieldWhat: 'क्या हुआ',
    fieldTimeline: 'समय और राशि',
    fieldEvidence: 'उपलब्ध सबूत या दस्तावेज़',
    fieldGuidance: 'सहायता का क्षेत्र',
    fieldNextSteps: 'अगले व्यावहारिक कदम',
    draftSectionTitle: 'प्रारंभिक शिकायत ड्राफ्ट',
    copyDraftBtn: 'ड्राफ्ट कॉपी करें',
    copiedDraftBtn: 'कॉपी हो गया!',
    downloadDraftBtn: 'ड्राफ्ट डाउनलोड करें',
    regenerateDraftBtn: 'ड्राफ्ट फिर बनाएँ',
    disclaimerTitle: 'महत्वपूर्ण सूचना',
    disclaimerBody:
      'यह सारांश और ड्राफ्ट केवल सामान्य जानकारी के लिए है और इसे औपचारिक कानूनी सलाह या किसी निश्चित परिणाम की गारंटी न मानें। औपचारिक रूप से जमा करने से पहले किसी योग्य वकील या विधिक सेवा प्राधिकरण अधिकारी से इसकी जाँच अवश्य करवाएँ।',
    helplinesTitle: 'मुफ़्त कानूनी सहायता और वकील संपर्क',
    helplinesSubtitle: 'भारत में पात्र नागरिक—जैसे मज़दूर, महिलाएँ, वरिष्ठ नागरिक और कम आय वाले व्यक्ति—निःशुल्क कानूनी सलाह और सहायता प्राप्त कर सकते हैं।',
    noConversationTitle: 'पहले बातचीत शुरू करें',
    noConversationBody: 'अपनी समस्या के आधार पर सारांश और ड्राफ्ट बनाने के लिए पहले वॉइस असिस्टेंट या AI वकील से बात करें, या बकाया वेतन का उदाहरण लोड करें।',
    backToHomeBtn: 'होम पर वापस जाएँ',
    exampleWagesMessages: {
      user1: 'मेरे निर्माण स्थल के ठेकेदार ने पिछले दो महीनों से मेरी मज़दूरी नहीं दी है। लगभग 24,000 रुपये बाकी हैं।',
      user2: 'पुणे में रमेश बिल्डर्स नाम के ठेकेदार हैं। मेरे पास उनके व्हाट्सएप मैसेज हैं जिनमें उन्होंने पिछले हफ्ते पैसे देने का वादा किया था और दो साथी मज़दूर गवाह हैं।',
    },
  },
  te: {
    brandName: 'న్యాయ సాథీ',
    tagline: 'మీ గొంతు, మీ హక్కులు',
    navHome: 'హోమ్',
    navVoiceHelp: 'వాయిస్ సహాయం',
    navLawyer: 'AI లాయర్',
    navDraft: 'ఫిర్యాదు డ్రాఫ్ట్',
    changeLanguage: 'భాష',
    languageTitle: 'మీ భాషను ఎంచుకోండి',
    languageSubtitle: 'మీ భాషలో న్యాయ సమాచారం వినడానికి మరియు చదవడానికి ఒక భాషను నొక్కండి.',
    hearLanguage: 'వినండి',
    homeWelcomeTitle: 'ధైర్యంగా మాట్లాడండి. మీ హక్కులను సులభంగా తెలుసుకోండి.',
    homeWelcomeBody: 'గొంతు ద్వారా మీ సమస్యను చెప్పండి, AI న్యాయ సలహాదారుతో కాల్ లాగా మాట్లాడండి, మరియు అసలు లాయర్‌కు చూపించడానికి ఫిర్యాదు డ్రాఫ్ట్ సిద్ధం చేసుకోండి.',
    listenInstructions: 'సూచనలు వినండి',
    stopListeningAudio: 'ఆపండి',
    homeSpokenInstructions:
      'న్యాయ సాథీకి స్వాగతం, మీ గొంతు, మీ హక్కులు. మీ సమస్య గురించి మాట్లాడటానికి మొదటి పెద్ద బటన్ నొక్కండి. లేదా AI లాయర్‌తో మాట్లాడటానికి రెండవ పెద్ద బటన్ నొక్కండి. పరీక్ష కోసం వేతన బకాయి ఉదాహరణను కూడా చూడవచ్చు.',
    speakProblemTitle: 'మీ సమస్య గురించి మాట్లాడండి',
    speakProblemDesc: 'మైక్ ద్వారా చెప్పండి లేదా టైప్ చేయండి. మేము విని సులభమైన మార్గదర్శనం ఇస్తాము.',
    talkLawyerTitle: 'AI లాయర్‌తో మాట్లాడండి',
    talkLawyerDesc: 'వీడియో కాల్ లాంటి స్క్రీన్‌లో మా AI న్యాయ సహాయకురాలితో మాట్లాడండి.',
    tryExampleTitle: 'వెంటనే పరీక్షించాలనుకుంటున్నారా?',
    tryExampleButton: 'ఉదాహరణ చూడండి: చెల్లించని జీతం',
    openDraftButton: 'సారాంశం & డ్రాఫ్ట్ చూడండి',
    demoModeNotice: 'సర్వర్ AI కీ లేనందున డెమో మోడ్ నడుస్తోంది. పరీక్ష కోసం నమూనా సంభాషణలు మరియు డ్రాఫ్ట్ చూపబడుతున్నాయి.',
    liveModeLabel: 'లైవ్ AI మోడ్',
    demoModeLabel: 'డెమో మోడ్',
    toggleDemoLabel: 'మోడ్ మార్చండి',
    temporaryNotice: 'ఈ సంభాషణ తాత్కాలికం మాత్రమే. దయచేసి ఆధార్ లేదా బ్యాంక్ పిన్ వంటి వ్యక్తిగత వివరాలు చెప్పకండి.',
    micSpeak: 'మాట్లాడటానికి నొక్కండి',
    micListening: 'వింటున్నాము... ఇప్పుడు మాట్లాడండి',
    micStop: 'మైక్ ఆపండి',
    micUnsupported: 'ఈ బ్రౌజర్‌లో వాయిస్ మైక్ అందుబాటులో లేదు. దయచేసి క్రింద టైప్ చేయండి.',
    micUnclearPrompt: 'క్షమించండి, మీ మాట స్పష్టంగా వినిపించలేదు. దయచేసి మళ్లీ నెమ్మదిగా చెప్పండి లేదా క్రింది టెక్స్ట్ సరిచేయండి.',
    repeatPromptButton: 'మళ్లీ మాట్లాడండి',
    editRecognizedLabel: 'పంపే ముందు మేము విన్న టెక్స్ట్‌ను సరిచూడండి లేదా మార్చండి:',
    sendRecognizedButton: 'పంపండి',
    clearTranscriptButton: 'తుడవండి',
    textFallbackPlaceholder: 'లేదా మీ సమస్యను ఇక్కడ సులభమైన మాటల్లో టైప్ చేయండి...',
    sendMessageButton: 'పంపండి',
    speakerMute: 'వాయిస్ ఆఫ్',
    speakerUnmute: 'వాయిస్ ఆన్',
    replayVoice: 'వినండి',
    assistantTitle: 'సాధారణ AI వాయిస్ సహాయకుడు',
    assistantSubtitle: 'ఏం జరిగిందో చెప్పండి. మీరు తెలుగు లేదా కలిపిన మాటల్లో మాట్లాడవచ్చు.',
    assistantInitialGreeting:
      'నమస్కారం! నేను న్యాయ సాథీని. దయచేసి మైక్ బటన్ నొక్కి మీకు ఈరోజు ఉన్న సమస్యను సులభమైన మాటల్లో చెప్పండి.',
    needsGeneralInfo: 'గుర్తింపు: సాధారణ సమాచారం అవసరం',
    needsLegalAssistance: 'గుర్తింపు: న్యాయ సహాయం అవసరం',
    needsClarification: 'వివరాలు అడుగుతున్నాము',
    connectToLawyerBtn: 'AI లాయర్‌కు కనెక్ట్ చేయండి',
    generateDraftBtn: 'సారాంశం & డ్రాఫ్ట్ తయారు చేయండి',
    editMessageBtn: 'సవరించు',
    saveEditBtn: 'మార్చి పంపండి',
    cancelEditBtn: 'రద్దు',
    lawyerTitle: 'AI లాయర్ సంప్రదింపు',
    lawyerName: 'అడ్వకేట్ మీరా (AI న్యాయ మార్గదర్శి)',
    lawyerRole: 'మార్గదర్శక న్యాయ సమాచార సెషన్',
    lawyerCallActive: 'కాల్ కొనసాగుతోంది',
    lawyerSpeaking: 'మాట్లాడుతున్నారు...',
    lawyerListening: 'మీ మాట వింటున్నారు...',
    lawyerInitialGreeting:
      'నమస్కారం, నేను అడ్వకేట్ మీరా, మీ AI న్యాయ మార్గదర్శిని. తదుపరి దశలు చెప్పే ముందు కొన్ని చిన్న ప్రశ్నలు అడుగుతాను. మీకు ఏ సమస్యపై సహాయం కావాలి?',
    loadWagesExampleBtn: 'ఉదాహరణ లోడ్ చేయండి: చెల్లించని జీతం',
    endCallBtn: 'కాల్ ముగించి డ్రాఫ్ట్ చూడండి',
    showTranscriptBtn: 'మాటలు చూడండి',
    hideTranscriptBtn: 'మాటలు దాచండి',
    legalAidTitle: 'న్యాయ సహాయం & ఫిర్యాదు డ్రాఫ్ట్',
    legalAidSubtitle: 'మీ సమస్య సారాంశాన్ని పరిశీలించండి, ఫిర్యాదు డ్రాఫ్ట్‌ను కాపీ/డౌన్‌లోడ్ చేయండి మరియు ఉచిత న్యాయ సహాయం పొందండి.',
    generatingDraft: 'మీ సమస్య సారాంశం మరియు ఫిర్యాదు డ్రాఫ్ట్ సిద్ధమవుతోంది...',
    summarySectionTitle: 'మీ సమస్య సారాంశం',
    fieldIssue: 'సమస్య',
    fieldWho: 'సంబంధిత వ్యక్తులు / పని ప్రదేశం',
    fieldWhat: 'ఏం జరిగింది',
    fieldTimeline: 'సమయం & మొత్తం',
    fieldEvidence: 'పేర్కొన్న ఆధారాలు',
    fieldGuidance: 'న్యాయ సహాయ విభాగం',
    fieldNextSteps: 'తదుపరి సులభమైన దశలు',
    draftSectionTitle: 'ప్రాథమిక ఫిర్యాదు డ్రాఫ్ట్',
    copyDraftBtn: 'డ్రాఫ్ట్ కాపీ చేయండి',
    copiedDraftBtn: 'కాపీ అయింది!',
    downloadDraftBtn: 'డ్రాఫ్ట్ డౌన్‌లోడ్ చేయండి',
    regenerateDraftBtn: 'డ్రాఫ్ట్ మళ్లీ తయారు చేయండి',
    disclaimerTitle: 'ముఖ్యమైన గమనిక',
    disclaimerBody:
      'ఈ సారాంశం మరియు డ్రాఫ్ట్ సాధారణ అవగాహన కోసం మాత్రమే. ఇది అధికారిక న్యాయ సలహా కాదు లేదా కోర్టు ఫలితాలకు హామీ ఇవ్వదు. దీనిని సమర్పించే ముందు అర్హత కలిగిన న్యాయవాది లేదా న్యాయ సేవా అధికారితో తప్పకుండా పరిశీలించండి.',
    helplinesTitle: 'ఉచిత న్యాయ సహాయం & మానవ న్యాయవాది మద్దతు',
    helplinesSubtitle: 'భారతదేశంలో కార్మికులు, మహిళలు, వృద్ధులు మరియు తక్కువ ఆదాయం ఉన్న పౌరులు ఉచిత న్యాయ సహాయం పొందవచ్చు.',
    noConversationTitle: 'ముందుగా సంభాషణ ప్రారంభించండి',
    noConversationBody: 'మీ సమస్య కోసం సారాంశం మరియు డ్రాఫ్ట్ పొందడానికి వాయిస్ సహాయకుడు లేదా AI లాయర్‌తో మాట్లాడండి, లేదా వేతన బకాయి ఉదాహరణను ప్రయత్నించండి.',
    backToHomeBtn: 'హోమ్‌కు తిరిగి వెళ్లండి',
    exampleWagesMessages: {
      user1: 'మా భవన నిర్మాణ కాంట్రాక్టర్ గత రెండు నెలలుగా నా కూలీ డబ్బులు ఇవ్వడం లేదు. సుమారు 24,000 రూపాయలు రావాలి.',
      user2: 'పుణేలోని రమేష్ బిల్డర్స్ కాంట్రాక్టర్ పేరు. గత వారం ఇస్తానని చెప్పిన వాట్సాప్ మెసేజ్‌లు నా దగ్గర ఉన్నాయి మరియు ఇద్దరు తోటి కార్మికులు చూశారు.',
    },
  },
  mr: {
    brandName: 'न्याय साथी',
    tagline: 'तुमचा आवाज, तुमचे हक्क',
    navHome: 'होम',
    navVoiceHelp: 'आवाज मदत',
    navLawyer: 'AI वकील',
    navDraft: 'तक्रार मसुदा',
    changeLanguage: 'भाषा',
    languageTitle: 'तुमची भाषा निवडा',
    languageSubtitle: 'तुमच्या भाषेत कायदेशीर माहिती ऐकण्यासाठी आणि वाचण्यासाठी बटण दाबा.',
    hearLanguage: 'ऐका',
    homeWelcomeTitle: 'मोकळेपणाने बोला. तुमचे हक्क सोप्या भाषेत समजून घ्या.',
    homeWelcomeBody: 'आवाजाद्वारे कायदेशीर प्रश्न विचारा, AI वकिलाशी कॉलसारखे बोला आणि खऱ्या वकिलांना दाखवण्यासाठी तक्रारीचा मसुदा तयार करा.',
    listenInstructions: 'सूचना ऐका',
    stopListeningAudio: 'आवाज थांबवा',
    homeSpokenInstructions:
      'न्याय साथी मध्ये आपले स्वागत आहे, तुमचा आवाज, तुमचे हक्क. तुमची समस्या बोलून सांगण्यासाठी पहिले मोठे बटण दाबा. किंवा AI वकिलाशी बोलण्यासाठी दुसरे मोठे बटण दाबा. तुम्ही थकलेल्या मजुरीचे उदाहरण देखील पाहू शकता.',
    speakProblemTitle: 'तुमच्या समस्येबद्दल बोला',
    speakProblemDesc: 'बोलून किंवा लिहून तुमची अडचण सांगा. आम्ही ऐकून सोपा मार्ग सांगू.',
    talkLawyerTitle: 'AI वकिलाशी बोला',
    talkLawyerDesc: 'व्हिडिओ-कॉल सारख्या स्क्रीनवर आमच्या AI कायदेशीर मार्गदर्शकाशी संवाद साधा.',
    tryExampleTitle: 'लगेच तपासून पाहायचे का?',
    tryExampleButton: 'उदाहरण पहा: थकलेला पगार',
    openDraftButton: 'सारांश आणि मसुदा पहा',
    demoModeNotice: 'सर्व्हरवर AI की उपलब्ध नसल्याने डेमो मोड सुरू आहे. चाचणीसाठी नमुना संभाषण आणि मसुदा दिला आहे.',
    liveModeLabel: 'लाइव्ह AI मोड',
    demoModeLabel: 'डेमो मोड',
    toggleDemoLabel: 'मोड बदला',
    temporaryNotice: 'हे संभाषण केवळ या सत्रापुरते तात्पुरते आहे. कृपया आधार क्रमांक किंवा बँक पासवर्ड देऊ नका.',
    micSpeak: 'बोलण्यासाठी दाबा',
    micListening: 'ऐकत आहोत... आता बोला',
    micStop: 'माइक बंद करा',
    micUnsupported: 'या ब्राउझरमध्ये माइक उपलब्ध नाही. कृपया खाली तुमचा संदेश टाइप करा.',
    micUnclearPrompt: 'माफ करा, आवाज स्पष्ट ऐकू आला नाही. कृपया हळू पुन्हा बोला किंवा खालील मजकूर दुरुस्त करा.',
    repeatPromptButton: 'पुन्हा बोला',
    editRecognizedLabel: 'पाठवण्यापूर्वी ऐकलेला मजकूर तपासा किंवा दुरुस्त करा:',
    sendRecognizedButton: 'पाठवा',
    clearTranscriptButton: 'पुसा',
    textFallbackPlaceholder: 'किंवा तुमची समस्या येथे सोप्या शब्दांत लिहा...',
    sendMessageButton: 'पाठवा',
    speakerMute: 'आवाज बंद',
    speakerUnmute: 'आवाज सुरू',
    replayVoice: 'ऐका',
    assistantTitle: 'सामान्य AI आवाज सहाय्यक',
    assistantSubtitle: 'काय घडले ते सांगा. तुम्ही मराठी किंवा मिश्र बोलभाषेत बोलू शकता.',
    assistantInitialGreeting:
      'नमस्कार! मी न्याय साथी आहे. कृपया माइकचे बटण दाबून आजची तुमची अडचण सोप्या शब्दांत सांगा.',
    needsGeneralInfo: 'ओळख: सामान्य माहिती आवश्यक',
    needsLegalAssistance: 'ओळख: कायदेशीर मदत आवश्यक',
    needsClarification: 'माहिती स्पष्ट करत आहोत',
    connectToLawyerBtn: 'AI वकिलाशी जोडा',
    generateDraftBtn: 'सारांश आणि मसुदा बनवा',
    editMessageBtn: 'दुरुस्त करा',
    saveEditBtn: 'बदलून पाठवा',
    cancelEditBtn: 'रद्द करा',
    lawyerTitle: 'AI वकील सल्लामसलत',
    lawyerName: 'अ‍ॅड. मीरा (AI कायदेशीर मार्गदर्शक)',
    lawyerRole: 'मार्गदर्शित कायदेशीर माहिती सत्र',
    lawyerCallActive: 'कॉल सुरू आहे',
    lawyerSpeaking: 'बोलत आहेत...',
    lawyerListening: 'तुमचे ऐकत आहेत...',
    lawyerInitialGreeting:
      'नमस्कार, मी अ‍ॅडव्होकेट मीरा, तुमची AI कायदेशीर मार्गदर्शक. पुढील पावले सांगण्यापूर्वी मी काही छोटे प्रश्न विचारेन. तुम्हाला आज कोणत्या विषयावर मदत हवी आहे?',
    loadWagesExampleBtn: 'उदाहरण लोड करा: थकलेला पगार',
    endCallBtn: 'कॉल थांबवा आणि मसुदा बनवा',
    showTranscriptBtn: 'संभाषण दाखवा',
    hideTranscriptBtn: 'संभाषण लपवा',
    legalAidTitle: 'कायदेशीर मदत आणि तक्रार मसुदा',
    legalAidSubtitle: 'तुमच्या समस्येचा सारांश वाचा, तक्रारीचा मसुदा कॉपी किंवा डाउनलोड करा आणि मोफत मानवी कायदेशीर मदत मिळवा.',
    generatingDraft: 'तुमच्या समस्येचा सारांश आणि तक्रार मसुदा तयार होत आहे...',
    summarySectionTitle: 'तुमच्या समस्येचा सारांश',
    fieldIssue: 'विषय',
    fieldWho: 'संबंधित व्यक्ती / कामाचे ठिकाण',
    fieldWhat: 'काय घडले',
    fieldTimeline: 'कालावधी आणि रक्कम',
    fieldEvidence: 'उपलब्ध पुरावे',
    fieldGuidance: 'मदतीचा विभाग',
    fieldNextSteps: 'पुढील व्यावहारिक पावले',
    draftSectionTitle: 'प्राथमिक तक्रार मसुदा',
    copyDraftBtn: 'मसुदा कॉपी करा',
    copiedDraftBtn: 'कॉपी झाले!',
    downloadDraftBtn: 'मसुदा डाउनलोड करा',
    regenerateDraftBtn: 'मसुदा पुन्हा तयार करा',
    disclaimerTitle: 'महत्त्वाची सूचना',
    disclaimerBody:
      'हा सारांश आणि मसुदा केवळ सामान्य माहितीसाठी आहे. याला औपचारिक कायदेशीर सल्ला किंवा निकालाची हमी समजू नये. अर्ज सादर करण्यापूर्वी कृपया पात्र वकील किंवा विधी सेवा प्राधिकरणाच्या अधिकाऱ्यांकडून तपासून घ्या.',
    helplinesTitle: 'मोफत कायदेशीर मदत आणि मानवी वकील संपर्क',
    helplinesSubtitle: 'भारतामध्ये कामगार, महिला, ज्येष्ठ नागरिक आणि अल्प उत्पन्न असलेले नागरिक मोफत कायदेशीर सल्ला आणि मदत मिळवू शकतात.',
    noConversationTitle: 'प्रथम संभाषण सुरू करा',
    noConversationBody: 'सारांश आणि मसुदा तयार करण्यासाठी आवाज सहाय्यक किंवा AI वकिलाशी बोला, किंवा थकलेल्या पगाराचे उदाहरण वापरून पहा.',
    backToHomeBtn: 'होमवर परत जा',
    exampleWagesMessages: {
      user1: 'माझ्या बांधकाम कंत्राटदाराने गेल्या दोन महिन्यांपासून माझा पगार दिलेला नाही. सुमारे २४,००० रुपये थकले आहेत.',
      user2: 'पुण्यातील रमेश बिल्डर्स असे त्यांचे नाव आहे. गेल्या आठवड्यात पैसे देण्याचे आश्वासन देणारे व्हॉट्सअ‍ॅप मेसेज माझ्याकडे आहेत आणि दोन सहकारी साक्षीदार आहेत.',
    },
  },
};

export function getLanguageOption(code: LanguageCode): LanguageOption {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[3];
}
