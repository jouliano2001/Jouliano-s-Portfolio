import { useEffect, useState } from "react";
import { Briefcase, Home, Mail, Tag, User } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { usePrefs } from "./prefs";
import { href, pages } from "../lib";
import { LangSwitch, ThemeSwitch } from "./Switches";

const icons = { home: Home, work: Briefcase, services: Tag, about: User, contact: Mail };

export function TopBar() {
  const { t } = useI18n();
  const { page } = usePrefs();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "border-line bg-bg/80 backdrop-blur-xl" : "border-transparent"
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between gap-3" aria-label="Main">
        <a href="#home" className="flex items-center gap-2.5" aria-label="Jouliano Adel">
          <span className="grid size-9 place-items-center rounded-xl bg-accent font-display text-sm font-bold text-white" dir="ltr">
            JA
          </span>
          <span className="hidden font-display font-bold tracking-tight lg:inline" dir="ltr">
            Jouliano Adel
          </span>
        </a>

        <ul className="absolute start-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-line bg-surface/70 p-1 backdrop-blur md:flex rtl:translate-x-1/2">
          {pages.map((p) => (
            <li key={p}>
              <a
                href={href(p)}
                aria-current={page === p ? "page" : undefined}
                className={`block rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  page === p ? "bg-text text-bg" : "text-muted hover:text-text"
                }`}
              >
                {t.nav[p]}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeSwitch />
          <LangSwitch />
          <a
            href="#contact"
            className="hidden h-9 items-center rounded-full bg-pop px-4 text-sm font-semibold text-on-pop transition hover:brightness-95 lg:inline-flex"
          >
            {t.nav.hire}
          </a>
        </div>
      </nav>
    </header>
  );
}

/** App-style tab bar on phones. */
export function TabBar() {
  const { t } = useI18n();
  const { page } = usePrefs();
  return (
    <nav
      aria-label="Pages"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
    >
      <ul className="grid grid-cols-5">
        {pages.map((p) => {
          const Icon = icons[p];
          const on = page === p;
          return (
            <li key={p}>
              <a
                href={href(p)}
                aria-current={on ? "page" : undefined}
                className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition ${on ? "text-text" : "text-muted"}`}
              >
                <span className={`grid h-7 w-12 place-items-center rounded-full transition ${on ? "bg-pop text-on-pop" : ""}`}>
                  <Icon className="size-[18px]" strokeWidth={on ? 2.4 : 2} />
                </span>
                {t.nav[p]}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
