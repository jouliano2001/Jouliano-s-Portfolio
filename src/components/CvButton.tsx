import { Download } from "lucide-react";
import { useI18n } from "../i18n/I18n";
import { cvUrl } from "../data/links";

export default function CvButton({ className = "" }: { className?: string }) {
  const { t } = useI18n();
  return (
    <a
      href={cvUrl}
      download="Jouliano-Adel-CV.pdf"
      target="_blank"
      rel="noopener"
      className={`inline-flex h-13 items-center justify-center gap-2 rounded-full border border-line px-6 font-semibold transition hover:border-text ${className}`}
    >
      <Download className="size-4" /> {t.nav.cv}
      {t.meta.lang === "ar" && <span className="text-xs text-muted">(EN)</span>}
    </a>
  );
}
