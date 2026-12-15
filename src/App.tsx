import { useEffect, useRef } from "react";
import { I18nProvider, useI18n } from "./i18n/I18n";
import { PrefsProvider, usePrefs } from "./components/prefs";
import { useReveal } from "./components/useReveal";
import { TabBar, TopBar } from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Services from "./pages/Services";
import About from "./pages/About";
import Contact from "./pages/Contact";

const views = { home: Home, work: Work, services: Services, about: About, contact: Contact };

function Shell() {
  const { t, lang } = useI18n();
  const { page } = usePrefs();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  useReveal(`${page}-${lang}`);

  useEffect(() => {
    document.title = page === "home" ? t.meta.siteTitle : `${t.nav[page]} · Jouliano Adel`;
    // Move focus to the new page for keyboard and screen reader users (not on first load).
    if (first.current) first.current = false;
    else main.current?.focus({ preventScroll: true });
  }, [page, t]);

  const View = views[page];
  return (
    <>
      <button
        type="button"
        onClick={() => main.current?.focus()}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[60] focus:rounded-lg focus:bg-pop focus:px-4 focus:py-2 focus:text-on-pop"
      >
        {t.nav.skip}
      </button>
      <TopBar />
      <main ref={main} tabIndex={-1} className="outline-none">
        <div key={page} className="page-in">
          <View />
        </div>
      </main>
      <Footer />
      <TabBar />
    </>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <PrefsProvider>
        <Shell />
      </PrefsProvider>
    </I18nProvider>
  );
}
