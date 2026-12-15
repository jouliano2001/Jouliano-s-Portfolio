import { Sparkles } from "lucide-react";
import { useI18n } from "../i18n/I18n";

const K = ({ c }: { c: string }) => <span className="text-[#c3b5ff]">{c}</span>;
const S = ({ c }: { c: string }) => <span className="text-[#c8ff4d]">{c}</span>;
const P = ({ c }: { c: string }) => <span className="text-[#8bd5ff]">{c}</span>;

/** Hero visual: a code window plus a live language toggle. */
export default function CodeCard() {
  const { lang, toggle } = useI18n();
  return (
    <div className="relative">
      <div dir="ltr" className="overflow-hidden rounded-3xl border border-white/10 bg-[#0f0f17] text-[13px] leading-6 text-white/90 shadow-2xl shadow-black/30 sm:text-sm sm:leading-7">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ms-3 rounded-md bg-white/10 px-2 py-0.5 text-xs text-white/70">jouliano.ts</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono sm:p-6">
          <code>
            <K c="const" /> <P c="jouliano" /> = {"{"}
            {"\n"}  role: <S c='"Front-End Engineer"' />,
            {"\n"}  stack: [<S c='"React"' />, <S c='"TypeScript"' />],
            {"\n"}  languages: [<S c='"en"' />, <S c='"ar"' />],
            {"\n"}  loves: <S c='"turning tasks into apps"' />,
            {"\n"}  available: <K c="true" />,
            {"\n"}
            {"}"};<span className="caret ms-0.5 inline-block h-4 w-2 translate-y-0.5 bg-[#c8ff4d]" />
          </code>
        </pre>
      </div>

      <button
        type="button"
        onClick={toggle}
        className="float absolute -bottom-6 end-4 flex items-center gap-3 rounded-2xl border border-line bg-surface p-2 ps-4 text-sm font-semibold shadow-xl sm:end-8"
        style={{ "--r": "-3deg" } as React.CSSProperties}
        aria-label={lang === "en" ? "التبديل إلى العربية" : "Switch to English"}
      >
        <span className="text-muted">{lang === "en" ? "Try:" : "جرّب:"}</span>
        <span dir="ltr" className="relative grid grid-cols-2 rounded-xl bg-surface-2 p-1 text-xs">
          <span className={`absolute inset-y-1 w-[calc(50%-4px)] rounded-lg bg-pop transition-all duration-300 ${lang === "en" ? "left-1" : "left-1/2"}`} />
          <span className={`relative z-10 px-3 py-1 ${lang === "en" ? "text-on-pop" : ""}`}>EN</span>
          <span className={`relative z-10 px-3 py-1 ${lang === "ar" ? "text-on-pop" : ""}`} lang="ar">ع</span>
        </span>
      </button>

      <span
        className="float absolute -top-4 end-6 inline-flex items-center gap-1.5 rounded-2xl bg-pop px-3.5 py-1.5 text-sm font-bold text-on-pop shadow-xl"
        style={{ "--r": "4deg", animationDelay: "-2s" } as React.CSSProperties}
      >
        <Sparkles className="size-4" /> AI-enabled
      </span>
    </div>
  );
}
