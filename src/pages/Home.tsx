import { ArrowRight, ArrowUpRight, LayoutDashboard, Languages, MapPin, MonitorSmartphone, PenTool } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { delay } from "../lib";
import CodeCard from "../components/CodeCard";
import FleetMock from "../components/FleetMock";
import { projectMeta } from "../data/links";
import Heading from "../components/Heading";
import CtaBand from "../components/CtaBand";
import CvButton from "../components/CvButton";

const serviceIcons = [LayoutDashboard, MonitorSmartphone, Languages, PenTool];
const flip = "rtl:-scale-x-100";

export default function Home() {
  const { t } = useI18n();
  const h = t.home;

  return (
    <>
      <section className="pt-24 pb-16 sm:pt-32 lg:pb-24">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <p className="rise mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm" style={delay(0)}>
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              {h.badge}
            </p>
            <p className="rise mb-3 text-lg text-muted sm:text-xl" style={delay(60)}>
              {h.hello}
            </p>
            <h1 className="font-display text-[2.85rem] leading-[0.98] font-bold tracking-tight sm:text-7xl lg:text-[5.25rem]">
              {h.title.map((line, i) => (
                <span key={i} className={`rise block ${i === 2 ? "text-pop-ink" : ""}`} style={delay(120 + i * 80)}>
                  {line}
                </span>
              ))}
            </h1>
            <p className="rise mt-6 text-sm font-semibold text-accent sm:text-base" style={delay(380)}>
              {h.role}
            </p>
            <p className="rise mt-3 max-w-xl text-base leading-relaxed text-muted sm:text-lg" style={delay(440)}>
              {h.intro}
            </p>
            <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={delay(500)}>
              <a href="#work" className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-text px-7 font-semibold text-bg transition hover:opacity-90">
                {h.primary}
                <ArrowRight className={`size-4 transition group-hover:translate-x-0.5 ${flip}`} />
              </a>
              <a href="#contact" className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-line px-7 font-semibold transition hover:border-text">
                {h.secondary}
              </a>
              <CvButton className="border-transparent sm:px-4 text-muted hover:text-text" />
            </div>
            <p className="rise mt-8 inline-flex items-center gap-1.5 text-sm text-muted" style={delay(560)}>
              <MapPin className="size-4" /> {h.location}
            </p>
          </div>
          <div className="rise mx-auto w-full max-w-xl" style={delay(250)}>
            <CodeCard />
          </div>
        </div>
      </section>

      <section className="wrap">
        <div className="reveal flex flex-col gap-2 rounded-2xl border border-line px-5 py-4 sm:flex-row sm:items-center sm:gap-4">
          <span className="w-fit rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">{h.nowLabel}</span>
          <p className="font-medium">{h.now}</p>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {h.stats.map((s, i) => (
            <div key={i} className="reveal tile p-5 sm:p-7" style={delay(i * 70)}>
              <p className="font-display text-3xl font-bold tracking-tight sm:text-5xl" dir="ltr">
                {s.value}
              </p>
              <p className="mt-2 text-sm leading-snug text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="wrap">
          <Heading eyebrow={h.servicesEyebrow} title={h.servicesTitle} intro={h.servicesIntro} />
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {h.services.map((s, i) => {
              const Icon = serviceIcons[i];
              return (
                <article key={i} className="reveal group tile p-6 transition duration-300 hover:-translate-y-1 hover:border-accent sm:p-8" style={delay((i % 2) * 70)}>
                  <span className="grid size-12 place-items-center rounded-2xl bg-accent text-white transition group-hover:rotate-6">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-8 font-display text-2xl font-bold tracking-tight">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                </article>
              );
            })}
          </div>
          <a href="#services" className="reveal group mt-6 inline-flex items-center gap-2 font-semibold text-accent">
            {h.servicesCta}
            <ArrowRight className={`size-4 transition group-hover:translate-x-0.5 ${flip}`} />
          </a>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="wrap">
          <a href="#work" className="reveal group grid overflow-hidden rounded-[2rem] bg-accent text-white lg:grid-cols-2">
            <div className="flex flex-col p-7 sm:p-12">
              <p className="w-fit rounded-full bg-pop px-3 py-1 text-sm font-semibold text-on-pop">{h.featuredEyebrow}</p>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl">{h.featuredTitle}</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-white/80">{h.featuredText}</p>
              <span className="mt-8 inline-flex h-12 w-fit items-center gap-2 rounded-full bg-white px-6 font-semibold text-[#0a0a0f] lg:mt-auto">
                {h.featuredCta}
                <ArrowUpRight className={`size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${flip}`} />
              </span>
            </div>
            <div className="p-5 pt-0 sm:p-10 lg:ps-0">
              <div className="transition duration-500 group-hover:-rotate-1 group-hover:scale-[1.02]">
                {projectMeta.suitefleet.shots?.[0] ? (
                  <img
                    src={projectMeta.suitefleet.shots[0]}
                    alt={t.work.suitefleet.shots[0]}
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full rounded-2xl border border-white/20 shadow-2xl"
                  />
                ) : (
                  <FleetMock />
                )}
              </div>
            </div>
          </a>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
