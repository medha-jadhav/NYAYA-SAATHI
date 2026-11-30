import type {
  AssistantApiResponse,
  HelplineItem,
  LanguageCode,
  LegalAssistancePayload,
} from '../src/types.ts';

interface SimpleMessage {
  role: 'user' | 'assistant';
  text: string;
}

const HELPLINES_BY_LANG: Record<LanguageCode, HelplineItem[]> = {
  en: [
    {
      name: 'NALSA Free Legal Aid Helpline',
      contact: '15100 (Toll-Free)',
      description: 'National Legal Services Authority helpline for free legal advice and free lawyer support across India.',
    },
    {
      name: 'District Legal Services Authority (DLSA)',
      contact: 'Nearest District Court Complex',
      description: 'Walk in to the Legal Aid Clinic at your local District or Taluka Court for free help with drafting and representation.',
    },
    {
      name: 'Tele-Law Citizen Service',
      contact: 'tele-law.in / Nearest CSC Centre',
      description: 'Connects citizens at Common Service Centres with panel lawyers via video or telephone.',
    },
    {
      name: 'Labour Grievance (Samadhan Portal)',
      contact: 'samadhan.labour.gov.in',
      description: 'Government portal and local Labour Commissioner office for unpaid wages and workplace disputes.',
    },
  ],
  hi: [
    {
      name: 'NALSA मुफ़्त कानूनी सहायता हेल्पलाइन',
      contact: '15100 (टोल-फ़्री)',
      description: 'पूरे भारत में मुफ़्त कानूनी सलाह और सरकारी वकील की सहायता के लिए राष्ट्रीय हेल्पलाइन।',
    },
    {
      name: 'जिला विधिक सेवा प्राधिकरण (DLSA)',
      contact: 'नज़दीकी ज़िला न्यायालय परिसर',
      description: 'मुफ़्त आवेदन लिखवाने और वकील सहायता के लिए अपने ज़िले या तहसील कोर्ट के लीगल एड क्लिनिक में जाएँ।',
    },
    {
      name: 'टेली-लॉ नागरिक सेवा',
      contact: 'tele-law.in / नज़दीकी CSC केंद्र',
      description: 'जन सेवा केंद्र (CSC) के माध्यम से पैनल वकीलों से फ़ोन या वीडियो पर मुफ़्त कानूनी सलाह।',
    },
    {
      name: 'श्रम विभाग शिकायत (समाधान पोर्टल)',
      contact: 'samadhan.labour.gov.in',
      description: 'बकाया वेतन या मज़दूरी विवाद के लिए श्रम आयुक्त कार्यालय और ऑनलाइन शिकायत पोर्टल।',
    },
  ],
  te: [
    {
      name: 'NALSA ఉచిత న్యాయ సహాయ హెల్ప్‌లైన్',
      contact: '15100 (టోల్-ఫ్రీ)',
      description: 'భారతదేశం అంతటా ఉచిత న్యాయ సలహా మరియు ఉచిత న్యాయవాది సహాయం కోసం జాతీయ హెల్ప్‌లైన్.',
    },
    {
      name: 'జిల్లా న్యాయ సేవా అధికార సంస్థ (DLSA)',
      contact: 'సమీప జిల్లా కోర్టు ప్రాంగణం',
      description: 'ఉచిత దరఖాస్తు మరియు న్యాయవాది సహాయం కోసం మీ జిల్లా లేదా తాలూకా కోర్టు లీగల్ ఎయిడ్ క్లినిక్‌ను సంప్రదించండి.',
    },
    {
      name: 'టెలి-లా పౌర సేవ',
      contact: 'tele-law.in / సమీప CSC కేంద్రం',
      description: 'కామన్ సర్వీస్ సెంటర్ ద్వారా ప్యానెల్ న్యాయవాదులతో ఫోన్ లేదా వీడియో ద్వారా మాట్లాడే సదుపాయం.',
    },
    {
      name: 'కార్మిక ఫిర్యాదు (సమాధాన్ పోర్టల్)',
      contact: 'samadhan.labour.gov.in',
      description: 'చెల్లించని వేతనాలు మరియు పని ప్రదేశ సమస్యల కోసం కార్మిక కమిషనర్ కార్యాలయం మరియు పోర్టల్.',
    },
  ],
  mr: [
    {
      name: 'NALSA मोफत कायदेशीर मदत हेल्पलाइन',
      contact: '15100 (टोल-फ्री)',
      description: 'संपूर्ण भारतात मोफत कायदेशीर सल्ला आणि मोफत वकील मदतीसाठी राष्ट्रीय हेल्पलाइन.',
    },
    {
      name: 'जिल्हा विधी सेवा प्राधिकरण (DLSA)',
      contact: 'जवळचे जिल्हा न्यायालय संकुल',
      description: 'मोफत तक्रार मसुदा तपासणी आणि वकील मदतीसाठी तुमच्या जिल्हा किंवा तालुका न्यायालयातील लीगल एड क्लिनिकला भेट द्या.',
    },
    {
      name: 'टेली-लॉ नागरिक सेवा',
      contact: 'tele-law.in / जवळचे CSC केंद्र',
      description: 'महा-ई-सेवा / CSC केंद्राद्वारे पॅनेल वकिलांशी फोन किंवा व्हिडिओवर कायदेशीर सल्ला.',
    },
    {
      name: 'कामगार तक्रार (समाधान पोर्टल)',
      contact: 'samadhan.labour.gov.in',
      description: 'थकलेला पगार आणि कामाच्या ठिकाणच्या तक्रारींसाठी कामगार आयुक्त कार्यालय आणि पोर्टल.',
    },
  ],
};

function matchesAny(text: string, keywords: string[]): boolean {
  const lower = text.toLowerCase();
  return keywords.some((k) => lower.includes(k));
}

export function getDemoHelplines(language: LanguageCode): HelplineItem[] {
  return HELPLINES_BY_LANG[language] ?? HELPLINES_BY_LANG.en;
}

