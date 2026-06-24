"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore
} from "react";
import {
  translationEngine,
  type Language
} from "@/lib/translation-engine";

type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  pending: boolean;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(
    translationEngine.subscribe,
    translationEngine.getSnapshot,
    translationEngine.getServerSnapshot
  );

  // Apply any saved preference once the client has mounted.
  useEffect(() => {
    translationEngine.init();
  }, []);

  const value: LanguageContextValue = {
    lang: snapshot.lang,
    pending: snapshot.pending,
    setLang: (lang) => translationEngine.setLanguage(lang),
    toggleLang: () =>
      translationEngine.setLanguage(snapshot.lang === "en" ? "pa" : "en")
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
