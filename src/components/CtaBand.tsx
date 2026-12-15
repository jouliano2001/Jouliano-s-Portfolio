import { ArrowRight } from "lucide-react";
import { useI18n } from "../i18n/I18n";

export default function CtaBand() {
  const { t } = useI18n();
  return (
    <section className="pb-20 sm:pb-28">
      <div className="wrap">
        <div className="reveal flex flex-col items-start gap-6 rounded-[2rem] bg-pop p-8 text-on-pop sm:p-12 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-3xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">{t.home.ctaTitle}</h2>
            <p className="mt-3 text-lg opacity-75">{t.home.ctaText}</p>
          </div>
          <a href="#contact" className="group inline-flex h-13 shrink-0 items-center gap-2 rounded-full bg-[#0a0a0f] px-7 font-semibold text-white transition hover:bg-accent">
            {t.home.ctaButton}
            <ArrowRight className="size-4 transition group-hover:translate-x-0.5 rtl:-scale-x-100" />
          </a>
        </div>
      </div>
    </section>
  );
}
