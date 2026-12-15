import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type ThemePref = "system" | "light" | "dark";
import { pages, type Page } from "../lib";

const read = (k: string) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const write = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* storage unavailable */
  }
};

const pageFromHash = (): Page => {
  const h = location.hash.slice(1);
  return (pages as readonly string[]).includes(h) ? (h as Page) : "home";
};

type Ctx = { theme: ThemePref; setTheme: (t: ThemePref) => void; page: Page };
const PrefsCtx = createContext<Ctx>({ theme: "system", setTheme: () => {}, page: "home" });

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemePref>(() => (read("theme") as ThemePref) || "system");
  const [page, setPage] = useState<Page>(pageFromHash);

  // Theme: resolve "system" live from the OS setting.
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && mq.matches);
      document.documentElement.dataset.mode = dark ? "dark" : "light";
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0a0a0f" : "#ffffff");
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);

  // Pages: the URL hash picks the page; switching jumps to the top instantly, no scroll animation.
  useEffect(() => {
    const onHash = () => {
      setPage(pageFromHash());
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const setTheme = useCallback((t: ThemePref) => {
    setThemeState(t);
    write("theme", t);
  }, []);

  return <PrefsCtx.Provider value={{ theme, setTheme, page }}>{children}</PrefsCtx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const usePrefs = () => useContext(PrefsCtx);
