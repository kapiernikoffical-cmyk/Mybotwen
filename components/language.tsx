"use client";

import React from "react";
import { copy, type Lang } from "@/lib/copy";
import { cn } from "@/lib/utils";

interface LanguageValue {
  lang: Lang;
  toggle: () => void;
  t: (typeof copy)[Lang];
}

const LanguageContext = React.createContext<LanguageValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = React.useState<Lang>("en");

  React.useEffect(() => {
    const saved = window.localStorage.getItem("silverxm-lang");
    if (saved === "my" || saved === "en") setLang(saved);
  }, []);

  React.useEffect(() => {
    document.documentElement.lang = lang === "my" ? "my" : "en";
    window.localStorage.setItem("silverxm-lang", lang);
  }, [lang]);

  const value = React.useMemo<LanguageValue>(
    () => ({
      lang,
      toggle: () => setLang((current) => (current === "en" ? "my" : "en")),
      t: copy[lang],
    }),
    [lang],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = React.useContext(LanguageContext);
  if (!value) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return value;
}

export function LanguageButton({ className }: { className?: string }) {
  const { lang, toggle, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={lang === "my"}
      className={cn(
        "fixed top-4 right-4 z-50 rounded-full border border-border bg-background/80 px-4 py-2 text-sm font-semibold text-foreground shadow-lg backdrop-blur-lg",
        lang === "en" && "mm",
        className,
      )}
    >
      {t.langButton}
    </button>
  );
}
