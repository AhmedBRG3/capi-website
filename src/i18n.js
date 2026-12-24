import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "./locales/en.json";
import ar from "./locales/ar.json";

i18n
  .use(LanguageDetector) // Detects user's language
  .use(initReactI18next) // Connects with React
  .init({
    resources: {
      en: { translation: en },
      ar: { translation: ar },
    },
    // Arabic has its own address (?lang=ar) so search engines can index it
    lng: new URLSearchParams(window.location.search).get("lang") === "ar" ? "ar" : "en",
    fallbackLng: "en", // Fallback in case of missing translations
    interpolation: { escapeValue: false },
  });

export default i18n;
