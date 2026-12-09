const WORDS = ["Single Origin", "Roasted In-House", "Slow Bar", "Cold Brew", "Fresh Pastries", "Ethically Sourced"];

export default function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="relative overflow-hidden border-y border-white/[0.06] bg-roast py-6" aria-hidden>
      <div className="animate-marquee flex w-max">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((w, i) => (
              <span key={`${k}-${i}`} className="flex items-center gap-10 pr-10 font-display text-2xl italic text-crema/80 sm:text-3xl">
                {w}
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-brass">
                  <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
