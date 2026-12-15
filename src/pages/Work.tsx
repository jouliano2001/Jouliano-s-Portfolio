import { ArrowUpRight, Hammer } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { delay } from "../lib";
import { projectMeta, socials } from "../data/links";
import FleetMock from "../components/FleetMock";
import Heading from "../components/Heading";
import SocialIcon from "../components/SocialIcon";
import CtaBand from "../components/CtaBand";

export default function Work() {
  const { t } = useI18n();
  const w = t.work;
  const sf = w.suitefleet;
  const meta = projectMeta.suitefleet;

  return (
    <>
      <section className="pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="wrap">
          <Heading as="h1" eyebrow={w.eyebrow} title={w.title} intro={w.intro} />

          <article className="reveal overflow-hidden rounded-[2rem] border border-line">
            <div className="bg-accent p-5 sm:p-12">
              {meta.shots?.length ? (
                <figure>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {meta.shots.map((src, i) => (
                      <a
                        key={src}
                        href={src}
                        target="_blank"
                        rel="noreferrer"
                        className={`group/shot block ${i === 0 ? "sm:col-span-2" : ""}`}
                      >
                        <img
                          src={src}
                          alt={`${sf.name}: ${sf.shots[i] ?? ""}`}
                          width={1440}
                          height={900}
                          loading={i === 0 ? "eager" : "lazy"}
                          decoding="async"
                          className="h-auto w-full rounded-2xl border border-white/20 shadow-2xl transition duration-300 group-hover/shot:-translate-y-1"
                        />
                        <span className="mt-2 block text-sm font-medium text-white/85">{sf.shots[i]}</span>
                      </a>
                    ))}
                  </div>
                  <figcaption className="mt-4 text-xs text-white/60">{sf.shotsNote}</figcaption>
                </figure>
              ) : (
                <div className="mx-auto max-w-3xl">
                  <FleetMock />
                </div>
              )}
            </div>
            <div className="p-6 sm:p-12">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-sm font-semibold text-accent">{sf.kind}</p>
                  <h2 className="mt-2 font-display text-5xl font-bold tracking-tight sm:text-6xl">{sf.name}</h2>
                </div>
                <a
                  href={meta.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-fit items-center gap-2 rounded-full bg-text px-6 font-semibold text-bg transition hover:opacity-90"
                >
                  {w.visit} <ArrowUpRight className="size-4 rtl:-scale-x-100" />
                </a>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
                {sf.meta.map((m) => (
                  <div key={m.label} className="bg-bg p-4 sm:p-5">
                    <dt className="text-xs text-muted">{m.label}</dt>
                    <dd className="mt-1 font-semibold">{m.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                <div>
                  <p className="text-lg leading-relaxed">{sf.summary}</p>
                  <h3 className="mt-10 font-display text-2xl font-bold">{sf.roleTitle}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{sf.roleText}</p>
                  <h3 className="mt-10 font-display text-2xl font-bold">{sf.stackTitle}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {meta.stack.map((s) => (
                      <li key={s} className="rounded-xl bg-surface-2 px-3 py-1.5 text-sm font-medium">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold">{sf.highlightsTitle}</h3>
                  <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {sf.highlights.map((hl, i) => (
                      <li key={i} className="reveal tile p-5" style={delay((i % 2) * 60)}>
                        <span className="font-display text-sm font-bold text-pop-ink">{String(i + 1).padStart(2, "0")}</span>
                        <h4 className="mt-2 font-semibold">{hl.title}</h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted">{hl.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>

          <article className="reveal mt-4 grid items-center gap-6 rounded-[2rem] border-2 border-dashed border-line p-6 sm:grid-cols-[auto_1fr_auto] sm:p-10">
            <span className="grid size-16 place-items-center rounded-2xl bg-pop text-on-pop">
              <Hammer className="size-7" />
            </span>
            <div>
              <p className="text-sm font-semibold text-accent">{w.next.kind}</p>
              <h2 className="mt-1 font-display text-2xl font-bold sm:text-3xl">{w.next.name}</h2>
              <p className="mt-2 max-w-2xl text-muted">{w.next.summary}</p>
            </div>
            <span className="w-fit rounded-full border border-line px-4 py-1.5 text-sm font-semibold">{w.next.status}</span>
          </article>

          <div className="reveal mt-10 text-center">
            <a
              href={socials[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition hover:border-text"
            >
              <SocialIcon name="GitHub" className="size-4" /> {w.github}
            </a>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
