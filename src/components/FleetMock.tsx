/** Illustration of a logistics dashboard (not a real screenshot). */
export default function FleetMock() {
  const rows = [
    { id: "#48211", st: "Delivered", c: "bg-pop" },
    { id: "#48212", st: "Out for delivery", c: "bg-accent" },
    { id: "#48213", st: "Picked up", c: "bg-white/60" },
  ];
  return (
    <div dir="ltr" className="relative grid h-full grid-cols-[3rem_1fr] overflow-hidden rounded-2xl border border-line bg-bg text-[10px] shadow-2xl sm:text-xs" aria-hidden>
      <div className="flex flex-col items-center gap-3 border-e border-line bg-surface py-4">
        <span className="size-6 rounded-lg bg-accent" />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`size-5 rounded-md ${i === 1 ? "bg-white/30" : "bg-white/10"}`} />
        ))}
      </div>
      <div className="flex min-w-0 flex-col gap-3 p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <span className="font-display text-sm font-bold">Dispatch</span>
          <span className="rounded-full bg-white/10 px-2 py-0.5">Today ▾</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            ["Orders", "1,284"],
            ["On time", "97%"],
            ["Drivers", "64"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-surface p-2">
              <p className="text-muted">{k}</p>
              <p className="font-display text-base font-bold sm:text-lg">{v}</p>
            </div>
          ))}
        </div>
        <div className="relative h-28 overflow-hidden rounded-lg bg-surface-2 sm:h-36">
          <svg viewBox="0 0 300 120" className="absolute inset-0 size-full" preserveAspectRatio="none">
            <path d="M0 80 L300 60 M60 0 L90 120 M180 0 L200 120 M0 30 L300 20" stroke="rgb(255 255 255 / 0.07)" strokeWidth="6" fill="none" />
            <path
              d="M30 95 C 70 90, 80 40, 130 50 S 200 95, 240 55 S 280 25, 285 20"
              stroke="#c8ff4d"
              strokeWidth="2.5"
              fill="none"
              strokeDasharray="400"
              strokeDashoffset="400"
              style={{ animation: "dash 2.5s 0.4s ease-out forwards" }}
            />
            <circle cx="30" cy="95" r="5" fill="#7c5cff" />
            <circle cx="130" cy="50" r="4" fill="#fff" />
            <circle cx="240" cy="55" r="4" fill="#fff" />
            <circle cx="285" cy="20" r="6" fill="#c8ff4d" />
          </svg>
        </div>
        <div className="flex flex-col gap-1.5">
          {rows.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-lg bg-surface px-2.5 py-1.5">
              <span className="font-medium">{r.id}</span>
              <span className="inline-flex items-center gap-1.5 text-muted">
                <span className={`size-1.5 rounded-full ${r.c}`} />
                {r.st}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
