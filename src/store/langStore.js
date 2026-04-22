import { create } from "zustand";
import { persist } from "zustand/middleware";
import i18n from "../i18n/i18n";

const useLangStore = create(
  persist(
    (set, get) => ({
      lang: "en",

      setLang: (newLang) => {
        i18n.changeLanguage(newLang);
        const isRTL = newLang === "ar";
        document.documentElement.dir = isRTL ? "rtl" : "ltr";
        document.documentElement.lang = newLang;
        set({ lang: newLang });
      },

      initLang: () => {
        const { lang } = get();
        i18n.changeLanguage(lang);
        const isRTL = lang === "ar";
        document.documentElement.dir = isRTL ? "rtl" : "ltr";
        document.documentElement.lang = lang;
      },
    }),
    {
      name: "sweet-haven-lang",
    }
  )
);

export default useLangStore;
