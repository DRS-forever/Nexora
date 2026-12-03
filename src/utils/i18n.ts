export type NexoraLanguageId =
  | 'en'
  | 'hi'
  | 'or'
  | 'bn'
  | 'ta'
  | 'te'
  | 'mr'
  | 'gu'
  | 'kn'
  | 'ml'
  | 'es'
  | 'fr'
  | 'de'
  | 'ar'
  | 'ja';

export interface NexoraLanguageDefinition {
  id: NexoraLanguageId;
  englishName: string;
  nativeName: string;
  shortCode: string;
  dir: 'ltr' | 'rtl';
}

export interface NexoraTranslations {
  navDomains: string;
  navDailyHabits: string;
  navFalseTaboo: string;
  navComeback: string;
  navKnowledge: string;
  navDetector: string;
  navExploreCta: string;
  heroEyebrow: string;
  heroTitleLead: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  heroDescription: string;
  heroExploreBtn: string;
  heroQuizBtn: string;
  themeLabel: string;
  languageLabel: string;
  domainsEyebrow: string;
  domainsTitle: string;
  domainsSubtitle: string;
  detectorEyebrow: string;
  detectorTitle: string;
  detectorSubtitle: string;
  falseTabooEyebrow: string;
  falseTabooTitle: string;
  falseTabooSubtitle: string;
  comebackEyebrow: string;
  comebackTitle: string;
  comebackSubtitle: string;
  habitsEyebrow: string;
  habitsTitle: string;
  habitsSubtitle: string;
  habitHydration: string;
  habitDaylight: string;
  habitDigitalSunset: string;
  habitBreathing: string;
  streakLabel: string;
  completedTodayLabel: string;
  footerTagline: string;
}

export const DEFAULT_LANGUAGE_ID: NexoraLanguageId = 'en';
export const LANGUAGE_STORAGE_KEY = 'nexora-language';

export const NEXORA_LANGUAGES: NexoraLanguageDefinition[] = [
  { id: 'en', englishName: 'English', nativeName: 'English', shortCode: 'EN', dir: 'ltr' },
  { id: 'hi', englishName: 'Hindi', nativeName: 'हिन्दी', shortCode: 'HI', dir: 'ltr' },
  { id: 'or', englishName: 'Odia', nativeName: 'ଓଡ଼ିଆ', shortCode: 'OR', dir: 'ltr' },
  { id: 'bn', englishName: 'Bengali', nativeName: 'বাংলা', shortCode: 'BN', dir: 'ltr' },
  { id: 'ta', englishName: 'Tamil', nativeName: 'தமிழ்', shortCode: 'TA', dir: 'ltr' },
  { id: 'te', englishName: 'Telugu', nativeName: 'తెలుగు', shortCode: 'TE', dir: 'ltr' },
  { id: 'mr', englishName: 'Marathi', nativeName: 'मराठी', shortCode: 'MR', dir: 'ltr' },
  { id: 'gu', englishName: 'Gujarati', nativeName: 'ગુજરાતી', shortCode: 'GU', dir: 'ltr' },
  { id: 'kn', englishName: 'Kannada', nativeName: 'ಕನ್ನಡ', shortCode: 'KN', dir: 'ltr' },
  { id: 'ml', englishName: 'Malayalam', nativeName: 'മലയാളം', shortCode: 'ML', dir: 'ltr' },
  { id: 'es', englishName: 'Spanish', nativeName: 'Español', shortCode: 'ES', dir: 'ltr' },
  { id: 'fr', englishName: 'French', nativeName: 'Français', shortCode: 'FR', dir: 'ltr' },
  { id: 'de', englishName: 'German', nativeName: 'Deutsch', shortCode: 'DE', dir: 'ltr' },
  { id: 'ar', englishName: 'Arabic', nativeName: 'العربية', shortCode: 'AR', dir: 'rtl' },
  { id: 'ja', englishName: 'Japanese', nativeName: '日本語', shortCode: 'JA', dir: 'ltr' },
];