export function generateDemoAssistantReply(
  mode: 'general' | 'lawyer',
  language: LanguageCode,
  messages: SimpleMessage[]
): AssistantApiResponse {
  const userMessages = messages.filter((m) => m.role === 'user');
  const latest = userMessages[userMessages.length - 1]?.text.trim() ?? '';
  const fullText = userMessages.map((m) => m.text).join(' ');

  if (latest.length < 3) {
    const unclearMap: Record<LanguageCode, string> = {
      en: 'I did not catch that clearly. Could you please speak slowly or type a few words about your problem?',
      hi: 'आपकी बात साफ़ समझ नहीं आई। कृपया थोड़ा धीरे दोबारा बोलें या अपनी समस्या कुछ शब्दों में लिखें।',
      te: 'మీ మాట స్పష్టంగా అర్థం కాలేదు. దయచేసి కొంచెం నెమ్మదిగా మళ్లీ చెప్పండి లేదా కొన్ని మాటల్లో టైప్ చేయండి.',
      mr: 'तुमचे बोलणे स्पष्ट समजले नाही. कृपया थोडे हळू पुन्हा सांगा किंवा तुमची अडचण काही शब्दांत लिहा.',
    };
    return {
      reply: unclearMap[language],
      needsType: 'clarification',
      readyForLawyer: false,
      readyForDraft: false,
      clarificationNeeded: true,
      topicLabel: language === 'en' ? 'Clarification' : language === 'hi' ? 'स्पष्टीकरण' : language === 'te' ? 'వివరణ' : 'स्पष्टीकरण',
      isDemo: true,
    };
  }

  const isWages = matchesAny(fullText, [
    'wage',
    'salary',
    'pay',
    'paid',
    'contractor',
    'employer',
    'owner',
    'work',
    'वेतन',
    'मज़दूरी',
    'मजदूरी',
    'पैसे',
    'ठेकेदार',
    'पगार',
    'कंत्राटदार',
    'मजुरी',
    'జీతం',
    'కూలీ',
    'కాంట్రాక్టర్',
    'డబ్బులు',
  ]);

  const isRent = matchesAny(fullText, [
    'rent',
    'landlord',
    'deposit',
    'house',
    'tenant',
    'evict',
    'किराया',
    'मकान',
    'जमा',
    'भाडे',
    'घरमालक',
    'అద్దె',
    'ఇల్లు',
  ]);

  const isGeneralQuestion = matchesAny(latest, [
    'what is',
    'how does',
    'legal aid',
    'nalsa',
    'rights',
    'क्या है',
    'अधिकार',
    'मुफ़्त',
    'ఏమిటి',
    'హక్కులు',
    'काय आहे',
    'हक्क',
  ]) && userMessages.length === 1 && !isWages && !isRent;

  if (isGeneralQuestion) {
    const infoReplies: Record<LanguageCode, string> = {
      en: 'Every citizen in India has the right to basic legal information, and eligible people—such as workers, women, senior citizens, and low-income families—can get a free lawyer through NALSA on helpline 15100. Are you asking for yourself or someone else, and is there a specific dispute you would like to discuss?',
      hi: 'भारत में हर नागरिक को अपने अधिकारों की जानकारी पाने का हक है। मज़दूर, महिलाएँ, वरिष्ठ नागरिक और कम आय वाले लोग NALSA की हेल्पलाइन 15100 पर मुफ़्त वकील की मदद ले सकते हैं। क्या आप किसी खास समस्या के बारे में पूछना चाहते हैं?',
      te: 'భారతదేశంలో ప్రతి పౌరుడికి తమ హక్కుల గురించి తెలుసుకునే హక్కు ఉంది. కార్మికులు, మహిళలు, వృద్ధులు మరియు తక్కువ ఆదాయం ఉన్నవారు NALSA హెల్ప్‌లైన్ 15100 ద్వారా ఉచిత న్యాయవాది సహాయం పొందవచ్చు. మీకు ఏదైనా ప్రత్యేక సమస్య ఉందా?',
      mr: 'भारतातील प्रत्येक नागरिकाला आपल्या हक्कांची माहिती मिळवण्याचा अधिकार आहे. कामगार, महिला, ज्येष्ठ नागरिक आणि अल्प उत्पन्न गटातील लोक NALSA च्या 15100 हेल्पलाइनवर मोफत वकिलांची मदत घेऊ शकतात. तुम्हाला एखाद्या विशिष्ट समस्येबद्दल विचारायचे आहे का?',
    };
    return {
      reply: infoReplies[language],
      needsType: 'general_info',
      readyForLawyer: true,
      readyForDraft: false,
      clarificationNeeded: false,
      topicLabel: language === 'en' ? 'General Rights Info' : language === 'hi' ? 'सामान्य अधिकार जानकारी' : language === 'te' ? 'సాధారణ హక్కుల సమాచారం' : 'सामान्य हक्क माहिती',
      isDemo: true,
    };
  }

  if (isWages) {
    const hasDetails =
      userMessages.length >= 2 ||
      matchesAny(fullText, ['whatsapp', 'message', 'witness', 'coworker', 'builder', 'pune', 'व्हाट्सएप', 'गवाह', 'व्हॉट्सअ‍ॅप', 'साक्षीदार', 'వాట్సాప్', 'సాక్షి']);

    if (!hasDetails) {
      const followUps: Record<LanguageCode, string> = {
        en:
          mode === 'lawyer'
            ? 'I understand how stressful unpaid wages can be, and I am here to help you step by step. Before we look at next steps, could you tell me two things: first, the name or place of the employer or contractor; and second, do you have any proof such as WhatsApp messages, attendance records, or coworkers who saw you work?'
            : 'Not receiving earned wages is a serious issue where legal assistance can help. To guide you better, could you share your employer or contractor name, city, and whether you have messages or coworkers as proof? You can also connect directly to our AI Lawyer anytime.',
        hi:
          mode === 'lawyer'
            ? 'मेहनत की मज़दूरी न मिलना बहुत चिंता की बात है, मैं कदम-दर-कदम आपकी मदद करूँगी। आगे का रास्ता बताने से पहले कृपया दो बातें बताएँ: ठेकेदार या कंपनी का नाम और शहर क्या है, और क्या आपके पास व्हाट्सएप मैसेज, हाज़िरी या साथी मज़दूरों जैसे कोई सबूत हैं?'
            : 'मेहनत का वेतन न मिलना एक गंभीर विषय है जिसमें कानूनी सहायता मदद कर सकती है। बेहतर जानकारी के लिए कृपया ठेकेदार या मालिक का नाम, शहर और यह बताएँ कि क्या आपके पास कोई मैसेज या गवाह हैं। आप सीधे AI वकील से भी जुड़ सकते हैं।',
        te:
          mode === 'lawyer'
            ? 'కష్టపడి పనిచేసిన జీతం రాకపోవడం చాలా ఇబ్బందికరమైన విషయం. తదుపరి దశలు చెప్పే ముందు రెండు వివరాలు చెప్పండి: కాంట్రాక్టర్ లేదా యజమాని పేరు, ఊరు ఏమిటి? అలాగే వాట్సాప్ మెసేజ్‌లు, హాజరు రికార్డు లేదా తోటి కార్మికుల సాక్ష్యం ఉందా?'
            : 'పని చేసిన జీతం ఇవ్వకపోవడం న్యాయ సహాయం అవసరమయ్యే విషయం. దయచేసి కాంట్రాక్టర్ పేరు, ప్రాంతం మరియు మీ దగ్గర ఉన్న మెసేజ్‌లు లేదా సాక్ష్యాల గురించి చెప్పండి. మీరు AI లాయర్‌తో కూడా మాట్లాడవచ్చు.',
        mr:
          mode === 'lawyer'
            ? 'कष्टाचा पगार न मिळणे ही खूप चिंतेची बाब आहे. पुढील पावले सांगण्यापूर्वी कृपया दोन गोष्टी सांगा: कंत्राटदार किंवा मालकाचे नाव आणि गाव काय आहे, आणि तुमच्याकडे व्हॉट्सअ‍ॅप मेसेज, हजेरी नोंद किंवा सहकारी साक्षीदार असे पुरावे आहेत का?'
            : 'काम केलेल्या मजुरीचे पैसे न मिळणे यासाठी कायदेशीर मदत उपयुक्त ठरू शकते. कृपया कंत्राटदाराचे नाव, शहर आणि तुमच्याकडे काही मेसेज किंवा साक्षीदार आहेत का ते सांगा. तुम्ही थेट AI वकिलाशी देखील बोलू शकता.',
      };

      return {
        reply: followUps[language],
        needsType: 'legal_assistance',
        readyForLawyer: true,
        readyForDraft: false,
        clarificationNeeded: false,
        topicLabel: language === 'en' ? 'Unpaid Wages' : language === 'hi' ? 'बकाया वेतन' : language === 'te' ? 'చెల్లించని వేతనం' : 'थकलेला पगार',
        isDemo: true,
      };
    }

    const guidanceReplies: Record<LanguageCode, string> = {
      en: 'Thank you for sharing those details. In India, workers have a clear right to receive earned wages without unfair delay, and WhatsApp promises plus coworker statements are helpful supporting records. Practical next steps are: first, save screenshots of all messages; second, send a simple written notice asking for payment within 7 days; and third, if unpaid, submit a complaint to the local Labour Commissioner or call NALSA free legal aid on 15100. Would you like me to prepare your problem summary and complaint draft now?',
      hi: 'पूरी जानकारी देने के लिए धन्यवाद। भारत में मज़दूरों को समय पर पूरा वेतन पाने का अधिकार है, और व्हाट्सएप संदेश तथा साथी कामगारों की गवाही उपयोगी प्रमाण माने जाते हैं। अगले व्यावहारिक कदम हैं: पहले सभी मैसेज के स्क्रीनशॉट सुरक्षित रखें, फिर 7 दिनों में भुगतान के लिए एक सरल लिखित मांग पत्र भेजें, और पैसे न मिलने पर स्थानीय श्रम आयुक्त या NALSA की मुफ़्त हेल्पलाइन 15100 पर संपर्क करें। क्या आप अभी अपनी समस्या का सारांश और शिकायत ड्राफ्ट तैयार करवाना चाहेंगे?',
      te: 'వివరాలు చెప్పినందుకు ధన్యవాదాలు. భారతదేశంలో కార్మికులకు తాము చేసిన పనికి న్యాయమైన వేతనం పొందే హక్కు ఉంది. వాట్సాప్ మెసేజ్‌లు మరియు తోటి కార్మికుల సాక్ష్యం మంచి ఆధారాలుగా ఉపయోగపడతాయి. తదుపరి దశలు: ముందుగా మెసేజ్ స్క్రీన్‌షాట్‌లు భద్రపరచండి, 7 రోజుల్లో డబ్బు చెల్లించాలని ఒక సాధారణ రాతపూర్వక అభ్యర్థన ఇవ్వండి, చెల్లించకపోతే స్థానిక లేబర్ కమిషనర్‌ను లేదా ఉచిత న్యాయ సహాయం కోసం 15100 నంబర్‌ను సంప్రదించండి. ఇప్పుడు మీ ఫిర్యాదు డ్రాఫ్ట్ సిద్ధం చేయమంటారా?',
      mr: 'सविस्तर माहिती दिल्याबद्दल धन्यवाद. भारतात कामगारांना केलेल्या कामाचा पगार वेळेवर मिळण्याचा हक्क आहे. व्हॉट्सअ‍ॅप मेसेज आणि सहकाऱ्यांची साक्ष हे उपयुक्त पुरावे ठरू शकतात. पुढील पावले अशी: प्रथम सर्व मेसेजचे स्क्रीनशॉट जतन करा, ७ दिवसांत पगार देण्याची साधी लेखी मागणी द्या आणि पैसे न मिळाल्यास स्थानिक कामगार आयुक्त कार्यालय किंवा NALSA च्या मोफत 15100 हेल्पलाइनशी संपर्क साधा. आपण आता तक्रारीचा मसुदा तयार करूया का?',
    };

    return {
      reply: guidanceReplies[language],
      needsType: 'legal_assistance',
      readyForLawyer: true,
      readyForDraft: true,
      clarificationNeeded: false,
      topicLabel: language === 'en' ? 'Unpaid Wages' : language === 'hi' ? 'बकाया वेतन' : language === 'te' ? 'చెల్లించని వేతనం' : 'थकलेला पगार',
      isDemo: true,
    };
  }

  if (isRent) {
    const hasFollowUp = userMessages.length >= 2;
    if (!hasFollowUp) {
      const rentQ: Record<LanguageCode, string> = {
        en: 'I can help explain housing and deposit rights in simple terms. Could you tell me if you have a written rent agreement or payment receipts, and how long ago the issue started?',
        hi: 'मैं किराये और सिक्योरिटी डिपॉज़िट से जुड़े नियम सरल शब्दों में समझा सकता हूँ। कृपया बताएँ कि क्या आपके पास किरायानामा या पेमेंट रसीद है, और यह समस्या कब से शुरू हुई?',
        te: 'అద్దె మరియు డిపాజిట్ హక్కుల గురించి నేను సులభంగా వివరించగలను. మీ దగ్గర అద్దె ఒప్పందం లేదా చెల్లింపు రసీదులు ఉన్నాయా, మరియు ఈ సమస్య ఎప్పుడు మొదలైంది?',
        mr: 'भाडे आणि डिपॉझिटशी संबंधित हक्क मी सोप्या शब्दांत समजावून सांगू शकतो. तुमच्याकडे भाडेकरार किंवा पैसे भरल्याच्या पावत्या आहेत का, आणि ही समस्या कधी सुरू झाली?',
      };
      return {
        reply: rentQ[language],
        needsType: 'legal_assistance',
        readyForLawyer: true,
        readyForDraft: false,
        clarificationNeeded: false,
        topicLabel: language === 'en' ? 'Housing & Deposit' : language === 'hi' ? 'किराया और आवास' : language === 'te' ? 'అద్దె & నివాసం' : 'भाडे आणि घर',
        isDemo: true,
      };
    }

    const rentAns: Record<LanguageCode, string> = {
      en: 'Thank you. Keep all bank transfer records, rent receipts, and messages safe. You can send a polite written request asking for a clear timeline or return of deposit, and if unresolved, seek free legal guidance from your District Legal Services Authority (15100). You can now generate a summary and draft to review with a lawyer.',
      hi: 'धन्यवाद। सभी बैंक ट्रांसफर रसीदें और संदेश संभालकर रखें। आप एक विनम्र लिखित अनुरोध भेज सकते हैं, और समाधान न होने पर ज़िला विधिक सेवा प्राधिकरण (15100) से मुफ़्त सलाह ले सकते हैं। अब आप सारांश और ड्राफ्ट बना सकते हैं।',
      te: 'ధన్యవాదాలు. అన్ని చెల్లింపు రసీదులు మరియు మెసేజ్‌లు భద్రంగా ఉంచండి. ముందుగా రాతపూర్వకంగా స్పష్టమైన అభ్యర్థన పంపండి, పరిష్కారం కాకపోతే జిల్లా న్యాయ సేవా సంస్థ (15100) సహాయం తీసుకోవచ్చు. ఇప్పుడు మీరు సారాంశం మరియు డ్రాఫ్ట్ తయారు చేసుకోవచ్చు.',
      mr: 'धन्यवाद. सर्व बँक व्यवहार पावत्या आणि मेसेज जतन ठेवा. तुम्ही प्रथम विनंतीपत्र पाठवू शकता आणि प्रश्न न सुटल्यास जिल्हा विधी सेवा प्राधिकरणाची (15100) मोफत मदत घेऊ शकता. आता तुम्ही सारांश आणि तक्रार मसुदा तयार करू शकता.',
    };
    return {
      reply: rentAns[language],
      needsType: 'legal_assistance',
      readyForLawyer: true,
      readyForDraft: true,
      clarificationNeeded: false,
      topicLabel: language === 'en' ? 'Housing & Deposit' : language === 'hi' ? 'किराया और आवास' : language === 'te' ? 'అద్దె & నివాసం' : 'भाडे आणि घर',
      isDemo: true,
    };
  }

  // Generic progressive follow-up for any other real-world issue
  if (userMessages.length === 1) {
    const genericFollowUp: Record<LanguageCode, string> = {
      en: 'Thank you for sharing this. To understand your situation clearly before suggesting next steps, could you tell me who the other person or organisation is, when this happened, and whether you have any bills, messages, or witnesses?',
      hi: 'अपनी बात साझा करने के लिए धन्यवाद। सही जानकारी देने से पहले कृपया बताएँ कि दूसरा पक्ष या संस्था कौन है, यह घटना कब हुई, और क्या आपके पास कोई बिल, मैसेज या गवाह हैं?',
      te: 'మీ సమస్య చెప్పినందుకు ధన్యవాదాలు. తదుపరి సూచనలు ఇచ్చే ముందు, ఇందులో ఉన్న మరో వ్యక్తి లేదా సంస్థ ఎవరు, ఇది ఎప్పుడు జరిగింది, మరియు మీ దగ్గర రసీదులు లేదా మెసేజ్‌లు ఉన్నాయా అని చెప్పగలరా?',
      mr: 'तुमची अडचण सांगितल्याबद्दल धन्यवाद. पुढील पावले सांगण्यापूर्वी कृपया सांगा की समोरची व्यक्ती किंवा संस्था कोण आहे, हे कधी घडले आणि तुमच्याकडे काही पावत्या, मेसेज किंवा साक्षीदार आहेत का?',
    };
    return {
      reply: genericFollowUp[language],
      needsType: 'legal_assistance',
      readyForLawyer: true,
      readyForDraft: false,
      clarificationNeeded: false,
      topicLabel: language === 'en' ? 'Citizen Legal Query' : language === 'hi' ? 'नागरिक कानूनी प्रश्न' : language === 'te' ? 'పౌర న్యాయ ప్రశ్న' : 'नागरिक कायदेशीर प्रश्न',
      isDemo: true,
    };
  }

  const genericSummaryHint: Record<LanguageCode, string> = {
    en: 'Thank you for explaining the details. Keeping a written record of dates, amounts, and messages is the strongest first step. You can now prepare a basic complaint draft and speak with a free legal aid lawyer via NALSA helpline 15100 to verify your options.',
    hi: 'विवरण बताने के लिए धन्यवाद। तारीखों, राशि और संदेशों का लिखित रिकॉर्ड रखना सबसे ज़रूरी पहला कदम है। अब आप अपना प्रारंभिक शिकायत ड्राफ्ट बना सकते हैं और NALSA हेल्पलाइन 15100 पर किसी असली वकील से सलाह ले सकते हैं।',
    te: 'వివరాలు చెప్పినందుకు ధన్యవాదాలు. తేదీలు, మొత్తం మరియు మెసేజ్‌ల రికార్డు భద్రపరచడం ముఖ్యమైన మొదటి అడుగు. ఇప్పుడు మీరు ప్రాథమిక ఫిర్యాదు డ్రాఫ్ట్ తయారు చేసి, NALSA 15100 హెల్ప్‌లైన్ ద్వారా న్యాయవాది సలహా తీసుకోవచ్చు.',
    mr: 'तपशील दिल्याबद्दल धन्यवाद. तारखा, रक्कम आणि मेसेजची लेखी नोंद ठेवणे हे पहिले महत्त्वाचे पाऊल आहे. आता तुम्ही प्राथमिक तक्रार मसुदा तयार करून NALSA 15100 हेल्पलाइनद्वारे वकिलांचा सल्ला घेऊ शकता.',
  };

  return {
    reply: genericSummaryHint[language],
    needsType: 'legal_assistance',
    readyForLawyer: true,
    readyForDraft: true,
    clarificationNeeded: false,
    topicLabel: language === 'en' ? 'Legal Assistance' : language === 'hi' ? 'कानूनी सहायता' : language === 'te' ? 'న్యాయ సహాయం' : 'कायदेशीर मदत',
    isDemo: true,
  };
}

