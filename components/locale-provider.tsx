"use client";

import * as React from "react";

export type KynLocale = "en" | "pt-BR" | "es";

interface LocaleContextValue {
  locale: KynLocale;
  setLocale: (locale: KynLocale) => void;
}

const LocaleContext = React.createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<KynLocale>("en");

  React.useEffect(() => {
    const stored = window.localStorage.getItem("kyn-locale");
    if (stored === "en" || stored === "pt-BR" || stored === "es") {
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
