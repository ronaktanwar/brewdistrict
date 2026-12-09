import Image from "next/image";
import Reveal from "../Reveal";
import { IMAGES } from "@/lib/data";

const STEPS = [
  {
    n: "01",
    title: "Sourced direct",
    body: "We buy green coffee straight from farms we've visited, paying well above fair-trade prices.",
  },
  {
    n: "02",
    title: "Roasted in-house",
    body: "Small 5kg batches, profiled by hand to bring out each origin's sweetness, never burnt.",
  },
  {
    n: "03",
    title: "Dialled in daily",
    body: "Our baristas calibrate grind, dose and yield every morning, so every shot tastes right.",
  },
  {
    n: "04",
    title: "Served with care",
    body: "Ceramic cups, filtered water, and a team that's always happy to talk coffee with you.",
  },
];

export default function Craft() {
  return (
    <section id="craft" className="relative overflow-hidden py-24 sm:py-36">
      <div className="absolute inset-0 opacity-25">
        <Image
          src={`${IMAGES.beans}?w=2000&q=70&auto=format&fit=crop`}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-espresso via-espresso/90 to-espresso" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-brass">The craft</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="font-display text-4xl font-light leading-[1.05] sm:text-6xl">
                From farm to cup, <br />
                <span className="italic text-brass-light">nothing is rushed.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="text-crema/60 lg:max-w-md lg:justify-self-end">
              Great coffee is a chain of small decisions. We control every link, so what reaches
              your table tastes exactly the way the farmer intended.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="relative min-h-[320px] overflow-hidden rounded-[2rem] lg:min-h-full">
            <Image
              src={`${IMAGES.craft}?w=1400&q=80&auto=format&fit=crop`}
              alt="Portafilters holding coffee beans, grounds and a finished latte"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/10 to-transparent" />
            <div className="absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
              <p className="font-display text-2xl italic leading-snug sm:text-3xl">
                &ldquo;Coffee is the only thing we&apos;ve never been willing to compromise on.&rdquo;
              </p>
              <p className="mt-3 text-sm text-crema/60">Arjun Kapoor, Head Roaster</p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {STEPS.map((s, i) => (
              <Reveal
                key={s.n}
                delay={i * 100}
                className="group rounded-3xl border border-white/[0.07] bg-white/[0.02] p-7 backdrop-blur-sm transition-colors duration-500 hover:border-brass/40 hover:bg-brass/[0.04]"
              >
                <span className="font-display text-5xl text-brass/30 transition-colors duration-500 group-hover:text-brass">
                  {s.n}
                </span>
                <h3 className="mt-6 font-display text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-crema/55">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
