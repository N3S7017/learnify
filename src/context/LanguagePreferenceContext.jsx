import { storage } from "../pages/account/storage.js";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const PreferenceContext = createContext(null);
const STORAGE_KEY = "learnify-preferred-language";

export function LanguagePreferenceProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return storage.getItem(STORAGE_KEY) === "arabic" ? "arabic" : "english";
    } catch {
      return "english";
    }
  });

  useEffect(() => {
    try {
      storage.setItem(STORAGE_KEY, language);
    } catch {
      // The selection still works for this session if storage is unavailable.
    }
    document.documentElement.lang = language === "arabic" ? "ar" : language;
    document.documentElement.dir = language === "arabic" ? "rtl" : "ltr";
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage }), [language]);
  return <PreferenceContext.Provider value={value}>{children}</PreferenceContext.Provider>;
}

export function useLanguagePreference() {
  const context = useContext(PreferenceContext);
  if (!context) throw new Error("useLanguagePreference must be used inside its provider");
  return context;
}
