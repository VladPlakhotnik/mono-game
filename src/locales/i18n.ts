import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import enTranslation from './translations/en.json'
import ruTranslation from './translations/ru.json'

const resources = {
  en: {
    translation: enTranslation,
  },
  ru: {
    translation: ruTranslation,
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  debug: true,
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
})

export default i18n