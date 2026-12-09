import Image from "next/image";
import Reveal from "../Reveal";
import { IMAGES } from "@/lib/data";

const STATS = [
  { value: "12", label: "Origins on rotation" },
  { value: "48h", label: "Roast-to-cup window" },
  { value: "40k+", label: "Cups poured a month" },
];

export default function Story() {
  return (
    <section id="story" className="relative py-24 sm:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-24">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Image
              src={`${IMAGES.story}?w=1400&q=80&auto=format&fit=crop`}
              alt="Moody café interior with a glowing CAFE sign"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 to-transparent" />
          </div>
          <div className="absolute -bottom-10 -right-2 w-[45%] overflow-hidden rounded-3xl border-[6px] border-espresso shadow-2xl sm:-right-8">
            <div className="relative aspect-square">
              <Image
                src={`${IMAGES.storyInset}?w=700&q=80&auto=format&fit=crop`}
                alt="Latte with heart-shaped latte art"
                fill
                sizes="(min-width: 1024px) 22vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="absolute -left-3 top-8 rounded-2xl border border-white/10 bg-espresso/70 px-5 py-4 backdrop-blur-xl sm:-left-8">
            <p className="font-display text-3xl text-brass">4.9★</p>
            <p className="text-xs text-crema/60">2,300+ reviews</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-brass">Our story</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-4xl font-light leading-[1.05] sm:text-6xl">
              A neighbourhood ritual, <span className="italic text-brass-light">brewed daily.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-8 text-lg leading-relaxed text-crema/65">
              Brew District started as a six-seat espresso bar with one rule: never serve a cup we
              wouldn&apos;t cross the city for. Today we roast our own beans, work directly with
              farmers across Coorg, Chikmagalur and Ethiopia, and still taste every batch before
              it reaches the bar.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <p className="mt-5 leading-relaxed text-crema/50">
              It&apos;s a place for first dates and deadlines, for laptops in the morning and vinyl
              in the evening. Pull up a chair. Stay a while.
            </p>
          </Reveal>

          <Reveal delay={400}>
            <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-10">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-3xl text-crema sm:text-5xl">{s.value}</dd>
                  <dd className="mt-2 text-xs leading-snug text-crema/50 sm:text-sm">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
