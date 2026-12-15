export default function Heading({ eyebrow, title, intro, as = "h2" }: { eyebrow: string; title: string; intro?: string; as?: "h1" | "h2" }) {
  const H = as;
  return (
    <div className="reveal mb-10 sm:mb-14">
      <p className="mb-4 inline-flex rounded-full bg-pop px-3 py-1 text-sm font-semibold text-on-pop">{eyebrow}</p>
      <H className="max-w-3xl font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-6xl">{title}</H>
      {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
