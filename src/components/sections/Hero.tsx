import Image from "next/image";
import { IMAGES } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-32 sm:items-center sm:pb-0">
      <div className="absolute inset-0">
        <Image
          src={`${IMAGES.hero}?w=2400&q=80&auto=format&fit=crop`}
          alt="Barista hand-pouring a coffee through a paper filter"
          fill
          priority
          sizes="100vw"
          className="animate-slow-zoom object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/80 to-espresso/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-espresso/60" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p
            className="animate-fade-up mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] sm:text-xs sm:tracking-[0.3em] text-brass"
            style={{ "--delay": "150ms" } as React.CSSProperties}
          >
            <span className="h-px w-10 bg-brass" />
            Specialty coffee house · Est. 2019
          </p>
          <h1
            className="animate-fade-up font-display text-[clamp(3rem,9vw,7.5rem)] font-light leading-[0.95] tracking-tight"
            style={{ "--delay": "300ms" } as React.CSSProperties}
          >
            Crafted slow.
            <br />
            <span className="text-gradient-brass italic">Poured</span> with soul.
          </h1>
          <p
            className="animate-fade-up mt-8 max-w-xl text-base leading-relaxed text-crema/70 sm:text-lg"
            style={{ "--delay": "450ms" } as React.CSSProperties}
          >
            Small-batch roasts, slow mornings and late conversations. Every cup at Brew District
            is sourced with care, roasted in-house and brewed by people who obsess over the details.
          </p>
          <div
            className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4"
            style={{ "--delay": "600ms" } as React.CSSProperties}
          >
            <a
              href="#menu"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-brass px-8 py-4 font-medium text-espresso transition-all hover:bg-brass-light hover:shadow-[0_0_40px_-5px] hover:shadow-brass/50"
            >
              Explore the menu
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#visit"
              className="inline-flex items-center justify-center rounded-full border border-white/15 px-8 py-4 font-medium text-crema backdrop-blur transition-colors hover:border-white/40 hover:bg-white/5"
            >
              Find us
            </a>
          </div>
        </div>
      </div>

      <a
        href="#story"
        aria-label="Scroll to story"
        className="absolute bottom-8 right-8 hidden flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-crema/50 lg:flex"
      >
        <span className="[writing-mode:vertical-rl]">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-white/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-line_2s_ease-in-out_infinite] bg-brass" />
        </span>
      </a>
    </section>
  );
}