export function generateDemoDraft(
  language: LanguageCode,
  messages: SimpleMessage[]
): LegalAssistancePayload {
  const userText = messages
    .filter((m) => m.role === 'user')
    .map((m) => m.text)
    .join(' ');

  const isWages = matchesAny(userText, [
    'wage',
    'salary',
    'pay',
    'paid',
    'contractor',
    'employer',
    'वेतन',
    'मज़दूरी',
    'मजदूरी',
    'ठेकेदार',
    'पगार',
    'कंत्राटदार',
    'मजुरी',
    'జీతం',
    'కూలీ',
    'కాంట్రాక్టర్',
  ]);

  if (isWages) {
    const snippet = userText.slice(0, 260) || 'Unpaid construction wages';
    const payloads: Record<LanguageCode, LegalAssistancePayload> = {
      en: {
        summary: {
          issueTitle: 'Non-Payment of Earned Wages',
          whoIsInvolved: 'Worker (Complainant) and Employer / Contractor (as mentioned in conversation)',
          whatHappened: `Earned wages remain unpaid after work was completed. Details shared: "${snippet}"`,
          timelineAndAmount: 'Mentioned in conversation (please verify exact work dates and rupee amount before submitting)',
          evidenceMentioned: 'Messages/promises of payment and coworkers/witnesses mentioned during the session',
          guidanceCategory: 'Labour & Wage Payment Support',
          simpleExplanation:
            'Workers have the right to receive agreed wages on time. Keeping proof of work and submitting a written complaint to the Labour Officer or seeking free help from Legal Services Authority are standard first steps.',
          nextSteps: [
            'Save screenshots of WhatsApp/SMS messages and note coworker names.',
            'Have this draft checked by a qualified lawyer or DLSA Legal Aid Clinic (call 15100).',
            'Submit the checked application to the local Labour Commissioner or on the Samadhan portal.',
          ],
        },
        draft: {
          recipientTitle: 'To, The Assistant Labour Commissioner / Labour Officer, [City / District Name]',
          subject: 'Subject: Request for assistance regarding unpaid wages',
          body: `Date: [Today's Date]

To,
The Labour Commissioner / Concerned Authority,
[District / Area Office Address]

Subject: Complaint regarding non-payment of earned wages

Respected Sir / Madam,

I, [Your Full Name], residing at [Your Address], phone number [Your Phone Number], respectfully submit that I worked under [Employer / Contractor Name and Address] during the period [Start Date to End Date].

Despite completing the assigned work, my earned wages amounting to approximately [Amount in Rupees] have not been paid to me. Summary of facts shared:
${userText || 'Two months of wages remain unpaid despite repeated requests.'}

I have supporting details such as [mention WhatsApp messages / attendance notes / witness names if available]. I have repeatedly requested payment, but the dues remain pending.

I kindly request your good office to look into this matter and help facilitate the payment of my pending earned wages.

Yours faithfully,

[Your Signature / Thumb Impression]
Name: [Your Full Name]
Phone: [Your Phone Number]`,
          placeholdersNote: 'Replace every bracketed [item] with your verified details and ask a lawyer to review before submission.',
        },
        recommendedHelplines: getDemoHelplines('en'),
        isDemo: true,
      },
      hi: {
        summary: {
          issueTitle: 'मेहनत के बकाया वेतन का भुगतान न होना',
          whoIsInvolved: 'कामगार (आवेदक) एवं नियोक्ता / ठेकेदार',
          whatHappened: `काम पूरा करने के बाद भी बकाया मज़दूरी का भुगतान नहीं किया गया है। साझा विवरण: "${snippet}"`,
          timelineAndAmount: 'बातचीत में बताए गए महीने और राशि (जमा करने से पहले सही तारीख और रकम जाँच लें)',
          evidenceMentioned: 'भुगतान के वादे से जुड़े व्हाट्सएप संदेश और साथी कामगारों की गवाही',
          guidanceCategory: 'श्रम एवं वेतन भुगतान सहायता',
          simpleExplanation:
            'हर कामगार को किए गए काम का पूरा वेतन समय पर मिलने का अधिकार है। संदेशों के सबूत संभालकर श्रम आयुक्त या ज़िला विधिक सेवा प्राधिकरण (15100) से मदद लेना सही पहला कदम है।',
          nextSteps: [
            'व्हाट्सएप/SMS संदेशों के स्क्रीनशॉट और साथी गवाहों के नाम सुरक्षित रखें।',
            'किसी योग्य वकील या DLSA लीगल एड क्लिनिक (हेल्पलाइन 15100) से यह ड्राफ्ट जाँचवाएँ।',
            'जाँच के बाद स्थानीय श्रम आयुक्त कार्यालय या समाधान पोर्टल पर आवेदन जमा करें।',
          ],
        },
        draft: {
          recipientTitle: 'सेवा में, सहायक श्रम आयुक्त / श्रम अधिकारी, [ज़िला / शहर का नाम]',
          subject: 'विषय: बकाया मज़दूरी / वेतन भुगतान दिलाने के संबंध में आवेदन',
          body: `दिनांक: [आज की तारीख]

सेवा में,
श्रीमान श्रम आयुक्त / श्रम अधिकारी महोदय,
[कार्यालय का पता व ज़िला]

विषय: बकाया वेतन के भुगतान में सहायता हेतु निवेदन।

महोदय/महोदया,

निवेदन है कि मैं [आपका पूरा नाम], निवासी [आपका पता], मोबाइल नंबर [आपका नंबर], ने [ठेकेदार / मालिक का नाम और पता] के अधीन दिनांक [शुरुआत की तारीख] से [अंतिम तारीख] तक कार्य किया है।

पूरा काम करने के बावजूद मुझे लगभग [बकाया राशि रुपये में] रुपये का भुगतान अभी तक नहीं मिला है। मुख्य विवरण:
${userText || 'दो महीने की मज़दूरी बार-बार निवेदन करने के बाद भी बकाया है।'}

मेरे पास इस संबंध में [व्हाट्सएप संदेश / हाज़िरी / साथी मज़दूरों की जानकारी] उपलब्ध है। बार-बार माँगने पर भी भुगतान नहीं किया गया है।

अतः आपसे विनम्र अनुरोध है कि इस मामले की जाँच कर मेरी बकाया मज़दूरी दिलाने की कृपा करें।

भवदीय,

[आपके हस्ताक्षर / अंगूठे का निशान]
नाम: [आपका पूरा नाम]
मोबाइल: [आपका फोन नंबर]`,
          placeholdersNote: 'कोष्ठक [ ] में दी गई जगह पर अपनी सही जानकारी भरें और जमा करने से पहले वकील से जाँच करवाएँ।',
        },
        recommendedHelplines: getDemoHelplines('hi'),
        isDemo: true,
      },
      te: {
        summary: {
          issueTitle: 'చేసిన పనికి వేతన బకాయి చెల్లించకపోవడం',
          whoIsInvolved: 'కార్మికుడు (దరఖాస్తుదారు) మరియు కాంట్రాక్టర్ / యజమాని',
          whatHappened: `పని పూర్తి చేసినప్పటికీ రావాల్సిన వేతనం చెల్లించలేదు. చెప్పిన వివరాలు: "${snippet}"`,
          timelineAndAmount: 'సంభాషణలో చెప్పిన కాలం & మొత్తం (సమర్పించే ముందు ఖచ్చితమైన తేదీలు సరిచూడండి)',
          evidenceMentioned: 'చెల్లిస్తామని పంపిన వాట్సాప్ మెసేజ్‌లు మరియు తోటి కార్మికుల సాక్ష్యం',
          guidanceCategory: 'కార్మిక & వేతన సహాయ విభాగం',
          simpleExplanation:
            'పనిచేసిన ప్రతి కార్మికుడికి సకాలంలో వేతనం పొందే హక్కు ఉంది. మెసేజ్ ఆధారాలు భద్రపరచి లేబర్ ఆఫీసులో లేదా 15100 ఉచిత న్యాయ సహాయ కేంద్రంలో చూపించడం సరైన మొదటి అడుగు.',
          nextSteps: [
            'వాట్సాప్ మెసేజ్‌ల స్క్రీన్‌షాట్‌లు మరియు తోటి కార్మికుల పేర్లు భద్రపరచండి.',
            'అర్హత కలిగిన న్యాయవాది లేదా DLSA లీగల్ ఎయిడ్ క్లినిక్ (15100) ద్వారా ఈ డ్రాఫ్ట్‌ను సరిచూడండి.',
            'సరిచూసిన తర్వాత స్థానిక లేబర్ కమిషనర్ కార్యాలయంలో లేదా సమాధాన్ పోర్టల్‌లో సమర్పించండి.',
          ],
        },
        draft: {
          recipientTitle: 'గౌరవనీయ అసిస్టెంట్ లేబర్ కమిషనర్ / కార్మిక అధికారి గారికి, [జిల్లా / నగరం పేరు]',
          subject: 'విషయం: చెల్లించని వేతన బకాయి ఇప్పించగలరని వినతి',
          body: `తేదీ: [నేటి తేదీ]

గౌరవనీయ కార్మిక అధికారి / లేబర్ కమిషనర్ గారికి,
[కార్యాలయ చిరునామా, జిల్లా]

విషయం: పనిచేసిన కూలీ / వేతన బకాయి చెల్లింపు కోసం ఫిర్యాదు.

అయ్యా / అమ్మా,

నేను [మీ పూర్తి పేరు], నివాసం [మీ చిరునామా], ఫోన్ నంబర్ [మీ ఫోన్ నంబర్], [కాంట్రాక్టర్ / యజమాని పేరు మరియు చిరునామా] వద్ద [ప్రారంభ తేదీ] నుండి [చివరి తేదీ] వరకు పని చేశాను.

పని పూర్తి చేసినప్పటికీ నాకు రావాల్సిన సుమారు [బకాయి మొత్తం రూపాయలలో] రూపాయలు ఇంకా చెల్లించలేదు. వివరాలు:
${userText || 'గత రెండు నెలలుగా వేతనం చెల్లించకుండా ఆలస్యం చేస్తున్నారు.'}

నా దగ్గర [వాట్సాప్ మెసేజ్‌లు / హాజరు వివరాలు / తోటి కార్మికుల సాక్ష్యం] ఆధారాలుగా ఉన్నాయి. పలుమార్లు అడిగినా డబ్బులు ఇవ్వలేదు.

కావున దయచేసి ఈ విషయాన్ని పరిశీలించి నాకు రావాల్సిన వేతన బకాయి ఇప్పించగలరని కోరుతున్నాను.

ఇట్లు,

[మీ సంతకం / వేలిముద్ర]
పేరు: [మీ పూర్తి పేరు]
ఫోన్: [మీ ఫోన్ నంబర్]`,
          placeholdersNote: 'బ్రాకెట్లలో [ ] ఉన్న వివరాలను మీ సమాచారంతో మార్చి, సమర్పించే ముందు న్యాయవాదితో తనిఖీ చేయించండి.',
        },
        recommendedHelplines: getDemoHelplines('te'),
        isDemo: true,
      },
      mr: {
        summary: {
          issueTitle: 'केलेल्या कामाचा थकलेला पगार न मिळणे',
          whoIsInvolved: 'कामगार (अर्जदार) आणि कंत्राटदार / मालक',
          whatHappened: `काम पूर्ण करूनही थकलेला पगार दिला गेलेला नाही. सांगितलेला तपशील: "${snippet}"`,
          timelineAndAmount: 'संभाषणात सांगितलेला कालावधी व रक्कम (अर्ज देण्यापूर्वी अचूक तारखा तपासा)',
          evidenceMentioned: 'पैसे देण्याचे आश्वासन असलेले व्हॉट्सअ‍ॅप मेसेज आणि सहकारी साक्षीदार',
          guidanceCategory: 'कामगार व पगार हक्क सहाय्य',
          simpleExplanation:
            'प्रत्येक कामगाराला केलेल्या कामाचा पगार वेळेवर मिळण्याचा हक्क आहे. मेसेजचे पुरावे जतन करून कामगार आयुक्तांकडे किंवा 15100 मोफत कायदेशीर मदत केंद्राकडे जाणे हे योग्य पहिले पाऊल आहे.',
          nextSteps: [
            'व्हॉट्सअ‍ॅप मेसेजचे स्क्रीनशॉट आणि सहकाऱ्यांची नावे सुरक्षित ठेवा.',
            'हा मसुदा पात्र वकील किंवा DLSA लीगल एड क्लिनिककडून (हेल्पलाइन 15100) तपासून घ्या.',
            'तपासणीनंतर स्थानिक कामगार आयुक्त कार्यालय किंवा समाधान पोर्टलवर अर्ज सादर करा.',
          ],
        },
        draft: {
          recipientTitle: 'प्रति, सहाय्यक कामगार आयुक्त / कामगार अधिकारी, [जिल्हा / शहराचे नाव]',
          subject: 'विषय: थकलेला पगार / मजुरी मिळण्याबाबत विनंती अर्ज',
          body: `दिनांक: [आजची तारीख]

प्रति,
माननीय कामगार आयुक्त / कामगार अधिकारी,
[कार्यालयाचा पत्ता व जिल्हा]

विषय: थकलेले वेतन मिळवून देण्याबाबत तक्रार अर्ज.

महोदय / महोदया,

मी [तुमचे पूर्ण नाव], राहणार [तुमचा पत्ता], मोबाईल क्रमांक [तुमचा नंबर], यांनी [कंत्राटदार / मालकाचे नाव व पत्ता] यांच्याकडे दिनांक [सुरुवातीची तारीख] ते [शेवटची तारीख] या कालावधीत काम केले आहे.

काम पूर्ण करूनही माझा सुमारे [थकलेली रक्कम रुपयांत] रुपये पगार अद्याप मिळालेला नाही. थोडक्यात तपशील:
${userText || 'दोन महिन्यांचा पगार वारंवार मागणी करूनही थकलेला आहे.'}

माझ्याकडे याबाबत [व्हॉट्सअ‍ॅप मेसेज / हजेरी नोंद / सहकाऱ्यांची साक्ष] उपलब्ध आहे. वारंवार विनंती करूनही रक्कम मिळाली नाही.

तरी कृपया या प्रकरणाची दखल घेऊन माझा थकलेला पगार मिळवून देण्यास मदत करावी, ही नम्र विनंती.

आपला विश्वासू,

[तुमची सही / अंगठ्याचा ठसा]
नाव: [तुमचे पूर्ण नाव]
मोबाईल: [तुमचा फोन नंबर]`,
          placeholdersNote: 'कंसातील [ ] माहिती स्वतःच्या तपशिलाने बदला आणि अर्ज देण्यापूर्वी वकिलांकडून तपासून घ्या.',
        },
        recommendedHelplines: getDemoHelplines('mr'),
        isDemo: true,
      },
    };
    return payloads[language];
  }

  // General problem summary & draft fallback for non-wage issues
  const fallbackSummary: Record<LanguageCode, LegalAssistancePayload> = {
    en: {
      summary: {
        issueTitle: 'Citizen Legal Assistance Summary',
        whoIsInvolved: 'Applicant and the concerned party / office mentioned',
        whatHappened: userText || 'Problem shared during voice consultation.',
        timelineAndAmount: 'Verify exact dates, receipts, or amounts from your records',
        evidenceMentioned: 'Messages, receipts, or witness details discussed during the session',
        guidanceCategory: 'General Citizen Legal Guidance',
        simpleExplanation:
          'Organizing dates, facts, and copies of any messages or receipts helps a legal aid lawyer guide you quickly.',
        nextSteps: [
          'Gather copies of any written agreements, receipts, or phone messages.',
          'Call NALSA Free Legal Aid Helpline 15100 or visit your District Legal Services Authority.',
          'Have a qualified lawyer review this draft before submitting it anywhere.',
        ],
      },
      draft: {
        recipientTitle: 'To, The Concerned Authority / Officer, [Office / City Name]',
        subject: 'Subject: Written representation regarding my grievance',
        body: `Date: [Today's Date]

To,
The Concerned Officer / Authority,
[Department / Office Address]

Subject: Request for assistance regarding my grievance

Respected Sir / Madam,

I, [Your Full Name], residing at [Your Address], contact number [Your Phone Number], wish to place the following facts on record:

${userText || '[Describe briefly what happened, dates, and persons involved.]'}

I possess supporting records such as [mention receipts / messages / witnesses if any]. I kindly request you to look into this matter and guide or assist me as per applicable rules.

Yours faithfully,

[Your Signature / Thumb Impression]
Name: [Your Full Name]
Phone: [Your Phone Number]`,
        placeholdersNote: 'Fill in all [bracketed details] and consult a qualified lawyer before formal use.',
      },
      recommendedHelplines: getDemoHelplines('en'),
      isDemo: true,
    },
    hi: {
      summary: {
        issueTitle: 'नागरिक समस्या का सारांश',
        whoIsInvolved: 'आवेदक एवं संबंधित व्यक्ति / कार्यालय',
        whatHappened: userText || 'बातचीत के दौरान बताई गई समस्या।',
        timelineAndAmount: 'अपने रिकॉर्ड से सटीक तारीख और राशि की पुष्टि करें',
        evidenceMentioned: 'बातचीत में बताए गए संदेश, रसीद या गवाह',
        guidanceCategory: 'सामान्य कानूनी सहायता',
        simpleExplanation:
          'तारीख, घटना और सबूतों को क्रम से लिख लेने से किसी भी वकील या लीगल एड केंद्र को आपकी मदद करने में आसानी होती है।',
        nextSteps: [
          'सभी रसीदें, संदेश या दस्तावेज़ों की कॉपी इकट्ठा करें।',
          'NALSA हेल्पलाइन 15100 पर कॉल करें या ज़िला विधिक सेवा प्राधिकरण जाएँ।',
          'औपचारिक रूप से देने से पहले योग्य वकील से यह ड्राफ्ट जाँचवाएँ।',
        ],
      },
      draft: {
        recipientTitle: 'सेवा में, संबंधित अधिकारी, [कार्यालय / शहर का नाम]',
        subject: 'विषय: मेरी समस्या के समाधान हेतु निवेदन पत्र',
        body: `दिनांक: [आज की तारीख]

सेवा में,
संबंधित अधिकारी महोदय,
[विभाग / कार्यालय का पता]

विषय: शिकायत निवारण हेतु निवेदन।

महोदय/महोदया,

मैं [आपका पूरा नाम], निवासी [आपका पता], फोन नंबर [आपका फोन नंबर], विनम्रतापूर्वक निम्नलिखित तथ्य आपके समक्ष रख रहा/रही हूँ:

${userText || '[यहाँ घटना, तारीख और संबंधित व्यक्ति का संक्षिप्त विवरण लिखें।]'}

मेरे पास इस विषय से जुड़े [रसीद / संदेश / गवाह आदि] उपलब्ध हैं। कृपया नियमों के अनुसार इस मामले में आवश्यक सहायता प्रदान करें।

भवदीय,

[आपके हस्ताक्षर / अंगूठे का निशान]
नाम: [आपका पूरा नाम]
फोन: [आपका फोन नंबर]`,
        placeholdersNote: 'कोष्ठक [ ] वाले स्थान भरें और उपयोग से पहले किसी वकील से जाँच अवश्य करवाएँ।',
      },
      recommendedHelplines: getDemoHelplines('hi'),
      isDemo: true,
    },
    te: {
      summary: {
        issueTitle: 'పౌర సమస్య సారాంశం',
        whoIsInvolved: 'దరఖాస్తుదారు మరియు సంబంధిత వ్యక్తి / కార్యాలయం',
        whatHappened: userText || 'సంప్రదింపులో చెప్పిన సమస్య.',
        timelineAndAmount: 'మీ రికార్డుల నుండి ఖచ్చితమైన తేదీలు మరియు వివరాలు సరిచూడండి',
        evidenceMentioned: 'సంప్రదింపులో పేర్కొన్న మెసేజ్‌లు, రసీదులు లేదా సాక్ష్యాలు',
        guidanceCategory: 'సాధారణ న్యాయ సహాయం',
        simpleExplanation:
          'తేదీలు, వివరాలు మరియు ఆధారాలను క్రమంగా రాసి ఉంచడం వల్ల న్యాయవాది మీకు త్వరగా సహాయం చేయగలరు.',
        nextSteps: [
          'రసీదులు, మెసేజ్‌లు లేదా ఒప్పంద పత్రాల కాపీలు సిద్ధంగా ఉంచండి.',
          'NALSA ఉచిత హెల్ప్‌లైన్ 15100 కు కాల్ చేయండి లేదా జిల్లా న్యాయ సేవా సంస్థను సంప్రదించండి.',
          'సమర్పించే ముందు అర్హత కలిగిన న్యాయవాదితో ఈ డ్రాఫ్ట్‌ను తనిఖీ చేయించండి.',
        ],
      },
      draft: {
        recipientTitle: 'గౌరవనీయ సంబంధిత అధికారి గారికి, [కార్యాలయం / నగరం పేరు]',
        subject: 'విషయం: నా సమస్య పరిష్కారం కోసం వినతి పత్రం',
        body: `తేదీ: [నేటి తేదీ]

గౌరవనీయ సంబంధిత అధికారి గారికి,
[కార్యాలయ చిరునామా]

విషయం: నా సమస్యపై సహాయం కోరుతూ వినతి.

అయ్యా / అమ్మా,

నేను [మీ పూర్తి పేరు], నివాసం [మీ చిరునామా], ఫోన్ [మీ ఫోన్ నంబర్], ఈ క్రింది విషయాలను మీ దృష్టికి తీసుకువస్తున్నాను:

${userText || '[జరిగిన విషయం, తేదీలు మరియు సంబంధిత వ్యక్తుల వివరాలు రాయండి.]'}

నా దగ్గర [రసీదులు / మెసేజ్‌లు / సాక్ష్యాలు] ఉన్నాయి. దయచేసి నిబంధనల ప్రకారం తగిన సహాయం చేయగలరని కోరుతున్నాను.

ఇట్లు,

[మీ సంతకం / వేలిముద్ర]
పేరు: [మీ పూర్తి పేరు]
ఫోన్: [మీ ఫోన్ నంబర్]`,
        placeholdersNote: 'బ్రాకెట్లలో [ ] ఉన్న వివరాలు నింపి, వాడే ముందు న్యాయవాదితో తప్పకుండా పరిశీలించండి.',
      },
      recommendedHelplines: getDemoHelplines('te'),
      isDemo: true,
    },
    mr: {
      summary: {
        issueTitle: 'नागरिक समस्येचा सारांश',
        whoIsInvolved: 'अर्जदार आणि संबंधित व्यक्ती / कार्यालय',
        whatHappened: userText || 'संभाषणात सांगितलेली समस्या.',
        timelineAndAmount: 'तुमच्या नोंदीवरून अचूक तारखा व रक्कम तपासा',
        evidenceMentioned: 'संभाषणात सांगितलेले मेसेज, पावत्या किंवा साक्षीदार',
        guidanceCategory: 'सामान्य कायदेशीर मदत',
        simpleExplanation:
          'तारखा, घटना आणि पुरावे क्रमाने लिहून ठेवल्यास वकिलांना तुम्हाला मदत करणे सोपे जाते.',
        nextSteps: [
          'पावत्या, करार किंवा मेसेजच्या प्रती एकत्र ठेवा.',
          'NALSA मोफत हेल्पलाइन 15100 वर फोन करा किंवा जिल्हा विधी सेवा प्राधिकरणात जा.',
          'अर्ज सादर करण्यापूर्वी पात्र वकिलाकडून मसुदा तपासून घ्या.',
        ],
      },
      draft: {
        recipientTitle: 'प्रति, संबंधित अधिकारी, [कार्यालय / शहराचे नाव]',
        subject: 'विषय: माझ्या तक्रारीबाबत विनंती अर्ज',
        body: `दिनांक: [आजची तारीख]

प्रति,
माननीय संबंधित अधिकारी,
[विभाग / कार्यालयाचा पत्ता]

विषय: समस्येच्या निवारणाबाबत विनंती अर्ज.

महोदय / महोदया,

मी [तुमचे पूर्ण नाव], राहणार [तुमचा पत्ता], मोबाईल क्रमांक [तुमचा फोन नंबर], आपल्यासमोर खालील वस्तुस्थिती मांडत आहे:

${userText || '[घडलेली घटना, तारखा आणि संबंधित व्यक्तींची माहिती येथे लिहा.]'}

माझ्याकडे यासंदर्भात [पावत्या / मेसेज / साक्षीदार] उपलब्ध आहेत. कृपया नियमांनुसार आवश्यक ती मदत करावी ही विनंती.

आपला विश्वासू,

[तुमची सही / अंगठ्याचा ठसा]
नाव: [तुमचे पूर्ण नाव]
मोबाईल: [तुमचा फोन नंबर]`,
        placeholdersNote: 'कंसातील [ ] तपशील भरून अर्ज वापरण्यापूर्वी वकिलांकडून तपासून घ्या.',
      },
      recommendedHelplines: getDemoHelplines('mr'),
      isDemo: true,
    },
  };

  return fallbackSummary[language];
}
