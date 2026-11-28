import React, { createContext, useContext, useEffect, useMemo } from "react";
import { APP_CONFIG } from "../config/appConfig";
import {
  getLanguageMeta,
  LanguageCode,
  LanguageMeta,
  TRANSLATIONS,
  TranslationStrings,
} from "./translations";

interface I18nContextValue {
  language: LanguageCode;
  meta: LanguageMeta;
  t: TranslationStrings;
  setLanguage: (lang: LanguageCode) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider: React.FC<{
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  children: React.ReactNode;
}> = ({ language, setLanguage, children }) => {
  const meta = useMemo(() => getLanguageMeta(language), [language]);
  const t = TRANSLATIONS[language] ?? TRANSLATIONS.en;

  useEffect(() => {
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
    document.title = `${APP_CONFIG.brandName} — ${t.tagline}`;

    const canonicalHref = `${window.location.origin}${window.location.pathname}`;
    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.rel = "canonical";
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = canonicalHref;

    let ogUrlEl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlEl) {
      ogUrlEl = document.createElement("meta");
      ogUrlEl.setAttribute("property", "og:url");
      document.head.appendChild(ogUrlEl);
    }
    ogUrlEl.content = canonicalHref;

    const ogLocaleEl = document.querySelector<HTMLMetaElement>('meta[property="og:locale"]');
    if (ogLocaleEl) {
      ogLocaleEl.content = meta.locale.replace("-", "_");
    }
  }, [meta, t.tagline]);

  const value = useMemo(
    () => ({ language, meta, t, setLanguage }),
    [language, meta, t, setLanguage]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return ctx;
}
