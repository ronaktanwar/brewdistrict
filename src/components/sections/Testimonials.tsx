import Reveal from "../Reveal";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="relative bg-roast py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mb-14 text-center">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-brass">Kind words</p>
          <h2 className="font-display text-4xl font-light sm:text-5xl">
            Loved by the <span className="italic text-brass-light">regulars</span>
          </h2>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.name}
              as="figure"
              delay={i * 120}
              className="flex flex-col justify-between rounded-3xl border border-white/[0.07] bg-espresso/60 p-8"
            >
              <div>
                <div className="mb-6 flex gap-1 text-brass" aria-label="5 out of 5 stars">
                  {"★★★★★"}
                </div>
                <blockquote className="font-display text-xl leading-relaxed text-crema/90">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-8 flex items-center gap-4 border-t border-white/[0.07] pt-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brass to-[#7a5535] font-display text-lg text-espresso">
                  {t.name[0]}
                </span>
                <span>
                  <span className="block font-medium">{t.name}</span>
                  <span className="block text-sm text-crema/50">{t.role}</span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
