import Image from "next/image";
import Reveal from "../Reveal";
import { GALLERY } from "@/lib/data";

const SPANS = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1 md:col-span-2",
  "col-span-1 row-span-1 md:col-span-2",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-brass">The space</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="font-display text-4xl font-light leading-tight sm:text-6xl">
                Made for <span className="italic text-brass-light">lingering</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <p className="max-w-sm text-crema/60">
              Warm light, soft corners and plenty of plugs. Two floors, a garden room and a
              sunlit terrace.
            </p>
          </Reveal>
        </div>

        <div className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-4">
          {GALLERY.map((g, i) => (
            <Reveal
              key={g.src}
              delay={i * 80}
              className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl ${SPANS[i]}`}
            >
              <Image
                src={`${g.src}?w=1200&q=80&auto=format&fit=crop`}
                alt={g.alt}
                fill
                sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-espresso/20 transition-colors duration-500 group-hover:bg-transparent" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
