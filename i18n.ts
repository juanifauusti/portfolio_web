import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import esTranslation from './public/locales/es/translation.json';
import enTranslation from './public/locales/en/translation.json';
import esProjects from './public/locales/es/projects.json';
import enProjects from './public/locales/en/projects.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'es',
    ns: ['translation', 'projects'],
    defaultNS: 'translation',
    resources: {
      es: {
        translation: esTranslation,
        projects: esProjects,
      },
      en: {
        translation: enTranslation,
        projects: enProjects,
      },
    },
    debug: false,
    interpolation: {
      escapeValue: false,
    }
  });

export default i18n;