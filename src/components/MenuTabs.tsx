"use client";

import Image from "next/image";
import { useState } from "react";
import { MENU } from "@/lib/data";

const CATEGORIES = Object.keys(MENU);

export default function MenuTabs() {
  const [active, setActive] = useState(CATEGORIES[0]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Menu categories"
        className="mx-auto mb-12 flex w-fit gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur"
      >
        {CATEGORIES.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-300 sm:px-7 ${
              active === c ? "bg-brass text-espresso shadow-lg shadow-brass/20" : "text-crema/60 hover:text-crema"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div key={active} role="tabpanel" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {MENU[active].map((item, i) => (
          <article
            key={item.name}
            className="animate-fade-up group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-roast"
            style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={`${item.image}?w=900&q=80&auto=format&fit=crop`}
                alt={item.name}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-roast via-roast/10 to-transparent" />
              {item.tag && (
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-espresso/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.15em] text-brass-light backdrop-blur">
                  {item.tag}
                </span>
              )}
            </div>
            <div className="p-6 pt-2">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl">{item.name}</h3>
                <span className="shrink-0 font-display text-lg text-brass">{item.price}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-crema/55">{item.note}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
