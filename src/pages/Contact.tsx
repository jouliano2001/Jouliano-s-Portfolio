import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Clock, Copy, Mail, Sparkles } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { email, socials } from "../data/links";
import Heading from "../components/Heading";
import SocialIcon from "../components/SocialIcon";

type Status = { ok: boolean; text: string } | null;

const field =
  "w-full rounded-2xl border border-line bg-surface px-4 py-3.5 text-base text-text placeholder:text-muted outline-none transition focus:border-accent focus:bg-bg";

export default function Contact() {
  const { t } = useI18n();
  const c = t.contact;
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [type, setType] = useState(0);
  const [status, setStatus] = useState<Status>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the address is visible to copy by hand */
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return setStatus({ ok: false, text: c.errEmpty });
    if (!/\S+@\S+\.\S+/.test(form.email)) return setStatus({ ok: false, text: c.errEmail });

    const kind = c.types[type];
    const env = import.meta.env;
    const [sid, tid, key] = [env.VITE_APP_EMAILJS_SERVICE_ID, env.VITE_APP_EMAILJS_TEMPLATE_ID, env.VITE_APP_EMAILJS_PUBLIC_KEY];

    if (!sid || !tid || !key) {
      const subject = encodeURIComponent(`${c.mailSubject} ${form.name} · ${kind}`);
      const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      return;
    }

    setLoading(true);
    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(
        sid,
        tid,
        { from_name: form.name, to_name: "Jouliano Adel", from_email: form.email, to_email: email, message: `[${kind}]\n\n${form.message}` },
        key,
      );
      setForm({ name: "", email: "", message: "" });
      setStatus({ ok: true, text: c.ok });
    } catch {
      setStatus({ ok: false, text: c.errSend });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="wrap">
        <Heading as="h1" eyebrow={c.eyebrow} title={c.title} intro={c.body} />

        {/* On phones the left column dissolves (display: contents) so the form can sit right under the email card. */}
        <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="contents lg:grid lg:h-fit lg:min-w-0 lg:gap-4">
            <div className="reveal tile order-1 min-w-0 p-5 sm:p-6 lg:order-none">
              <p className="flex items-center gap-2 text-sm text-muted">
                <Mail className="size-4" /> {c.email}
              </p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a href={`mailto:${email}`} className="min-w-0 truncate font-display text-base font-bold hover:text-accent min-[400px]:text-lg sm:text-xl" dir="ltr">
                  {email}
                </a>
                <button
                  type="button"
                  onClick={copy}
                  aria-label={copied ? c.copied : c.copy}
                  className="inline-flex size-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-line text-sm font-semibold transition hover:border-text min-[400px]:w-auto min-[400px]:px-3"
                >
                  {copied ? <Check className="size-4 text-emerald-500" /> : <Copy className="size-4" />}
                  <span className="hidden min-[400px]:inline">{copied ? c.copied : c.copy}</span>
                </button>
              </div>
            </div>

            <div className="reveal order-3 grid min-w-0 grid-cols-2 gap-3 sm:gap-4 lg:order-none">
              <div className="tile min-w-0 p-4 sm:p-5">
                <Sparkles className="size-5 text-accent" />
                <p className="mt-4 text-xs text-muted">{c.availability}</p>
                <p className="mt-0.5 text-sm font-semibold sm:text-base">{c.availabilityValue}</p>
              </div>
              <div className="tile min-w-0 p-4 sm:p-5">
                <Clock className="size-5 text-accent" />
                <p className="mt-4 text-xs text-muted">{c.response}</p>
                <p className="mt-0.5 text-sm font-semibold sm:text-base">{c.responseValue}</p>
              </div>
            </div>

            <div className="reveal order-4 grid min-w-0 grid-cols-1 gap-3 min-[360px]:grid-cols-2 lg:order-none">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tile flex min-w-0 items-center justify-between gap-2 p-4 font-semibold transition hover:border-accent sm:p-5"
                >
                  <span className="inline-flex min-w-0 items-center gap-2">
                    <SocialIcon name={s.name} className="size-5 shrink-0" /> <span className="truncate">{s.name}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted rtl:-scale-x-100" />
                </a>
              ))}
            </div>

            <div className="reveal order-5 min-w-0 rounded-[1.75rem] bg-accent p-5 text-white sm:p-6 lg:order-none">
              <h2 className="font-display text-xl font-bold">{c.stepsTitle}</h2>
              <ol className="mt-4 grid gap-3">
                {c.steps.map((s, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-white/85">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-pop text-xs font-bold text-on-pop">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <form onSubmit={submit} noValidate className="reveal tile order-2 grid h-fit min-w-0 gap-5 p-5 sm:p-8 lg:order-none">
            <fieldset>
              <legend className="mb-3 text-sm font-semibold">{c.type}</legend>
              <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {c.types.map((label, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-pressed={type === i}
                    onClick={() => setType(i)}
                    className={`rounded-full border px-3 py-2.5 text-sm font-medium transition sm:px-4 sm:py-2 ${
                      type === i ? "border-transparent bg-text text-bg" : "border-line hover:border-text"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold">
                {c.name}
                <input className={field} name="name" autoComplete="name" placeholder={c.namePh} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>
              <label className="grid gap-2 text-sm font-semibold">
                {c.emailLabel}
                <input
                  className={field}
                  type="email"
                  dir="ltr"
                  name="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder={c.emailPh}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-semibold">
              {c.message}
              <textarea
                className={`${field} min-h-44 resize-y`}
                name="message"
                placeholder={c.messagePh}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-pop sm:w-auto sm:justify-self-start px-7 font-semibold text-on-pop transition hover:brightness-95 disabled:opacity-60"
            >
              {loading ? c.sending : c.send}
              <ArrowUpRight className="size-4 rtl:-scale-x-100" />
            </button>
            {status && (
              <p role="status" aria-live="polite" className={`text-sm font-medium ${status.ok ? "text-emerald-500" : "text-rose-500"}`}>
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
