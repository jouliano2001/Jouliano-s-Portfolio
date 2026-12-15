import { Gauge, GraduationCap, Languages, Accessibility, PenTool, Wrench } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { delay } from "../lib";
import Heading from "../components/Heading";
import CtaBand from "../components/CtaBand";
import CvButton from "../components/CvButton";

const pIcons = [Wrench, PenTool, Gauge, Accessibility];

export default function About() {
  const { t } = useI18n();
  const a = t.about;
  const all = a.skills.flatMap((g) => g.items);

  return (
    <>
      <section className="pt-28 sm:pt-36">
        <div className="wrap">
          <Heading as="h1" eyebrow={a.eyebrow} title={a.title} />
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div className="grid gap-5 text-lg leading-relaxed">
              {a.story.map((p, i) => (
                <p key={i} className={`reveal ${i === 0 ? "" : "text-muted"}`} style={delay(i * 60)}>
                  {p}
                </p>
              ))}
            </div>
            <aside className="reveal tile h-fit p-6 sm:p-7">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                <Languages className="size-5 text-accent" /> {a.languagesTitle}
              </h2>
              <ul className="mt-4 grid gap-2">
                {a.languages.map((l) => (
                  <li key={l.name} className="flex items-center justify-between rounded-xl bg-surface-2 px-4 py-3">
                    <span className="font-semibold">{l.name}</span>
                    <span className="text-sm text-muted">{l.level}</span>
                  </li>
                ))}
              </ul>
              <CvButton className="mt-5 w-full bg-text text-bg hover:opacity-90" />
            </aside>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="wrap">
          <h2 className="reveal mb-8 font-display text-3xl font-bold tracking-tight sm:text-4xl">{a.principlesTitle}</h2>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {a.principles.map((c, i) => {
              const Icon = pIcons[i];
              const tone = i === 0 ? "bg-accent text-white border-transparent" : i === 2 ? "bg-pop text-on-pop border-transparent" : "bg-surface";
              const sub = i === 0 ? "text-white/80" : i === 2 ? "opacity-75" : "text-muted";
              return (
                <article key={i} className={`reveal flex min-h-48 flex-col justify-between rounded-[1.75rem] border border-line p-6 transition duration-300 hover:-translate-y-1 ${tone}`} style={delay(i * 70)}>
                  <Icon className="size-7" />
                  <div>
                    <h3 className="mt-6 font-display text-xl font-bold">{c.title}</h3>
                    <p className={`mt-2 text-sm leading-relaxed ${sub}`}>{c.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="overflow-hidden pb-20 sm:pb-28">
        <div className="wrap">
          <h2 className="reveal mb-8 font-display text-3xl font-bold tracking-tight sm:text-4xl">{a.skillsTitle}</h2>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {a.skills.map((g, i) => (
              <div key={i} className="reveal tile p-6 sm:p-8" style={delay((i % 2) * 70)}>
                <h3 className="font-display text-xl font-bold">{g.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-xl bg-surface-2 px-3.5 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:bg-accent hover:text-white">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 -ms-[5%] w-[110%] -rotate-2 overflow-hidden bg-pop py-4 text-on-pop" aria-hidden>
          <div className="marquee flex w-max gap-8 font-display text-2xl font-bold sm:text-4xl">
            {[...all, ...all].map((s, i) => (
              <span key={i} className="flex items-center gap-8 whitespace-nowrap">
                {s} <span className="text-accent">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="wrap">
          <h2 className="reveal mb-8 font-display text-3xl font-bold tracking-tight sm:text-4xl">{a.experienceTitle}</h2>
          <div className="grid gap-3 sm:gap-4">
            {a.jobs.map((j, i) => (
              <article key={i} className="reveal tile grid gap-6 p-6 sm:p-10 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <p className="text-sm text-muted">{j.period}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">{j.role}</h3>
                  <p className="mt-1 font-semibold text-pop-ink">
                    {j.company}
                    {j.place && <span className="font-normal text-muted"> · {j.place}</span>}
                  </p>
                </div>
                <ul className="grid gap-3">
                  {j.points.map((p, k) => (
                    <li key={k} className="flex gap-3 leading-relaxed text-muted">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <h2 className="reveal mt-20 mb-8 font-display text-3xl font-bold tracking-tight sm:text-4xl">{a.educationTitle}</h2>
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {a.education.map((e, i) => (
              <article key={i} className="reveal tile p-6" style={delay(i * 70)}>
                <GraduationCap className="size-6 text-accent" />
                <h3 className="mt-6 font-display text-lg leading-snug font-bold">{e.title}</h3>
                <p className="mt-2 text-sm text-muted">
                  {e.org} · {e.period}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
