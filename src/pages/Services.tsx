import { ArrowRight, Check, Clock } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { delay } from "../lib";
import Heading from "../components/Heading";
import CtaBand from "../components/CtaBand";

export default function Services() {
  const { t } = useI18n();
  const s = t.services;
  const h = t.home;

  return (
    <>
      <section className="pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="wrap">
          <Heading as="h1" eyebrow={s.eyebrow} title={s.title} intro={s.intro} />

          <div className="grid gap-4 lg:grid-cols-3">
            {s.plans.map((p, i) => {
              const hot = i === 1;
              return (
                <article
                  key={i}
                  className={`reveal relative flex flex-col rounded-[2rem] border p-7 sm:p-8 ${
                    hot ? "border-transparent bg-accent text-white lg:-translate-y-3" : "border-line bg-surface"
                  }`}
                  style={delay(i * 80)}
                >
                  {hot && (
                    <span className="absolute -top-3 start-7 rounded-full bg-pop px-3 py-1 text-xs font-bold text-on-pop">{s.popular}</span>
                  )}
                  <h2 className="font-display text-2xl font-bold">{p.name}</h2>
                  <p className={`mt-2 text-sm leading-relaxed ${hot ? "text-white/80" : "text-muted"}`}>{p.text}</p>
                  <p className={`mt-8 text-sm ${hot ? "text-white/70" : "text-muted"}`}>{s.from}</p>
                  <p className="font-display text-5xl font-bold tracking-tight" dir="ltr">
                    {p.price}
                  </p>
                  <p className={`mt-3 inline-flex items-center gap-1.5 text-sm ${hot ? "text-white/80" : "text-muted"}`}>
                    <Clock className="size-4" /> {p.time}
                  </p>
                  <ul className="mt-8 mb-8 grid gap-3 border-t border-current/15 pt-8 text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <span className={`grid size-5 shrink-0 place-items-center rounded-full ${hot ? "bg-pop text-on-pop" : "bg-accent text-white"}`}>
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={`mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-full font-semibold transition ${
                      hot ? "bg-pop text-on-pop hover:brightness-95" : "bg-text text-bg hover:opacity-90"
                    }`}
                  >
                    {s.choose}
                  </a>
                </article>
              );
            })}
          </div>

          <div className="reveal mt-4 flex flex-col gap-6 rounded-[2rem] border border-line p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold">{s.hourlyTitle}</h2>
              <p className="mt-2 max-w-xl text-muted">{s.hourlyText}</p>
            </div>
            <p className="shrink-0 font-display text-4xl font-bold">
              <span dir="ltr">{s.hourlyPrice}</span>
              <span className="ms-1 text-base font-medium text-muted">{s.perHour}</span>
            </p>
          </div>
          <p className="reveal mt-4 text-sm text-muted">{s.currency}</p>

          <h2 className="reveal mt-20 mb-8 font-display text-3xl font-bold tracking-tight sm:text-4xl">{s.addonsTitle}</h2>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {s.addons.map((a, i) => (
              <div key={i} className="reveal tile p-6" style={delay((i % 2) * 60)}>
                <h3 className="font-semibold">{a.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{a.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-20">
            <Heading eyebrow={h.processEyebrow} title={h.processTitle} />
            <ol className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {h.process.map((p, i) => (
                <li key={i} className="reveal tile relative p-6 sm:p-7" style={delay(i * 70)}>
                  <span className="grid size-10 place-items-center rounded-full bg-pop font-display font-bold text-on-pop">{i + 1}</span>
                  <h3 className="mt-6 font-display text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
                  {i < 3 && <ArrowRight className="absolute top-8 end-6 hidden size-5 text-muted lg:block rtl:-scale-x-100" aria-hidden />}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
