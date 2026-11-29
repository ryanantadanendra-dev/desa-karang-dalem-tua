"use client";

import { createContext, useCallback, useContext } from "react";
import {
  dictionaries,
  Dictionary,
  Locale,
  localePath,
  stripLocale,
} from "@/lib/i18n";

type LanguageContextValue = {
  locale: Locale;
  t: Dictionary;
  setLocale: (locale: Locale) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale; // dibaca server dari URL (header x-locale), lewat getLocale() di layout
  children: React.ReactNode;
}) {
  const locale = initialLocale;

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;

      // Pindah ke URL bahasa lain di halaman yang sama (/tradisi <-> /en/tradisi).
      // Memakai muat ulang penuh supaya layout dan metadata dirender ulang oleh server.
      const { pathname, search, hash } = window.location;
      window.location.assign(
        localePath(next, stripLocale(pathname)) + search + hash,
      );
    },
    [locale],
  );

  return (
    <LanguageContext.Provider
      value={{ locale, t: dictionaries[locale], setLocale }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

// Dipakai di client component
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx)
    throw new Error("useLanguage harus dipakai di dalam <LanguageProvider>");
  return ctx;
}
