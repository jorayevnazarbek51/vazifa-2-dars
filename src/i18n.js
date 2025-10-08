import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// the translations
// (tip move them in a JSON file and import them,
// or even better, manage them separated from your code: https://react.i18next.com/guides/multiple-translation-files)
const resources = {
  en: {
    translation: {
      welcome : "Welcome to our new Project",
      "bugun biz":" today we started a new project with i18n",
    },
  },
  uz: {
    translation: {
      welcome : "Hush kelibnsiz bizning yangi loyihamizga",
       "bugun biz":"bugun i18n bilan yangi loyihani boshladik",
    },
  },
   ru: {
    translation: {
      welcome: "Добро пожаловать в наш новый проект",
      "bugun biz": "сегодня мы начали новый проект с i18n",
     
    },
  },
};

i18n
  .use(initReactI18next) 
  .init({
    resources,
    lng: "uz", 

    interpolation: {
      escapeValue: false
    }
  });

  export default i18n;