import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslation from '@/locales/en.json';
import hiTranslation from '@/locales/hi.json';

i18n
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    lng: typeof window !== 'undefined' ? localStorage.getItem('language') || 'en' : 'en',
    resources: {
      en: { translation: enTranslation },
      hi: { translation: hiTranslation },
    },
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
