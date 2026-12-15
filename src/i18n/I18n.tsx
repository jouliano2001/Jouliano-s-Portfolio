import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { en, type Dict } from "./en";
import { ar } from "./ar";

type Lang = "en" | "ar";
const dicts: Record<Lang, Dict> = { en, ar };
const KEY = "lang";

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "en" || saved === "ar") return saved;
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.startsWith("ar") ? "ar" : "en";
}

const Ctx = createContext<{ t: Dict; lang: Lang; toggle: () => void }>({ t: en, lang: "en", toggle: () => {} });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = dicts[lang];

  useEffect(() => {
    document.documentElement.lang = t.meta.lang;
    document.documentElement.dir = t.meta.dir;
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang, t]);

  return <Ctx.Provider value={{ t, lang, toggle: () => setLang((l) => (l === "en" ? "ar" : "en")) }}>{children}</Ctx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useI18n = () => useContext(Ctx);
