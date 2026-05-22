import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import { galloTranslations } from '@/i18n/gallo-translations'

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      it: { translation: galloTranslations.it },
      en: { translation: galloTranslations.en },
      pt: { translation: galloTranslations.pt },
    },
    fallbackLng: 'pt',
    supportedLngs: ['pt', 'it', 'en'],
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'gallo-locale',
    },
  })

export default i18n
