import { Monitor, Moon, Sun } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { usePrefs, type ThemePref } from "./prefs";

export function ThemeSwitch({ className = "" }: { className?: string }) {
  const { t } = useI18n();
  const { theme, setTheme } = usePrefs();
  const opts: { id: ThemePref; Icon: typeof Sun; label: string }[] = [
    { id: "light", Icon: Sun, label: t.nav.theme.light },
    { id: "dark", Icon: Moon, label: t.nav.theme.dark },
    { id: "system", Icon: Monitor, label: t.nav.theme.system },
  ];
  return (
    <div role="radiogroup" aria-label={t.nav.theme.label} className={`inline-flex rounded-full border border-line p-0.5 ${className}`}>
      {opts.map(({ id, Icon, label }) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={theme === id}
          aria-label={label}
          title={label}
          onClick={() => setTheme(id)}
          className={`grid size-7 place-items-center rounded-full transition ${
            theme === id ? "bg-text text-bg" : "text-muted hover:text-text"
          }`}
        >
          <Icon className="size-3.5" />
        </button>
      ))}
    </div>
  );
}

export function LangSwitch({ className = "" }: { className?: string }) {
  const { t, toggle } = useI18n();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.meta.switchAria}
      title={t.meta.switchAria}
      className={`grid size-8 place-items-center rounded-full border border-line text-xs font-bold transition hover:border-text ${className}`}
      lang={t.meta.lang === "en" ? "ar" : "en"}
    >
      {t.meta.switchShort}
    </button>
  );
}
