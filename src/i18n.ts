import i18n from 'i18next'
import {enTools,hiTools,taTools} from './toolsTranslations'
import { initReactI18next } from 'react-i18next'
import { enUI, hiUI, taUI, coreDrafts } from './uiTranslations'

const en = {
  nav: { home: 'Home', eligibility: 'Check Eligibility', central: 'Central Jobs', state: 'State Jobs', psu: 'PSU & Banking', latest: 'Latest Notifications', exams: 'Exam Directory', compare: 'Compare Jobs', about: 'About Us' },
  hero: { eyebrow: 'Independent government job discovery', title: 'Discover your eligibility.', accent: 'Build your future.', subtitle: 'Check recruitment criteria across Central, State and public-sector organisations.', cta: 'Check My Eligibility' },
  status: { eligible: 'Eligible based on supplied information', conditional: 'Conditionally eligible', not_eligible: 'Not eligible', additional_info: 'Additional information required', unverified: 'Official criteria not verified' },
  common: { search: 'Search jobs', viewDetails: 'View details', officialNotification: 'Official notification', application: 'Official application', all: 'All', open: 'Open', upcoming: 'Upcoming', closed: 'Closed' },
  page: {
    latestEyebrow: 'Latest opportunities',
    latestTitle: 'Verified recruitment sources',
    browseEyebrow: 'Browse opportunities',
    browseTitle: 'Find jobs your way',
    faqEyebrow: 'How it works',
    faqTitle: 'Clear answers, no guessing',
  },
  notice: { unreviewed: 'This regional language is currently using English fallback text and is not a fully reviewed translation.' },
}

const hi = {
  nav: { home: 'मुखपृष्ठ', eligibility: 'पात्रता जांचें', central: 'केंद्र सरकार की नौकरियां', state: 'राज्य नौकरियां', psu: 'PSU और बैंकिंग', latest: 'नवीनतम सूचना', exams: 'परीक्षा निर्देशिका', compare: 'नौकरियां तुलना करें', about: 'हमारे बारे में' },
  hero: { eyebrow: 'स्वतंत्र सरकारी नौकरी खोज', title: 'अपनी पात्रता जानें।', accent: 'अपना भविष्य बनाएं।', subtitle: 'केंद्र, राज्य और सार्वजनिक क्षेत्र की भर्ती मानदंड जांचें।', cta: 'मेरी पात्रता जांचें' },
  status: { eligible: 'दी गई जानकारी के अनुसार पात्र', conditional: 'सशर्त पात्र', not_eligible: 'पात्र नहीं', additional_info: 'अतिरिक्त जानकारी आवश्यक', unverified: 'आधिकारिक मानदंड सत्यापित नहीं' },
  common: { search: 'नौकरी खोजें', viewDetails: 'विवरण देखें', officialNotification: 'आधिकारिक सूचना', application: 'आधिकारिक आवेदन', all: 'सभी', open: 'खुली', upcoming: 'आगामी', closed: 'बंद' },
  page: {
    latestEyebrow: 'नवीनतम अवसर',
    latestTitle: 'सत्यापित भर्ती स्रोत',
    browseEyebrow: 'अवसर खोजें',
    browseTitle: 'अपनी सुविधा से नौकरी खोजें',
    faqEyebrow: 'यह कैसे काम करता है',
    faqTitle: 'स्पष्ट उत्तर, अनुमान नहीं',
  },
  notice: { unreviewed: 'यह क्षेत्रीय भाषा फिलहाल अंग्रेज़ी फ़ॉलबैक पाठ का उपयोग कर रही है और पूर्ण समीक्षा नहीं हुई है।' },
}

const ta = {
  nav: { home: 'முகப்பு', eligibility: 'தகுதி சரிபார்', central: 'மத்திய அரசு வேலைகள்', state: 'மாநில அரசு வேலைகள்', psu: 'PSU & வங்கி', latest: 'சமீபத்திய அறிவிப்புகள்', exams: 'தேர்வு பட்டியல்', compare: 'வேலைகளை ஒப்பிடுக', about: 'எங்களை பற்றி' },
  hero: { eyebrow: 'சுயாதீன அரசு வேலை கண்டுபிடிப்பு', title: 'உங்கள் தகுதியை கண்டறியுங்கள்.', accent: 'உங்கள் எதிர்காலத்தை உருவாக்குங்கள்.', subtitle: 'மத்திய, மாநில மற்றும் பொதுத்துறை நிறுவனங்களின் தேர்வு நிபந்தனைகளை சரிபார்க்கவும்.', cta: 'என் தகுதியை சரிபார்' },
  status: { eligible: 'வழங்கிய தகவலின் அடிப்படையில் தகுதியுடையவர்', conditional: 'நிபந்தனை தகுதி', not_eligible: 'தகுதியில்லை', additional_info: 'மேலும் தகவல் தேவை', unverified: 'அதிகாரப்பூர்வ நிபந்தனைகள் சரிபார்க்கப்படவில்லை' },
  common: { search: 'வேலைகளைத் தேடு', viewDetails: 'விவரம் காண்க', officialNotification: 'அதிகாரப்பூர்வ அறிவிப்பு', application: 'அதிகாரப்பூர்வ விண்ணப்பம்', all: 'அனைத்தும்', open: 'திறந்துள்ளது', upcoming: 'வரவிருக்கும்', closed: 'முடிந்தது' },
  page: { latestEyebrow: 'சமீபத்திய வாய்ப்புகள்', latestTitle: 'சரிபார்க்கப்பட்ட ஆட்சேர்ப்பு ஆதாரங்கள்', browseEyebrow: 'வாய்ப்புகளைத் தேடுங்கள்', browseTitle: 'உங்களுக்கு ஏற்ற வழியில் வேலைகள் கண்டறியுங்கள்', faqEyebrow: 'எப்படி செயல்படும்', faqTitle: 'தெளிவான பதில்கள்' },
  notice: { unreviewed: '' },
}