export const TRANSLATIONS: Record<NexoraLanguageId, NexoraTranslations> = {
  en: {
    navDomains: 'Domains',
    navDailyHabits: 'Daily Habits',
    navFalseTaboo: 'False Taboo',
    navComeback: 'Comeback',
    navKnowledge: 'Knowledge',
    navDetector: 'VeriLens',
    navExploreCta: 'Explore Future',
    heroEyebrow: 'NEXORA · The Next Era of Better Living · AI for a Better Life',
    heroTitleLead: 'THE FUTURE IS',
    heroTitleHighlight: 'INTELLIGENT',
    heroSubtitle: 'Discover how AI can make life smarter, easier, safer and better.',
    heroDescription:
      'NEXORA translates artificial intelligence into clear, human-centered knowledge—exploring real-world impact across education, healthcare, daily habits, cybersecurity, accessibility, and resilient creative work.',
    heroExploreBtn: 'Explore the Future',
    heroQuizBtn: 'Take NEXORA AI Quiz',
    themeLabel: 'Theme:',
    languageLabel: 'Language:',
    domainsEyebrow: 'Nine Pillars of Human Progress',
    domainsTitle: 'How Artificial Intelligence Supports Everyday Life',
    domainsSubtitle:
      'Explore interactive knowledge cards across 9 essential domains—including Cyber Security, Digital Safety, and Accessibility & Inclusion.',
    detectorEyebrow: 'NEXORA VeriLens · Visual Forensics Engine',
    detectorTitle: 'VeriLens — AI & Deepfake Image Detector',
    detectorSubtitle:
      'Upload an image or test a sample to inspect anatomical, lighting, texture, and typography clues for synthetic generation or digital manipulation.',
    falseTabooEyebrow: 'Questions · Social Stigma · Assumptions',
    falseTabooTitle: 'False Taboo Zone',
    falseTabooSubtitle:
      'Examine sensitive questions, social stigma, and everyday assumptions thoughtfully with practical evidence.',
    comebackEyebrow: 'Resilience & Project Momentum',
    comebackTitle: 'The Comeback Room',
    comebackSubtitle:
      'Stuck on a major project? Reset your perspective, pick the smallest real next step, and protect your momentum without burning out.',
    habitsEyebrow: 'Consistent Everyday Wellbeing',
    habitsTitle: 'Daily Habit Snapshot',
    habitsSubtitle:
      'Build a grounded daily streak across hydration, natural daylight, digital boundaries, and mindful breathing.',
    habitHydration: 'Morning Hydration (500ml water right after waking up)',
    habitDaylight: '15 Minutes of Mid-Day Break (Outdoor Daylight)',
    habitDigitalSunset: 'Digital Sunset (30 mins before sleep)',
    habitBreathing: 'Two-Minute Mindful Breathing Reset',
    streakLabel: 'Active Day Streak',
    completedTodayLabel: 'Completed Today',
    footerTagline: 'NEXORA — The Next Era of Better Living. AI for a Better Life.',
  },
  hi: {
    navDomains: 'डोमेन',
    navDailyHabits: 'दैनिक आदतें',
    navFalseTaboo: 'मिथक व सच',
    navComeback: 'कमबैक रूम',
    navKnowledge: 'ज्ञान केंद्र',
    navDetector: 'AI डिटेक्टर',
    navExploreCta: 'भविष्य देखें',
    heroEyebrow: 'NEXORA · बेहतर जीवन का नया युग · बेहतर जीवन के लिए AI',
    heroTitleLead: 'भविष्य',
    heroTitleHighlight: 'बुद्धिमान है',
    heroSubtitle: 'जानें कि AI जीवन को अधिक स्मार्ट, सरल, सुरक्षित और बेहतर कैसे बना सकता है।',
    heroDescription:
      'NEXORA कृत्रिम बुद्धिमत्ता को सरल, मानव-केंद्रित ज्ञान में बदलता है—शिक्षा, स्वास्थ्य, साइबर सुरक्षा, डिजिटल सुरक्षा, सुगम्यता और दैनिक आदतों पर वास्तविक प्रभाव दिखाता है।',
    heroExploreBtn: 'भविष्य की खोज करें',
    heroQuizBtn: 'NEXORA AI क्विज़ लें',
    themeLabel: 'थीम:',
    languageLabel: 'भाषा:',
    domainsEyebrow: 'मानव प्रगति के नौ स्तंभ',
    domainsTitle: 'AI रोज़मर्रा के जीवन में कैसे मदद करता है',
    domainsSubtitle:
      'साइबर सुरक्षा, डिजिटल सुरक्षा और सुगम्यता सहित 9 प्रमुख क्षेत्रों के इंटरैक्टिव कार्ड देखें।',
    detectorEyebrow: 'NEXORA VeriLens · विज़ुअल फ़ोरेंसिक्स',
    detectorTitle: 'VeriLens — AI और डीपफेक इमेज डिटेक्टर',
    detectorSubtitle:
      'कोई फ़ोटो अपलोड करें या सैंपल आज़माएँ और कृत्रिम निर्माण या डिजिटल छेड़छाड़ के दृश्य संकेतों की जाँच करें।',
    falseTabooEyebrow: 'सवाल · सामाजिक भ्रम · मान्यताएँ',
    falseTabooTitle: 'फॉल्स टैबू ज़ोन',
    falseTabooSubtitle:
      'सामाजिक झिझक, सवालों और आम धारणाओं को व्यावहारिक प्रमाणों के साथ समझदारी से परखें।',
    comebackEyebrow: 'निरंतरता और प्रेरणा',
    comebackTitle: 'द कमबैक रूम',
    comebackSubtitle:
      'किसी बड़े प्रोजेक्ट में अटक गए हैं? हार मानने से पहले अगला सबसे छोटा ठोस कदम चुनें और नई ऊर्जा से आगे बढ़ें।',
    habitsEyebrow: 'दैनिक स्वास्थ्य स्नैपशॉट',
    habitsTitle: 'दैनिक आदत स्नैपशॉट',
    habitsSubtitle:
      'सुबह पानी, दोपहर की धूप, डिजिटल सनसेट और सचेत श्वास की अच्छी आदतों की स्ट्रीक बनाएँ।',
    habitHydration: 'सुबह हाइड्रेशन (जागने के तुरंत बाद 500ml पानी)',
    habitDaylight: 'दोपहर का 15 मिनट ब्रेक (बाहरी दिन की रोशनी)',
    habitDigitalSunset: 'डिजिटल सनसेट (सोने से 30 मिनट पहले स्क्रीन बंद)',
    habitBreathing: 'दो मिनट का माइंडफुल ब्रीदिंग रीसेट',
    streakLabel: 'सक्रिय दिन स्ट्रीक',
    completedTodayLabel: 'आज पूर्ण',
    footerTagline: 'NEXORA — बेहतर जीवन का नया युग। बेहतर जीवन के लिए AI।',
  },
  or: {
    navDomains: 'କ୍ଷେତ୍ର',
    navDailyHabits: 'ଦୈନିକ ଅଭ୍ୟାସ',
    navFalseTaboo: 'ଭ୍ରାନ୍ତି ଓ ପ୍ରମାଣ',
    navComeback: 'କମବ୍ୟାକ୍ ରୁମ୍',
    navKnowledge: 'ଜ୍ଞାନ କେନ୍ଦ୍ର',
    navDetector: 'AI ଡିଟେକ୍ଟର୍',
    navExploreCta: 'ଭବିଷ୍ୟତ ଦେଖନ୍ତୁ',
    heroEyebrow: 'NEXORA · ଉନ୍ନତ ଜୀବନର ନୂଆ ଯୁଗ · ଉନ୍ନତ ଜୀବନ ପାଇଁ AI',
    heroTitleLead: 'ଭବିଷ୍ୟତ ହେଉଛି',
    heroTitleHighlight: 'ବୁଦ୍ଧିମାନ',
    heroSubtitle: 'AI କିପରି ଜୀବନକୁ ଅଧିକ ସ୍ମାର୍ଟ, ସହଜ, ସୁରକ୍ଷିତ ଏବଂ ଉନ୍ନତ କରିପାରେ ଜାଣନ୍ତୁ।',
    heroDescription:
      'NEXORA କୃତ୍ରିମ ବୁଦ୍ଧିମତ୍ତାକୁ ସରଳ, ମାନବ-କୈନ୍ଦ୍ରିକ ଜ୍ଞାନରେ ପରିଣତ କରେ—ଶିକ୍ଷା, ସ୍ୱାସ୍ଥ୍ୟ, ସାଇବର ସୁରକ୍ଷା, ଡିଜିଟାଲ୍ ନିରାପତ୍ତା ଏବଂ ସୁଗମତା ଉପରେ ପ୍ରଭାବ ଦେଖାଏ।',
    heroExploreBtn: 'ଭବିଷ୍ୟତ ଅନ୍ୱେଷଣ କରନ୍ତୁ',
    heroQuizBtn: 'NEXORA AI କ୍ୱିଜ୍ ଖେଳନ୍ତୁ',
    themeLabel: 'ଥିମ୍:',
    languageLabel: 'ଭାଷା:',
    domainsEyebrow: 'ମାନବ ପ୍ରଗତିର ନଅଟି ସ୍ତମ୍ଭ',
    domainsTitle: 'ଦୈନନ୍ଦିନ ଜୀବନରେ କୃତ୍ରିମ ବୁଦ୍ଧିମତ୍ତାର ସହାୟତା',
    domainsSubtitle:
      'ସାଇବର ସୁରକ୍ଷା, ଡିଜିଟାଲ୍ ସୁରକ୍ଷା ଏବଂ ସୁଗମତା ସମେତ 9ଟି କ୍ଷେତ୍ରର କାର୍ଡ ଅନ୍ୱେଷଣ କରନ୍ତୁ।',
    detectorEyebrow: 'NEXORA VeriLens · ଭିଜୁଆଲ୍ ଫରେନସିକ୍ସ',
    detectorTitle: 'VeriLens — AI ଏବଂ ଡିପ୍‌ଫେକ୍ ଇମେଜ୍ ଡିଟେକ୍ଟର୍',
    detectorSubtitle:
      'କୃତ୍ରିମ ନିର୍ମାଣ କିମ୍ବା ଡିଜିଟାଲ୍ ପରିବର୍ତ୍ତନର ସଂକେତ ଯାଞ୍ଚ କରିବାକୁ ଗୋଟିଏ ଛବି ଅପଲୋଡ୍ କରନ୍ତୁ କିମ୍ବା ସାମ୍ପଲ୍ ପରୀକ୍ଷା କରନ୍ତୁ।',
    falseTabooEyebrow: 'ପ୍ରଶ୍ନ · ସାମାଜିକ ସଂକୋଚ · ଧାରଣା',
    falseTabooTitle: 'ଫଲ୍ସ ଟାବୁ ଜୋନ୍',
    falseTabooSubtitle:
      'ପ୍ରଶ୍ନ, ସାମାଜିକ କୁସଂସ୍କାର ଏବଂ ଧାରଣାକୁ ବ୍ୟବହାରିକ ପ୍ରମାଣ ସହ ବିଚାର କରନ୍ତୁ।',
    comebackEyebrow: 'ଧୈର୍ଯ୍ୟ ଓ ପ୍ରେରଣା',
    comebackTitle: 'ଦ କମବ୍ୟାକ୍ ରୁମ୍',
    comebackSubtitle:
      'ବଡ଼ ପ୍ରୋଜେକ୍ଟରେ ଅଟକି ଯାଇଛନ୍ତି କି? ଛାଡ଼ିବା ପୂର୍ବରୁ ପରବର୍ତ୍ତୀ ଛୋଟ ପଦକ୍ଷେପ ବାଛନ୍ତୁ।',
    habitsEyebrow: 'ସୁସ୍ଥ ଦୈନନ୍ଦିନ ଧାରା',
    habitsTitle: 'ଦୈନିକ ଅଭ୍ୟାସ ସ୍ନାପସଟ୍',
    habitsSubtitle:
      'ଜଳପାନ, ଦିନର ଆଲୋକ, ଡିଜିଟାଲ୍ ସନସେଟ୍ ଏବଂ ଶ୍ୱାସକ୍ରିୟା ଅଭ୍ୟାସର ନିରନ୍ତର ଷ୍ଟ୍ରିକ୍ ଗଢ଼ନ୍ତୁ।',
    habitHydration: 'ସକାଳ ଜଳପାନ (ଉଠିବା ମାତ୍ରେ 500ml ପାଣି)',
    habitDaylight: 'ମଧ୍ୟାହ୍ନ 15 ମିନିଟ୍ ବିରତି (ବାହାର ସୂର୍ଯ୍ୟାଲୋକ)',
    habitDigitalSunset: 'ଡିଜିଟାଲ୍ ସନସେଟ୍ (ଶୋଇବା ପୂର୍ବରୁ 30 ମିନିଟ୍)',
    habitBreathing: 'ଦୁଇ ମିନିଟ୍ ସଚେତନ ଶ୍ୱାସକ୍ରିୟା ବିରତି',
    streakLabel: 'ସକ୍ରିୟ ଦିନ ଷ୍ଟ୍ରିକ୍',
    completedTodayLabel: 'ଆଜି ସମ୍ପୂର୍ଣ୍ଣ',
    footerTagline: 'NEXORA — ଉନ୍ନତ ଜୀବନର ନୂଆ ଯୁଗ। ଉନ୍ନତ ଜୀବନ ପାଇଁ AI।',
  },
  bn: {
    navDomains: 'ক্ষেত্রসমূহ',
    navDailyHabits: 'দৈনিক অভ্যাস',
    navFalseTaboo: 'ভ্রান্ত ধারণা',
    navComeback: 'কামব্যাক রুম',
    navKnowledge: 'জ্ঞান কেন্দ্র',
    navDetector: 'AI ডিটেক্টর',
    navExploreCta: 'ভবিষ্যৎ দেখুন',
    heroEyebrow: 'NEXORA · উন্নত জীবনের নতুন যুগ · সুন্দর জীবনের জন্য AI',
    heroTitleLead: 'ভবিষ্যৎ হলো',
    heroTitleHighlight: 'বুদ্ধিমান',
    heroSubtitle: 'জানুন কীভাবে AI জীবনকে আরও স্মার্ট, সহজ, নিরাপদ এবং সুন্দর করে তুলতে পারে।',
    heroDescription:
      'NEXORA কৃত্রিম বুদ্ধিমত্তাকে সহজ মানব-কেন্দ্রিক জ্ঞানে রূপান্তরিত করে—শিক্ষা, স্বাস্থ্যসেবা, সাইবার নিরাপত্তা, ডিজিটাল সুরক্ষা এবং অন্তর্ভুক্তিমূলক প্রবেশাধিকার তুলে ধরে।',
    heroExploreBtn: 'ভবিষ্যৎ অন্বেষণ করুন',
    heroQuizBtn: 'NEXORA AI কুইজ দিন',
    themeLabel: 'থিম:',
    languageLabel: 'ভাষা:',
    domainsEyebrow: 'মানব অগ্রগতির নয়টি স্তম্ভ',
    domainsTitle: 'দৈনন্দিন জীবনে AI কীভাবে সহায়তা করে',
    domainsSubtitle:
      'সাইবার নিরাপত্তা, ডিজিটাল সুরক্ষা এবং অ্যাক্সেসিবিলিটি সহ ৯টি গুরুত্বপূর্ণ ক্ষেত্র দেখুন।',
    detectorEyebrow: 'NEXORA VeriLens · ভিজ্যুয়াল ফরেনসিক্স',
    detectorTitle: 'VeriLens — AI ও ডিপফেক ইমেজ ডিটেক্টর',
    detectorSubtitle:
      'কোনো ছবি আপলোড করুন বা নমুনা যাচাই করে কৃত্রিম তৈরি বা ডিজিটাল পরিবর্তনের দৃশ্যমান সংকেত পরীক্ষা করুন।',
    falseTabooEyebrow: 'প্রশ্ন · সামাজিক জড়তা · পূর্বধারণা',
    falseTabooTitle: 'ফলস ট্যাবু জোন',
    falseTabooSubtitle:
      'প্রশ্ন, সামাজিক সংস্কার এবং প্রচলিত ধারণাকে বাস্তব প্রমাণের আলোকে যাচাই করুন।',
    comebackEyebrow: 'প্রকল্পের গতি ও অনুপ্রেরণা',
    comebackTitle: 'দ্য কামব্যাক রুম',
    comebackSubtitle:
      'বড় কোনো প্রজেক্টে আটকে গেছেন? হাল ছেড়ে দেওয়ার আগে পরবর্তী ছোট কার্যকর পদক্ষেপটি বেছে নিন।',
    habitsEyebrow: 'প্রতিদিনের সুস্থতার ধারা',
    habitsTitle: 'দৈনিক অভ্যাস স্ন্যাপশট',
    habitsSubtitle:
      'সকালের পানি পান, দুপুরের রোদ, ডিজিটাল সানসেট এবং শ্বাস-প্রশ্বাসের অনুশীলনে ধারাবাহিক স্ট্রিক তৈরি করুন।',
    habitHydration: 'সকালের হাইড্রেশন (ঘুম থেকে উঠেই ৫০০ মিলি পানি)',
    habitDaylight: 'দুপুরের ১৫ মিনিট বিরতি (বাইরের প্রাকৃতিক আলো)',
    habitDigitalSunset: 'ডিজিটাল সানসেট (ঘুমানোর ৩০ মিনিট আগে স্ক্রিন বন্ধ)',
    habitBreathing: 'দুই মিনিটের সচেতন শ্বাস-প্রশ্বাস রিসেট',
    streakLabel: 'সক্রিয় দিনের স্ট্রিক',
    completedTodayLabel: 'আজ সম্পন্ন',
    footerTagline: 'NEXORA — উন্নত জীবনের নতুন যুগ। সুন্দর জীবনের জন্য AI।',
  },
  ta: {
    navDomains: 'துறைகள்',
    navDailyHabits: 'தினசரி பழக்கம்',
    navFalseTaboo: 'தவறான தயக்கம்',
    navComeback: 'மீண்டு வாருங்கள்',
    navKnowledge: 'அறிவு மையம்',
    navDetector: 'AI கண்டறிதல்',
    navExploreCta: 'எதிர்காலத்தை காண்க',
    heroEyebrow: 'NEXORA · மேம்பட்ட வாழ்வின் புதிய சகாப்தம் · நல்வாழ்விற்கான AI',
    heroTitleLead: 'எதிர்காலம்',
    heroTitleHighlight: 'அறிவார்ந்தது',
    heroSubtitle: 'AI எப்படி வாழ்க்கையை எளிதாகவும் பாதுகாப்பாகவும் சிறப்பாகவும் மாற்றும் என்பதை அறியுங்கள்.',
    heroDescription:
      'கல்வி, மருத்துவம், சைபர் பாதுகாப்பு, டிஜிட்டல் பாதுகாப்பு மற்றும் அனைவருக்கும் அணுகக்கூடிய தொழில்நுட்பத்தை NEXORA எளிமையாக விளக்குகிறது.',
    heroExploreBtn: 'எதிர்காலத்தை ஆராய்க',
    heroQuizBtn: 'NEXORA AI வினாடி வினா',
    themeLabel: 'தீம்:',
    languageLabel: 'மொழி:',
    domainsEyebrow: 'மனித முன்னேற்றத்தின் ஒன்பது தூண்கள்',
    domainsTitle: 'அன்றாட வாழ்வில் செயற்கை நுண்ணறிவின் பங்கு',
    domainsSubtitle:
      'சைபர் பாதுகாப்பு, டிஜிட்டல் பாதுகாப்பு மற்றும் அணுகல்தன்மை உட்பட 9 துறைகளை ஆராயுங்கள்.',
    detectorEyebrow: 'NEXORA VeriLens · காட்சி தடயவியல்',
    detectorTitle: 'VeriLens — AI & டீப்ஃபேக் பட கண்டறிப்பான்',
    detectorSubtitle:
      'ஒரு படத்தை பதிவேற்றி அல்லது மாதிரியைத் தேர்ந்தெடுத்து செயற்கை உருவாக்கம் அல்லது திருத்தத்தின் அறிகுறிகளைச் சரிபார்க்கவும்.',
    falseTabooEyebrow: 'கேள்விகள் · சமூக தயக்கம் · அனுமானங்கள்',
    falseTabooTitle: 'ஃபால்ஸ் டேபூ மண்டலம்',
    falseTabooSubtitle:
      'சமூகத் தயக்கங்களையும் தவறான அனுமானங்களையும் நடைமுறை ஆதாரங்களுடன் சிந்தித்துப் பாருங்கள்.',
    comebackEyebrow: 'விடாமுயற்சி மற்றும் உத்வேகம்',
    comebackTitle: 'தி கம்பேக் ரூம்',
    comebackSubtitle:
      'பெரிய திட்டத்தில் சோர்வடைந்துவிட்டீர்களா? கைவிடுவதற்கு முன் அடுத்த சிறிய அடியை எடுத்து வையுங்கள்.',
    habitsEyebrow: 'சீரான அன்றாட நலன்',
    habitsTitle: 'தினசரி பழக்க ஸ்னாப்ஷாட்',
    habitsSubtitle:
      'காலை நீர் அருந்துதல், மதிய சூரிய ஒளி, டிஜிட்டல் சன்செட் மற்றும் மூச்சுப் பயிற்சி தொடர்ச்சியை உருவாக்குங்கள்.',
    habitHydration: 'காலை நீரேற்றம் (எழுந்தவுடன் 500 மிலி தண்ணீர்)',
    habitDaylight: 'மதிய 15 நிமிட இடைவேளை (வெளிப்புற பகல் வெளிச்சம்)',
    habitDigitalSunset: 'டிஜிட்டல் சன்செட் (தூங்குவதற்கு 30 நிமிடம் முன்)',
    habitBreathing: 'இரண்டு நிமிட கவனமான மூச்சுப் பயிற்சி',
    streakLabel: 'தொடர் நாட்கள்',
    completedTodayLabel: 'இன்று முடிந்தது',
    footerTagline: 'NEXORA — மேம்பட்ட வாழ்வின் புதிய சகாப்தம்.',
  },
  te: {
    navDomains: 'రంగాలు',
    navDailyHabits: 'రోజువారీ అలవాట్లు',
    navFalseTaboo: 'అపోహల జోన్',
    navComeback: 'కమ్‌బ్యాక్ రూమ్',
    navKnowledge: 'జ్ఞాన కేంద్రం',
    navDetector: 'AI డిటెక్టర్',
    navExploreCta: 'భవిష్యత్తు చూడండి',
    heroEyebrow: 'NEXORA · మెరుగైన జీవన నూతన యుగం · మెరుగైన జీవితం కోసం AI',
    heroTitleLead: 'భవిష్యత్తు',
    heroTitleHighlight: 'మేధోమయమైనది',
    heroSubtitle: 'AI జీవితాన్ని మరింత స్మార్ట్‌గా, సులభంగా, సురక్షితంగా ఎలా మారుస్తుందో తెలుసుకోండి.',
    heroDescription:
      'విద్య, ఆరోగ్యం, సైబర్ సెక్యూరిటీ, డిజిటల్ భద్రత మరియు అందరికీ అందుబాటులో ఉండే సాంకేతికతను NEXORA సులభంగా వివరిస్తుంది.',
    heroExploreBtn: 'భవిష్యత్తును అన్వేషించండి',
    heroQuizBtn: 'NEXORA AI క్విజ్',
    themeLabel: 'థీమ్:',
    languageLabel: 'భాష:',
    domainsEyebrow: 'మానవ ప్రగతికి తొమ్మిది స్తంభాలు',
    domainsTitle: 'రోజువారీ జీవితంలో AI ఎలా సహాయపడుతుంది',
    domainsSubtitle:
      'సైబర్ సెక్యూరిటీ, డిజిటల్ భద్రత మరియు ప్రాప్యతతో సహా 9 ముఖ్య రంగాలను అన్వేషించండి.',
    detectorEyebrow: 'NEXORA VeriLens · విజువల్ ఫోరెన్సిక్స్',
    detectorTitle: 'VeriLens — AI & డీప్‌ఫేక్ ఇమేజ్ డిటెక్టర్',
    detectorSubtitle:
      'కృత్రిమ సృష్టి లేదా డిజిటల్ మార్పుల సంకేతాలను తనిఖీ చేయడానికి చిత్రాన్ని అప్‌లోడ్ చేయండి లేదా నమూనాను పరీక్షించండి.',
    falseTabooEyebrow: 'ప్రశ్నలు · సామాజిక సంకోచం · అపోహలు',
    falseTabooTitle: 'ఫాల్స్ ట్యాబూ జోన్',
    falseTabooSubtitle:
      'ప్రశ్నలు, సామాజిక అపోహలు మరియు ఊహలను ఆచరణాత్మక ఆధారాలతో ఆలోచనాత్మకంగా పరిశీలించండి.',
    comebackEyebrow: 'పట్టుదల మరియు ప్రేరణ',
    comebackTitle: 'ది కమ్‌బ్యాక్ రూమ్',
    comebackSubtitle:
      'పెద్ద ప్రాజెక్ట్‌లో ఆగిపోయారా? వదిలివేయడానికి ముందు తదుపరి చిన్న అడుగును ప్రారంభించండి.',
    habitsEyebrow: 'రోజువారీ ఆరోగ్య శ్రేణి',
    habitsTitle: 'డైలీ హ్యాబిట్ స్నాప్‌షాట్',
    habitsSubtitle:
      'ఉదయం నీరు, మధ్యాహ్నం సూర్యరశ్మి, డిజిటల్ సన్‌సెట్ మరియు శ్వాస వ్యాయామాలతో మంచి అలవాట్ల స్ట్రీక్ నిర్మించండి.',
    habitHydration: 'ఉదయం హైడ్రేషన్ (నిద్రలేచిన వెంటనే 500ml నీరు)',
    habitDaylight: 'మధ్యాహ్నం 15 నిమిషాల విరామం (బయట పగటి వెలుతురు)',
    habitDigitalSunset: 'డిజిటల్ సన్‌సెట్ (నిద్రకు 30 నిమిషాల ముందు)',
    habitBreathing: 'రెండు నిమిషాల మైండ్‌ఫుల్ శ్వాస రీసెట్',
    streakLabel: 'యాక్టివ్ డే స్ట్రీక్',
    completedTodayLabel: 'ఈరోజు పూర్తయింది',
    footerTagline: 'NEXORA — మెరుగైన జీవన నూతన యుగం.',
  },
  mr: {
    navDomains: 'क्षेत्रे',
    navDailyHabits: 'दैनिक सवयी',
    navFalseTaboo: 'गैरसमज व सत्य',
    navComeback: 'कमबॅक रूम',
    navKnowledge: 'ज्ञान केंद्र',
    navDetector: 'AI डिटेक्टर',
    navExploreCta: 'भविष्य पहा',
    heroEyebrow: 'NEXORA · उत्तम जीवनाचे नवे युग · उत्तम आयुष्यासाठी AI',
    heroTitleLead: 'भविष्य',
    heroTitleHighlight: 'बुद्धिमान आहे',
    heroSubtitle: 'AI आपले जीवन अधिक स्मार्ट, सोपे, सुरक्षित आणि उत्तम कसे बनवू शकते ते जाणून घ्या.',
    heroDescription:
      'NEXORA कृत्रिम बुद्धिमत्ता सोप्या भाषेत मांडते—शिक्षण, आरोग्य, सायबर सुरक्षा, डिजिटल सुरक्षितता आणि सर्वांसाठी सुलभ तंत्रज्ञानाचा वास्तववादी आढावा.',
    heroExploreBtn: 'भविष्याचा शोध घ्या',
    heroQuizBtn: 'NEXORA AI क्विझ खेळा',
    themeLabel: 'थीम:',
    languageLabel: 'भाषा:',
    domainsEyebrow: 'मानवी प्रगतीचे नऊ स्तंभ',
    domainsTitle: 'दैनंदिन जीवनात कृत्रिम बुद्धिमत्तेची मदत',
    domainsSubtitle:
      'सायबर सुरक्षा, डिजिटल सुरक्षितता आणि सुलभतेसह ९ प्रमुख क्षेत्रांमधील कार्ड्स पहा.',
    detectorEyebrow: 'NEXORA VeriLens · व्हिज्युअल फॉरेन्सिक्स',
    detectorTitle: 'VeriLens — AI आणि डीपफेक इमेज डिटेक्टर',
    detectorSubtitle:
      'कृत्रिम निर्मिती किंवा डिजिटल बदलांचे दृश्य संकेत तपासण्यासाठी एखादी प्रतिमा अपलोड करा किंवा नमुना निवडा.',
    falseTabooEyebrow: 'प्रश्न · सामाजिक संकोच · गृहीतके',
    falseTabooTitle: 'फॉल्स टॅबू झोन',
    falseTabooSubtitle:
      'संवेदनशील प्रश्न, सामाजिक गैरसमज आणि गृहीतके व्यावहारिक पुराव्यांसह तपासून पहा.',
    comebackEyebrow: 'सातत्य आणि प्रेरणा',
    comebackTitle: 'द कमबॅक रूम',
    comebackSubtitle:
      'मोठ्या प्रोजेक्टमध्ये अडकला आहात का? काम सोडण्यापूर्वी पुढचे छोटे पाऊल उचला.',
    habitsEyebrow: 'दैनिक आरोग्य नोंद',
    habitsTitle: 'दैनिक सवय स्नॅपशॉट',
    habitsSubtitle:
      'सकाळचे पाणी, दुपारचा सूर्यप्रकाश, डिजिटल सनसेट आणि श्वसन सरावाची स्ट्रीक तयार करा.',
    habitHydration: 'सकाळचे हायड्रेशन (उठल्यानंतर लगेच 500ml पाणी)',
    habitDaylight: 'दुपारचा 15 मिनिटांचा ब्रेक (बाहेरील नैसर्गिक प्रकाश)',
    habitDigitalSunset: 'डिजिटल सनसेट (झोपण्यापूर्वी 30 मिनिटे आधी स्क्रीन बंद)',
    habitBreathing: 'दोन मिनिटांचा सजग श्वसन सराव',
    streakLabel: 'सलग दिवसांची स्ट्रीक',
    completedTodayLabel: 'आज पूर्ण',
    footerTagline: 'NEXORA — उत्तम जीवनाचे नवे युग.',
  },
  gu: {
    navDomains: 'ક્ષેત્રો',
    navDailyHabits: 'દૈનિક ટેવો',
    navFalseTaboo: 'માન્યતા વિ. તથ્ય',
    navComeback: 'કમબેક રૂમ',
    navKnowledge: 'જ્ઞાન કેન્દ્ર',
    navDetector: 'AI ડિટેક્ટર',
    navExploreCta: 'ભવિષ્ય જુઓ',
    heroEyebrow: 'NEXORA · ઉત્તમ જીવનનો નવો યુગ · શ્રેષ્ઠ જીવન માટે AI',
    heroTitleLead: 'ભવિષ્ય',
    heroTitleHighlight: 'બુદ્ધિશાળી છે',
    heroSubtitle: 'AI જીવનને વધુ સ્માર્ટ, સરળ, સુરક્ષિત અને સારું કેવી રીતે બનાવી શકે છે તે જાણો.',
    heroDescription:
      'NEXORA શિક્ષણ, આરોગ્ય, સાયબર સુરક્ષા, ડિજિટલ સલામતી અને સુલભતાના ક્ષેત્રમાં AI ની વ્યવહારુ સમજ સરળ શબ્દોમાં આપે છે.',
    heroExploreBtn: 'ભવિષ્યનું અન્વેષણ કરો',
    heroQuizBtn: 'NEXORA AI ક્વિઝ',
    themeLabel: 'થીમ:',
    languageLabel: 'ભાષા:',
    domainsEyebrow: 'માનવ પ્રગતિના નવ સ્તંભ',
    domainsTitle: 'રોજિંદા જીવનમાં AI કેવી રીતે મદદ કરે છે',
    domainsSubtitle:
      'સાયબર સુરક્ષા, ડિજિટલ સુરક્ષા અને સુલભતા સહિત 9 મહત્વપૂર્ણ ક્ષેત્રોનું અન્વેષણ કરો.',
    detectorEyebrow: 'NEXORA VeriLens · વિઝ્યુઅલ ફોરેન્સિક્સ',
    detectorTitle: 'VeriLens — AI અને ડીપફેક ઇમેજ ડિટેક્ટર',
    detectorSubtitle:
      'કૃત્રિમ નિર્માણ કે ડિજિટલ ફેરફારના દૃશ્ય સંકેતો ચકાસવા માટે છબી અપલોડ કરો અથવા નમૂનો પસંદ કરો.',
    falseTabooEyebrow: 'પ્રશ્નો · સામાજિક ખચકાટ · પૂર્વધારણાઓ',
    falseTabooTitle: 'ફોલ્સ ટેબૂ ઝોન',
    falseTabooSubtitle:
      'સામાજિક સંકોચ, પ્રશ્નો અને ધારણાઓને વ્યવહારિક પુરાવા સાથે સમજદારીપૂર્વક તપાસો.',
    comebackEyebrow: 'ધ્યેય અને પુનરાગમન',
    comebackTitle: 'ધ કમબેક રૂમ',
    comebackSubtitle:
      'કોઈ મોટા પ્રોજેક્ટમાં અટવાયા છો? હાર માનતા પહેલા આગામી નાનું નક્કર પગલું શરૂ કરો.',
    habitsEyebrow: 'દૈનિક સુખાકારીનો ટ્રેક',
    habitsTitle: 'દૈનિક આદત સ્નેપશોટ',
    habitsSubtitle:
      'સવારનું પાણી, બપોરનો તડકો, ડિજિટલ સનસેટ અને શ્વાસની કસરતની સતત સ્ટ્રીક બનાવો.',
    habitHydration: 'સવારનું હાઇડ્રેશન (જાગ્યા પછી તરત જ 500ml પાણી)',
    habitDaylight: 'બપોરે 15 મિનિટનો વિરામ (બહારનો કુદરતી પ્રકાશ)',
    habitDigitalSunset: 'ડિજિટલ સનસેટ (સૂતા પહેલા 30 મિનિટ સ્ક્રીન બંધ)',
    habitBreathing: 'બે મિનિટનું સભાન શ્વાસ રિસેટ',
    streakLabel: 'સક્રિય દિવસ સ્ટ્રીક',
    completedTodayLabel: 'આજે પૂર્ણ',
    footerTagline: 'NEXORA — ઉત્તમ જીવનનો નવો યુગ.',
  },
  kn: {
    navDomains: 'ಕ್ಷೇತ್ರಗಳು',
    navDailyHabits: 'ದೈನಂದಿನ ಅಭ್ಯಾಸ',
    navFalseTaboo: 'ತಪ್ಪು ಕಲ್ಪನೆಗಳು',
    navComeback: 'ಕಮ್‌ಬ್ಯಾಕ್ ರೂಮ್',
    navKnowledge: 'ಜ್ಞಾನ ಕೇಂದ್ರ',
    navDetector: 'AI ಡಿಟೆಕ್ಟರ್',
    navExploreCta: 'ಭವಿಷ್ಯ ನೋಡಿ',
    heroEyebrow: 'NEXORA · ಉತ್ತಮ ಬದುಕಿನ ಹೊಸ ಯುಗ · ಉತ್ತಮ ಜೀವನಕ್ಕಾಗಿ AI',
    heroTitleLead: 'ಭವಿಷ್ಯವು',
    heroTitleHighlight: 'ಬುದ್ಧಿವಂತವಾಗಿದೆ',
    heroSubtitle: 'AI ಜೀವನವನ್ನು ಹೇಗೆ ಸುಲಭ, ಸುರಕ್ಷಿತ ಮತ್ತು ಉತ್ತಮಗೊಳಿಸುತ್ತದೆ ಎಂಬುದನ್ನು ಅನ್ವೇಷಿಸಿ.',
    heroDescription:
      'ಶಿಕ್ಷಣ, ಆರೋಗ್ಯ, ಸೈಬರ್ ಭದ್ರತೆ, ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ ಮತ್ತು ಎಲ್ಲರಿಗೂ ಲಭ್ಯವಿರುವ ತಂತ್ರಜ್ಞಾನದ ಬಗ್ಗೆ NEXORA ಸ್ಪಷ್ಟ ಮಾಹಿತಿಯನ್ನು ನೀಡುತ್ತದೆ.',
    heroExploreBtn: 'ಭವಿಷ್ಯವನ್ನು ಅನ್ವೇಷಿಸಿ',
    heroQuizBtn: 'NEXORA AI ರಸಪ್ರಶ್ನೆ',
    themeLabel: 'ಥೀಮ್:',
    languageLabel: 'ಭಾಷೆ:',
    domainsEyebrow: 'ಮಾನವ ಪ್ರಗತಿಯ ಒಂಬತ್ತು ಸ್ತಂಭಗಳು',
    domainsTitle: 'ದೈನಂದಿನ ಜೀವನಕ್ಕೆ ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆಯ ನೆರವು',
    domainsSubtitle:
      'ಸೈಬರ್ ಭದ್ರತೆ, ಡಿಜಿಟಲ್ ಸುರಕ್ಷತೆ ಮತ್ತು ಪ್ರವೇಶಸಾಧ್ಯತೆ ಸೇರಿದಂತೆ 9 ಕ್ಷೇತ್ರಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.',
    detectorEyebrow: 'NEXORA VeriLens · ದೃಶ್ಯ ವಿಧಿವಿಜ್ಞಾನ',
    detectorTitle: 'VeriLens — AI ಮತ್ತು ಡೀಪ್‌ಫೇಕ್ ಚಿತ್ರ ಪತ್ತೆದಾರ',
    detectorSubtitle:
      'ಕೃತಕ ಸೃಷ್ಟಿ ಅಥವಾ ಡಿಜಿಟಲ್ ಬದಲಾವಣೆಯ ದೃಶ್ಯ ಸುಳಿವುಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಮಾದರಿಯನ್ನು ಪ್ರಯತ್ನಿಸಿ.',
    falseTabooEyebrow: 'ಪ್ರಶ್ನೆಗಳು · ಸಾಮಾಜಿಕ ಸಂಕೋಚ · ಊಹೆಗಳು',
    falseTabooTitle: 'ಫಾಲ್ಸ್ ಟ್ಯಾಬೂ ಜೋನ್',
    falseTabooSubtitle:
      'ಸಾಮಾಜಿಕ ಹಿಂಜರಿಕೆಗಳು ಮತ್ತು ತಪ್ಪು ಊಹೆಗಳನ್ನು ಪ್ರಾಯೋಗಿಕ ಪುರಾವೆಗಳೊಂದಿಗೆ ವಿವೇಚನೆಯಿಂದ ಪರಿಶೀಲಿಸಿ.',
    comebackEyebrow: 'ಪ್ರಯತ್ನ ಮತ್ತು ಪ್ರೇರಣೆ',
    comebackTitle: 'ದಿ ಕಮ್‌ಬ್ಯಾಕ್ ರೂಮ್',
    comebackSubtitle:
      'ದೊಡ್ಡ ಯೋಜನೆಯಲ್ಲಿ ಸಿಲುಕಿಕೊಂಡಿದ್ದೀರಾ? ಬಿಟ್ಟುಬಿಡುವ ಮೊದಲು ಮುಂದಿನ ಸಣ್ಣ ಹೆಜ್ಜೆಯನ್ನು ಇಡಿ.',
    habitsEyebrow: 'ನಿಯಮಿತ ದೈನಂದಿನ ಆರೋಗ್ಯ',
    habitsTitle: 'ದೈನಂದಿನ ಅಭ್ಯಾಸ ಸ್ನ್ಯಾಪ್‌ಶಾಟ್',
    habitsSubtitle:
      'ಬೆಳಗಿನ ನೀರು, ಮಧ್ಯಾಹ್ನದ ಹಗಲು ಬೆಳಕು, ಡಿಜಿಟಲ್ ಸನ್‌ಸೆಟ್ ಮತ್ತು ಉಸಿರಾಟದ ಅಭ್ಯಾಸಗಳ ಸ್ಟ್ರೀಕ್ ನಿರ್ಮಿಸಿ.',
    habitHydration: 'ಬೆಳಗಿನ ಹೈಡ್ರೇಶನ್ (ಎದ್ದ ತಕ್ಷಣ 500ml ನೀರು)',
    habitDaylight: 'ಮಧ್ಯಾಹ್ನ 15 ನಿಮಿಷಗಳ ವಿರಾಮ (ಹೊರಾಂಗಣ ಹಗಲು ಬೆಳಕು)',
    habitDigitalSunset: 'ಡಿಜಿಟಲ್ ಸನ್‌ಸೆಟ್ (ಮಲಗುವ 30 ನಿಮಿಷಗಳ ಮೊದಲು)',
    habitBreathing: 'ಎರಡು ನಿಮಿಷಗಳ ಜಾಗೃತ ಉಸಿರಾಟದ ವಿಶ್ರಾಂತಿ',
    streakLabel: 'ಸಕ್ರಿಯ ದಿನಗಳ ಸ್ಟ್ರೀಕ್',
    completedTodayLabel: 'ಇಂದು ಪೂರ್ಣಗೊಂಡಿದೆ',
    footerTagline: 'NEXORA — ಉತ್ತಮ ಬದುಕಿನ ಹೊಸ ಯುಗ.',
  },
  ml: {
    navDomains: 'മേഖലകൾ',
    navDailyHabits: 'ദൈനംദിന ശീലങ്ങൾ',
    navFalseTaboo: 'തെറ്റിദ്ധാരണകൾ',
    navComeback: 'കംബാക്ക് റൂം',
    navKnowledge: 'വിജ്ഞാന കേന്ദ്രം',
    navDetector: 'AI ഡിറ്റക്ടർ',
    navExploreCta: 'ഭാവി കാണുക',
    heroEyebrow: 'NEXORA · മികച്ച ജീവിതത്തിന്റെ പുതുയുഗം · മികച്ച ജീവിതത്തിനായി AI',
    heroTitleLead: 'ഭാവി',
    heroTitleHighlight: 'ബുദ്ധിപരമാണ്',
    heroSubtitle: 'AI ജീവിതത്തെ കൂടുതൽ സ്മാർട്ടും സുരക്ഷിതവും മികച്ചതുമാക്കുന്നത് എങ്ങനെയെന്ന് അറിയുക.',
    heroDescription:
      'വിദ്യാഭ്യാസം, ആരോഗ്യം, സൈബർ സുരക്ഷ, ഡിജിറ്റൽ സുരക്ഷ, എല്ലാവർക്കും പ്രാപ്യമായ സാങ്കേതികവിദ്യ എന്നിവ NEXORA ലളിതമായി അവതരിപ്പിക്കുന്നു.',
    heroExploreBtn: 'ഭാവി പര്യവേക്ഷണം ചെയ്യുക',
    heroQuizBtn: 'NEXORA AI ക്വിസ്',
    themeLabel: 'തീം:',
    languageLabel: 'ഭാഷ:',
    domainsEyebrow: 'മനുഷ്യ പുരോഗതിയുടെ ഒമ്പത് തൂണുകൾ',
    domainsTitle: 'ദൈനംദിന ജീവിതത്തിൽ AI നൽകുന്ന പിന്തുണ',
    domainsSubtitle:
      'സൈബർ സുരക്ഷ, ഡിജിറ്റൽ സുരക്ഷ, പ്രവേശനക്ഷമത എന്നിവയുൾപ്പെടെ 9 മേഖലകൾ പരിശോധിക്കുക.',
    detectorEyebrow: 'NEXORA VeriLens · വിഷ്വൽ ഫോറൻസിക്സ്',
    detectorTitle: 'VeriLens — AI & ഡീപ്ഫേക്ക് ചിത്ര പരിശോധകൻ',
    detectorSubtitle:
      'കൃത്രിമ നിർമ്മാണത്തിന്റെയോ ഡിജിറ്റൽ മാറ്റങ്ങളുടെയോ സൂചനകൾ പരിശോധിക്കാൻ ഒരു ചിത്രം അപ്‌ലോഡ് ചെയ്യുകയോ സാമ്പിൾ തിരഞ്ഞെടുക്കുകയോ ചെയ്യുക.',
    falseTabooEyebrow: 'ചോദ്യങ്ങൾ · സാമൂഹിക മടി · അനുമാനങ്ങൾ',
    falseTabooTitle: 'ഫോൾസ് ടാബൂ സോൺ',
    falseTabooSubtitle:
      'ചോദ്യങ്ങളും സാമൂഹിക മടിയും തെറ്റായ ധാരണകളും പ്രായോഗിക തെളിവുകളോടെ വിലയിരുത്തുക.',
    comebackEyebrow: 'സ്ഥിരോത്സാഹവും പ്രചോദനവും',
    comebackTitle: 'ദി കംബാക്ക് റൂം',
    comebackSubtitle:
      'ഒരു വലിയ പ്രോജക്റ്റിൽ തളർന്നുപോയോ? ഉപേക്ഷിക്കുന്നതിന് മുമ്പ് അടുത്ത ചെറിയ ചുവട് വെക്കുക.',
    habitsEyebrow: 'നിത്യേനയുള്ള ആരോഗ്യ ശീലം',
    habitsTitle: 'ദൈനംദിന ശീല സ്നാപ്പ്ഷോട്ട്',
    habitsSubtitle:
      'പ്രഭാത ജലപാനം, ഉച്ചയ്ക്കുള്ള വെയിൽ, ഡിജിറ്റൽ സൺസെറ്റ്, ശ്വസന വ്യായാമം എന്നിവയിലൂടെ മികച്ച സ്ട്രീക്ക് വളർത്തുക.',
    habitHydration: 'പ്രഭാത ഹൈഡ്രേഷൻ (ഉണർന്ന ഉടൻ 500ml വെള്ളം)',
    habitDaylight: 'ഉച്ചയ്ക്ക് 15 മിനിറ്റ് ഇടവേള (പുറത്തെ പകൽ വെളിച്ചം)',
    habitDigitalSunset: 'ഡിജിറ്റൽ സൺസെറ്റ് (ഉറങ്ങുന്നതിന് 30 മിനിറ്റ് മുമ്പ്)',
    habitBreathing: 'രണ്ട് മിനിറ്റ് ശ്രദ്ധാപൂർണ്ണമായ ശ്വസന വിശ്രമം',
    streakLabel: 'തുടർച്ചയായ ദിവസങ്ങൾ',
    completedTodayLabel: 'ഇന്ന് പൂർത്തിയായി',
    footerTagline: 'NEXORA — മികച്ച ജീവിതത്തിന്റെ പുതുയുഗം.',
  },
  es: {
    navDomains: 'Áreas',
    navDailyHabits: 'Hábitos',
    navFalseTaboo: 'Tabúes Falsos',
    navComeback: 'Sala Regreso',
    navKnowledge: 'Guías',
    navDetector: 'Detector IA',
    navExploreCta: 'Explorar Futuro',
    heroEyebrow: 'NEXORA · La Próxima Era de Vivir Mejor · IA para una Vida Mejor',
    heroTitleLead: 'EL FUTURO ES',
    heroTitleHighlight: 'INTELIGENTE',
    heroSubtitle: 'Descubre cómo la IA puede hacer la vida más inteligente, sencilla, segura y mejor.',
    heroDescription:
      'NEXORA traduce la inteligencia artificial en conocimiento humano claro—explorando educación, salud, ciberseguridad, seguridad digital, accesibilidad y resiliencia diaria.',
    heroExploreBtn: 'Explorar el Futuro',
    heroQuizBtn: 'Hacer Quiz NEXORA',
    themeLabel: 'Tema:',
    languageLabel: 'Idioma:',
    domainsEyebrow: 'Nueve Pilares del Progreso Humano',
    domainsTitle: 'Cómo la Inteligencia Artificial Apoya la Vida Diaria',
    domainsSubtitle:
      'Explora 9 áreas clave que incluyen Ciberseguridad, Seguridad Digital y Accesibilidad e Inclusión.',
    detectorEyebrow: 'NEXORA VeriLens · Forense Visual',
    detectorTitle: 'VeriLens — Detector de Imágenes IA y Deepfakes',
    detectorSubtitle:
      'Sube una imagen o prueba una muestra para analizar pistas anatómicas, de iluminación, textura y tipografía ante posible generación sintética.',
    falseTabooEyebrow: 'Preguntas · Estigma Social · Suposiciones',
    falseTabooTitle: 'Zona de Tabúes Falsos',
    falseTabooSubtitle:
      'Analiza preguntas difíciles, estigmas sociales y suposiciones cotidianas con evidencia práctica.',
    comebackEyebrow: 'Impulso y Resiliencia',
    comebackTitle: 'La Sala de Regreso',
    comebackSubtitle:
      '¿Bloqueado en un gran proyecto? Recupera la perspectiva, elige un paso de 10 minutos y sigue adelante.',
    habitsEyebrow: 'Bienestar Diario Constante',
    habitsTitle: 'Resumen Diario de Hábitos',
    habitsSubtitle:
      'Construye una racha constante con hidratación matutina, luz natural, desconexión nocturna y respiración consciente.',
    habitHydration: 'Hidratación Matutina (500ml de agua al despertar)',
    habitDaylight: 'Pausa de 15 minutos al mediodía (Luz natural exterior)',
    habitDigitalSunset: 'Atardecer Digital (30 min antes de dormir)',
    habitBreathing: 'Reinicio de respiración consciente de 2 minutos',
    streakLabel: 'Racha Activa (Días)',
    completedTodayLabel: 'Completados Hoy',
    footerTagline: 'NEXORA — La Próxima Era de Vivir Mejor. IA para una Vida Mejor.',
  },
  fr: {
    navDomains: 'Domaines',
    navDailyHabits: 'Habitudes',
    navFalseTaboo: 'Faux Tabous',
    navComeback: 'Salle Relance',
    navKnowledge: 'Guides',
    navDetector: 'Détecteur IA',
    navExploreCta: 'Explorer',
    heroEyebrow: 'NEXORA · L’Ère Nouvelle du Mieux-Vivre · L’IA pour une Vie Meilleure',
    heroTitleLead: 'LE FUTUR EST',
    heroTitleHighlight: 'INTELLIGENT',
    heroSubtitle: 'Découvrez comment l’IA peut rendre la vie plus simple, plus sûre et plus humaine.',
    heroDescription:
      'NEXORA traduit l’intelligence artificielle en savoir clair et accessible—couvrant l’éducation, la santé, la cybersécurité, la sécurité numérique, l’accessibilité et l’équilibre quotidien.',
    heroExploreBtn: 'Explorer le Futur',
    heroQuizBtn: 'Passer le Quiz NEXORA',
    themeLabel: 'Thème :',
    languageLabel: 'Langue :',
    domainsEyebrow: 'Neuf Piliers du Progrès Humain',
    domainsTitle: 'Comment l’IA Soutient la Vie Quotidienne',
    domainsSubtitle:
      'Parcourez 9 domaines essentiels incluant la Cybersécurité, la Sécurité Numérique et l’Accessibilité.',
    detectorEyebrow: 'NEXORA VeriLens · Analyse Visuelle',
    detectorTitle: 'VeriLens — Détecteur d’Images IA & Deepfakes',
    detectorSubtitle:
      'Importez une image ou testez un exemple pour examiner les indices anatomiques, d’éclairage, de texture et de texte liés à une synthèse IA.',
    falseTabooEyebrow: 'Questions · Stigmates Sociaux · Idées Reçues',
    falseTabooTitle: 'Zone des Faux Tabous',
    falseTabooSubtitle:
      'Abordez avec discernement les questions sensibles, stigmates sociaux et préjugés grâce à des preuves concrètes.',
    comebackEyebrow: 'Persévérance & Élan',
    comebackTitle: 'La Salle de Rebond',
    comebackSubtitle:
      'Envie d’abandonner un grand projet ? Réduisez l’effort à 10 minutes d’action concrète et relancez votre élan.',
    habitsEyebrow: 'Équilibre Quotidien Durable',
    habitsTitle: 'Instantané des Habitudes',
    habitsSubtitle:
      'Maintenez une série quotidienne positive entre hydratation, lumière du jour, coupure numérique et respiration.',
    habitHydration: 'Hydratation Matinale (500 ml d’eau au réveil)',
    habitDaylight: 'Pause de 15 minutes à midi (Lumière extérieure)',
    habitDigitalSunset: 'Coucher Numérique (30 min avant le sommeil)',
    habitBreathing: 'Pause respiration consciente de 2 minutes',
    streakLabel: 'Série Active (Jours)',
    completedTodayLabel: 'Accomplis Aujourd’hui',
    footerTagline: 'NEXORA — L’Ère Nouvelle du Mieux-Vivre.',
  },
  de: {
    navDomains: 'Bereiche',
    navDailyHabits: 'Gewohnheiten',
    navFalseTaboo: 'Tabuzone',
    navComeback: 'Comeback-Raum',
    navKnowledge: 'Wissen',
    navDetector: 'KI-Detektor',
    navExploreCta: 'Entdecken',
    heroEyebrow: 'NEXORA · Die nächste Ära besseren Lebens · KI für ein besseres Leben',
    heroTitleLead: 'DIE ZUKUNFT IST',
    heroTitleHighlight: 'INTELLIGENT',
    heroSubtitle: 'Entdecke, wie KI den Alltag klüger, einfacher, sicherer und besser macht.',
    heroDescription:
      'NEXORA übersetzt künstliche Intelligenz in klares, menschenzentriertes Wissen—über Bildung, Gesundheit, Cybersicherheit, digitale Sicherheit, Barrierefreiheit und gesunde Routinen.',
    heroExploreBtn: 'Zukunft entdecken',
    heroQuizBtn: 'NEXORA KI-Quiz starten',
    themeLabel: 'Design:',
    languageLabel: 'Sprache:',
    domainsEyebrow: 'Neun Säulen des Fortschritts',
    domainsTitle: 'Wie Künstliche Intelligenz den Alltag unterstützt',
    domainsSubtitle:
      'Entdecke interaktive Karten zu 9 Themenfeldern inklusive Cybersicherheit, digitaler Sicherheit und Barrierefreiheit.',
    detectorEyebrow: 'NEXORA VeriLens · Visuelle Forensik',
    detectorTitle: 'VeriLens — KI- & Deepfake-Bilddetektor',
    detectorSubtitle:
      'Lade ein Bild hoch oder nutze ein Beispiel, um Anatomie, Licht, Texturen und Schrift auf Hinweise auf KI-Synthese zu prüfen.',
    falseTabooEyebrow: 'Fragen · Soziales Stigma · Annahmen',
    falseTabooTitle: 'Falsche-Tabu-Zone',
    falseTabooSubtitle:
      'Hinterfrage gesellschaftliche Stigmata, offene Fragen und Vorannahmen ruhig und evidenzbasiert.',
    comebackEyebrow: 'Durchhaltevermögen & Fokus',
    comebackTitle: 'Der Comeback-Raum',
    comebackSubtitle:
      'Ein großes Projekt stockt? Finde den kleinsten machbaren 10-Minuten-Schritt statt aufzugeben.',
    habitsEyebrow: 'Tägliche Routinen im Blick',
    habitsTitle: 'Tagesgewohnheiten-Snapshot',
    habitsSubtitle:
      'Baue eine verlässliche Serie aus Morgenwasser, Tageslichtpause, digitalem Sonnenuntergang und Atemreset auf.',
    habitHydration: 'Morgen-Hydration (500 ml Wasser direkt nach dem Aufwachen)',
    habitDaylight: '15 Minuten Mittagspause (Tageslicht im Freien)',
    habitDigitalSunset: 'Digitaler Sonnenuntergang (30 Min. vor dem Schlafen)',
    habitBreathing: 'Zwei Minuten achtsame Atem-Pause',
    streakLabel: 'Aktive Tage in Folge',
    completedTodayLabel: 'Heute erledigt',
    footerTagline: 'NEXORA — Die nächste Ära besseren Lebens.',
  },
  ar: {
    navDomains: 'المجالات',
    navDailyHabits: 'العادات اليومية',
    navFalseTaboo: 'محظورات زائفة',
    navComeback: 'غرفة العودة',
    navKnowledge: 'المعرفة',
    navDetector: 'كاشف الصور',
    navExploreCta: 'استكشف المستقبل',
    heroEyebrow: 'NEXORA · العصر القادم لحياة أفضل · الذكاء الاصطناعي لحياة أفضل',
    heroTitleLead: 'المستقبل',
    heroTitleHighlight: 'ذكي',
    heroSubtitle: 'اكتشف كيف يمكن للذكاء الاصطناعي أن يجعل الحياة أذكى وأسهل وأكثر أمانًا وجودة.',
    heroDescription:
      'تقدّم NEXORA الذكاء الاصطناعي بمعرفة واضحة تركز على الإنسان—تشمل التعليم والصحة والأمن السيبراني والسلامة الرقمية وسهولة الوصول والعادات اليومية.',
    heroExploreBtn: 'استكشف المستقبل',
    heroQuizBtn: 'اختبار NEXORA للذكاء الاصطناعي',
    themeLabel: 'السمة:',
    languageLabel: 'اللغة:',
    domainsEyebrow: 'تسع ركائز للتقدم البشري',
    domainsTitle: 'كيف يدعم الذكاء الاصطناعي حياتنا اليومية',
    domainsSubtitle:
      'استعرض بطاقات معرفية عبر 9 مجالات تشمل الأمن السيبراني والسلامة الرقمية والشمولية.',
    detectorEyebrow: 'NEXORA VeriLens · الفحص البصري',
    detectorTitle: 'VeriLens — كاشف الصور المولّدة والتزييف العميق',
    detectorSubtitle:
      'ارفع صورة أو اختبر عينة لفحص دلائل التوليد الاصطناعي أو التلاعب الرقمي في الإضاءة والملامح والنصوص.',
    falseTabooEyebrow: 'أسئلة · وصمة اجتماعية · افتراضات',
    falseTabooTitle: 'منطقة المحظورات الزائفة',
    falseTabooSubtitle:
      'ناقش الأسئلة الحساسة والوصمة الاجتماعية والافتراضات الشائعة بعقلانية وأدلة عملية.',
    comebackEyebrow: 'الاستمرارية والدافع',
    comebackTitle: 'غرفة العودة',
    comebackSubtitle:
      'هل تشعر بالتعثر في مشروع كبير؟ أعد ضبط تركيزك واختر أصغر خطوة عملية خلال 10 دقائق بدلاً من الاستسلام.',
    habitsEyebrow: 'عافية يومية متوازنة',
    habitsTitle: 'لقطة العادات اليومية',
    habitsSubtitle:
      'ابنِ سلسلة يومية إيجابية من شرب الماء صباحاً، ضوء النهار، التوقف الرقمي قبل النوم، والتنفس الواعي.',
    habitHydration: 'ترطيب الصباح (500 مل ماء فور الاستيقاظ)',
    habitDaylight: 'استراحة 15 دقيقة منتصف اليوم (ضوء النهار بالخارج)',
    habitDigitalSunset: 'غروب رقمي (قبل النوم بـ 30 دقيقة)',
    habitBreathing: 'إعادة ضبط بالتنفس الواعي لمدة دقيقتين',
    streakLabel: 'سلسلة الأيام النشطة',
    completedTodayLabel: 'المكتمل اليوم',
    footerTagline: 'NEXORA — العصر القادم لحياة أفضل.',
  },
  ja: {
    navDomains: '分野',
    navDailyHabits: '毎日の習慣',
    navFalseTaboo: '誤解と根拠',
    navComeback: 'カムバック室',
    navKnowledge: '知識ハブ',
    navDetector: 'AI画像判定',
    navExploreCta: '未来を探る',
    heroEyebrow: 'NEXORA · より良い暮らしの次世代 · より良い生活のためのAI',
    heroTitleLead: '未来は',
    heroTitleHighlight: '知性的だ',
    heroSubtitle: 'AIが暮らしをいかにスマートで安全、そして豊かにするかをわかりやすく紹介します。',
    heroDescription:
      'NEXORAは教育、医療、サイバーセキュリティ、デジタル安全、アクセシビリティ、そして日々の習慣まで、人を中心としたAI知識を平易な言葉で届けます。',
    heroExploreBtn: '未来を探求する',
    heroQuizBtn: 'NEXORA AIクイズに挑戦',
    themeLabel: 'テーマ:',
    languageLabel: '言語:',
    domainsEyebrow: '人間進歩の9つの柱',
    domainsTitle: '日常を支える人工知能の役割',
    domainsSubtitle:
      'サイバーセキュリティ、デジタル安全、アクセシビリティを含む9分野のカードをご覧ください。',
    detectorEyebrow: 'NEXORA VeriLens · 視覚フォレンジック',
    detectorTitle: 'VeriLens — AI生成・ディープフェイク画像判定',
    detectorSubtitle:
      '画像をアップロードまたはサンプルを試して、人物描写・照明・質感・文字からAI合成や加工の手がかりを検証します。',
    falseTabooEyebrow: '疑問 · 社会的偏見 · 思い込み',
    falseTabooTitle: 'フォールス・タブー・ゾーン',
    falseTabooSubtitle:
      '問いかけや社会的な偏見、思い込みを、実践的な根拠とともに丁寧に見つめ直します。',
    comebackEyebrow: '継続の力と再出発',
    comebackTitle: 'ザ・カムバック・ルーム',
    comebackSubtitle:
      '大きなプロジェクトで行き詰まったら、諦める前に10分だけ取り組める最小の一歩を選びましょう。',
    habitsEyebrow: '健やかな日々の記録',
    habitsTitle: 'デイリー習慣スナップショット',
    habitsSubtitle:
      '朝の水分補給、昼の日光休憩、就寝前のデジタルオフ、2分間のマインドフル呼吸で連続記録を育てましょう。',
    habitHydration: '朝の水分補給（起床直後に水500ml）',
    habitDaylight: '昼の15分休憩（屋外の自然光を浴びる）',
    habitDigitalSunset: 'デジタル・サンセット（就寝30分前に画面を閉じる）',
    habitBreathing: '2分間のマインドフル呼吸リセット',
    streakLabel: '継続日数ストリーク',
    completedTodayLabel: '本日の達成',
    footerTagline: 'NEXORA — より良い暮らしの次世代。',
  },
};

export function isValidLanguageId(value: string | null | undefined): value is NexoraLanguageId {
  return NEXORA_LANGUAGES.some((lang) => lang.id === value);
}

export function resolveInitialLanguageId(
  storedValue: string | null | undefined,
): NexoraLanguageId {
  return isValidLanguageId(storedValue) ? storedValue : DEFAULT_LANGUAGE_ID;
}

export function getLanguageDefinition(langId: NexoraLanguageId): NexoraLanguageDefinition {
  return NEXORA_LANGUAGES.find((lang) => lang.id === langId) ?? NEXORA_LANGUAGES[0];
}

export function getTranslations(langId: NexoraLanguageId): NexoraTranslations {
  return TRANSLATIONS[langId] ?? TRANSLATIONS[DEFAULT_LANGUAGE_ID];
}
