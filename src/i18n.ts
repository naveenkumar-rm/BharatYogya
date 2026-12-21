import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const en = {
  nav: { home: 'Home', eligibility: 'Check Eligibility', central: 'Central Jobs', state: 'State Jobs', psu: 'PSU & Banking', latest: 'Latest Notifications', exams: 'Exam Directory', compare: 'Compare Jobs', about: 'About Us' },
  hero: { eyebrow: 'Independent government job discovery', title: 'Discover your eligibility.', accent: 'Build your future.', subtitle: 'Check recruitment criteria across Central, State and public-sector organisations.', cta: 'Check My Eligibility' },
  status: { eligible: 'Eligible based on supplied information', conditional: 'Conditionally eligible', not_eligible: 'Not eligible', additional_info: 'Additional information required', unverified: 'Official criteria not verified' },
  common: { search: 'Search jobs', viewDetails: 'View details', officialNotification: 'Official notification', application: 'Official application', all: 'All', open: 'Open', upcoming: 'Upcoming', closed: 'Closed' },
}

const hi = {
  nav: { home: 'मुखपृष्ठ', eligibility: 'पात्रता जांचें', central: 'केंद्र सरकार की नौकरियां', state: 'राज्य नौकरियां', psu: 'PSU और बैंकिंग', latest: 'नवीनतम सूचना', exams: 'परीक्षा निर्देशिका', compare: 'नौकरियां तुलना करें', about: 'हमारे बारे में' },
  hero: { eyebrow: 'स्वतंत्र सरकारी नौकरी खोज', title: 'अपनी पात्रता जानें।', accent: 'अपना भविष्य बनाएं।', subtitle: 'केंद्र, राज्य और सार्वजनिक क्षेत्र की भर्ती मानदंड जांचें।', cta: 'मेरी पात्रता जांचें' },
  status: { eligible: 'दी गई जानकारी के अनुसार पात्र', conditional: 'सशर्त पात्र', not_eligible: 'पात्र नहीं', additional_info: 'अतिरिक्त जानकारी आवश्यक', unverified: 'आधिकारिक मानदंड सत्यापित नहीं' },
  common: { search: 'नौकरी खोजें', viewDetails: 'विवरण देखें', officialNotification: 'आधिकारिक सूचना', application: 'आधिकारिक आवेदन', all: 'सभी', open: 'खुली', upcoming: 'आगामी', closed: 'बंद' },
}

const remainingCodes = ['ta', 'te', 'kn', 'ml', 'bn', 'mr', 'gu', 'pa', 'or', 'as', 'ur', 'sa', 'ne', 'kok', 'mai', 'mni', 'brx', 'doi', 'ks', 'sat', 'sd', 'bho', 'raj', 'mag', 'hne', 'tcy', 'bgc', 'mwr']
const resources: Record<string, { translation: typeof en }> = { en: { translation: en }, hi: { translation: hi } }
for (const code of remainingCodes) resources[code] = { translation: en }

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem('bharatyogya-language') || 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