export const languageOptions = [
  ['en', 'English', 'English'], ['hi', 'हिन्दी', 'Hindi'], ['ta', 'தமிழ்', 'Tamil'],
  ['te', 'తెలుగు', 'Telugu'], ['kn', 'ಕನ್ನಡ', 'Kannada'], ['ml', 'മലയാളം', 'Malayalam'],
  ['bn', 'বাংলা', 'Bengali'], ['mr', 'मराठी', 'Marathi'], ['gu', 'ગુજરાતી', 'Gujarati'],
  ['pa', 'ਪੰਜਾਬੀ', 'Punjabi'], ['or', 'ଓଡ଼ିଆ', 'Odia'], ['as', 'অসমীয়া', 'Assamese'],
  ['ur', 'اردو', 'Urdu'], ['sa', 'संस्कृतम्', 'Sanskrit'], ['ne', 'नेपाली', 'Nepali'],
  ['kok', 'कोंकणी', 'Konkani'], ['mai', 'मैथिली', 'Maithili'], ['mni', 'মণিপুরী', 'Manipuri'],
  ['brx', 'बोड़ो', 'Bodo'], ['doi', 'डोगरी', 'Dogri'], ['ks', 'کٲشُر', 'Kashmiri'],
  ['sat', 'ᱥᱟᱱᱛᱟᱲᱤ', 'Santali'], ['sd', 'سنڌي', 'Sindhi'], ['bho', 'भोजपुरी', 'Bhojpuri'],
  ['raj', 'राजस्थानी', 'Rajasthani'], ['mag', 'मगही', 'Magahi'], ['hne', 'छत्तीसगढ़ी', 'Chhattisgarhi'],
  ['tcy', 'ತುಳು', 'Tulu'], ['bgc', 'हरियाणवी', 'Haryanvi'], ['mwr', 'मारवाड़ी', 'Marwari'],
] as const

export const reviewedLanguages = new Set(['en', 'hi', 'ta'])

export const translatedLanguages = new Set(['en', 'hi', 'ta', ...Object.keys(coreDrafts)])
const resources: Record<string, { translation: object }> = {
  en: { translation: { ...en, ui: enUI, tools: enTools } },
  hi: { translation: { ...hi, ui: hiUI, tools: hiTools } },
  ta: { translation: { ...ta, ui: taUI, tools: taTools } },
}
for (const [code] of languageOptions) {
  if (resources[code]) continue
  const draft = coreDrafts[code]
  if (!draft) { resources[code] = { translation: {} }; continue }
  const [home, eligibility, browse, dob, qualification, state, next, back, results, quick, education, language] = draft
  resources[code] = { translation: {
    nav: { home, eligibility, latest: browse },
    hero: { cta: eligibility },
    ui: { browse, explore: browse, dob, qualification, state, continue: next, back, results, quick, education, language },
  } }
}

const browserLanguage = typeof navigator !== 'undefined'
  ? navigator.language?.toLowerCase?.().split('-')[0] || 'en'
  : 'en'
const supportedCodes = new Set(languageOptions.map(([code]) => code))
const savedLanguage = typeof localStorage !== 'undefined'
  ? localStorage.getItem('bharatyogya-language')
  : null
const initialLanguage = savedLanguage && supportedCodes.has(savedLanguage as typeof languageOptions[number][0])
  ? savedLanguage
  : supportedCodes.has(browserLanguage as typeof languageOptions[number][0]) ? browserLanguage : 'en'

i18n.use(initReactI18next).init({
  resources,
  supportedLngs: [...supportedCodes],
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export function isRtlLanguage(code: string) {
  return ['ur', 'ks', 'sd'].includes(code)
}

export function applyLanguageDocumentSettings(code: string) {
  if (typeof document === 'undefined') return
  document.documentElement.lang = code
  document.documentElement.dir = isRtlLanguage(code) ? 'rtl' : 'ltr'
}

export async function selectLanguage(code: string) {
  if (!supportedCodes.has(code as typeof languageOptions[number][0])) return
  await i18n.changeLanguage(code)
  try { localStorage.setItem('bharatyogya-language', code) } catch { /* storage may be unavailable */ }
  applyLanguageDocumentSettings(code)
}

applyLanguageDocumentSettings(initialLanguage)

export default i18n
