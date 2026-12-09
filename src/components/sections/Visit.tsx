import Image from "next/image";
import Reveal from "../Reveal";
import { HOURS, IMAGES } from "@/lib/data";

export default function Visit() {
  return (
    <section id="visit" className="py-24 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-white/[0.07] sm:rounded-[2.5rem]">
          <div className="absolute inset-0">
            <Image
              src={`${IMAGES.visit}?w=2000&q=80&auto=format&fit=crop`}
              alt="Café terrace on a cobbled street"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/90 to-espresso/40" />
          </div>

          <div className="relative grid gap-12 p-7 sm:p-12 lg:grid-cols-2 lg:p-20">
            <div>
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-brass">Visit us</p>
              <h2 className="font-display text-4xl font-light leading-[1.05] sm:text-6xl">
                Your table is <br />
                <span className="italic text-brass-light">waiting.</span>
              </h2>
              <p className="mt-6 max-w-md text-crema/65">
                Walk-ins always welcome. Booking recommended for weekend brunch and groups of
                six or more.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="tel:+919800000000"
                  className="inline-flex items-center justify-center rounded-full bg-brass px-8 py-4 font-medium text-espresso transition-colors hover:bg-brass-light"
                >
                  Reserve a table
                </a>
                <a
                  href="https://maps.google.com/?q=Indiranagar+Bengaluru"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 font-medium transition-colors hover:border-white/50 hover:bg-white/5"
                >
                  Get directions
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-espresso/60 p-7 backdrop-blur-xl">
                <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-brass">Address</h3>
                <p className="mt-4 font-display text-xl leading-snug">
                  42, 12th Main Road
                  <br />
                  Indiranagar, Bengaluru
                  <br />
                  560038
                </p>
                <p className="mt-4 text-sm text-crema/55">2 min walk from Indiranagar Metro</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-espresso/60 p-7 backdrop-blur-xl">
                <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-brass">Hours</h3>
                <ul className="mt-4 space-y-3">
                  {HOURS.map((h) => (
                    <li key={h.days} className="text-sm">
                      <span className="block text-crema/55">{h.days}</span>
                      <span className="font-display text-lg">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
