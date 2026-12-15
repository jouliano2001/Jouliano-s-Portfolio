import { useI18n } from "../i18n/I18n";
import { cvUrl, email, socials } from "../data/links";
import { href, pages } from "../lib";
import SocialIcon from "./SocialIcon";
import { LangSwitch, ThemeSwitch } from "./Switches";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-line pb-24 md:pb-0">
      <div className="wrap grid gap-10 py-12 sm:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-4xl font-bold tracking-tight" dir="ltr">
            Jouliano<span className="text-pop-ink">.</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{t.footer.tagline}</p>
          <div className="mt-5 flex items-center gap-2">
            <ThemeSwitch />
            <LangSwitch />
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="grid gap-2.5 text-sm">
            {pages.map((p) => (
              <li key={p}>
                <a href={href(p)} className="text-muted transition hover:text-text">
                  {t.nav[p]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="grid h-fit gap-2.5 text-sm">
          {socials.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-muted transition hover:text-text">
                <SocialIcon name={s.name} className="size-4" /> {s.name}
              </a>
            </li>
          ))}
          <li>
            <a href={cvUrl} download="Jouliano-Adel-CV.pdf" className="text-muted transition hover:text-text">
              {t.nav.cv}
            </a>
          </li>
          <li>
            <a href={`mailto:${email}`} className="text-muted transition hover:text-text" dir="ltr">
              {email}
            </a>
          </li>
        </ul>
      </div>
      <div className="wrap flex flex-col gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} Jouliano Adel. {t.footer.rights}
        </p>
        <p>{t.footer.built}</p>
      </div>
    </footer>
  );
}
