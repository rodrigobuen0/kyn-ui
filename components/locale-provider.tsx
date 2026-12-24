"use client";

import * as React from "react";

export type KynLocale = "en" | "pt-BR" | "es" | "fr" | "de" | "ja" | "zh";

interface LocaleContextValue {
  locale: KynLocale;
  setLocale: (locale: KynLocale) => void;
}

const LocaleContext = React.createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
});

const VALID_LOCALES: KynLocale[] = ["en", "pt-BR", "es", "fr", "de", "ja", "zh"];

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<KynLocale>("en");

  React.useEffect(() => {
    const stored = window.localStorage.getItem("kyn-locale") as KynLocale | null;
    if (stored && VALID_LOCALES.includes(stored)) {
      setLocaleState(stored);
    }
  }, []);

  const setLocale = React.useCallback((next: KynLocale) => {
    setLocaleState(next);
    window.localStorage.setItem("kyn-locale", next);
  }, []);

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return React.useContext(LocaleContext);
}
