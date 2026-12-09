import Logo from "../Logo";
import { NAV_LINKS } from "@/lib/data";

const SOCIALS = [
  {
    label: "Instagram",
    href: "#",
    path: "M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2Zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8Zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.1-9.4a1.2 1.2 0 1 0 0 2.3 1.2 1.2 0 0 0 0-2.3Z",
  },
  {
    label: "X",
    href: "#",
    path: "M18.2 2.3h3.4l-7.4 8.4 8.7 11.5h-6.8l-5.3-7-6.1 7H1.3l7.9-9L.9 2.3h7l4.8 6.4 5.5-6.4Zm-1.2 17.9h1.9L7.1 4.2H5.1l11.9 16Z",
  },
  {
    label: "Spotify",
    href: "#",
    path: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.6 14.4a.6.6 0 0 1-.9.2c-2.4-1.5-5.3-1.8-8.8-1a.6.6 0 1 1-.3-1.2c3.8-.9 7.1-.5 9.8 1.1.3.2.4.6.2.9Zm1.2-2.7a.8.8 0 0 1-1.1.3c-2.7-1.7-6.9-2.2-10.1-1.2a.8.8 0 1 1-.5-1.5c3.7-1.1 8.3-.6 11.4 1.3.4.3.5.7.3 1.1Zm.1-2.8C14.7 9 9.4 8.8 6.3 9.7a.9.9 0 1 1-.5-1.8c3.5-1.1 9.4-.9 13.1 1.3a.9.9 0 0 1-1 1.7Z",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 pb-16 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm text-crema/55">
              Join the District. New single origins, events and cupping sessions, straight to your
              inbox once a month.
            </p>
            <form className="mt-6 flex max-w-md flex-col gap-2 rounded-3xl border border-white/10 bg-white/[0.03] p-1.5 sm:flex-row sm:rounded-full">
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@example.com"
                className="min-w-0 flex-1 bg-transparent px-5 py-3 text-sm placeholder:text-crema/35 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-brass px-6 py-3 text-sm font-medium text-espresso transition-colors hover:bg-brass-light"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-brass">Explore</h3>
            <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-1">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-crema/65 transition-colors hover:text-crema">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-medium uppercase tracking-[0.25em] text-brass">Say hello</h3>
            <ul className="mt-6 space-y-3 text-crema/65">
              <li>
                <a href="mailto:hello@brewdistrict.cafe" className="transition-colors hover:text-crema">
                  hello@brewdistrict.cafe
                </a>
              </li>
              <li>
                <a href="tel:+919800000000" className="transition-colors hover:text-crema">
                  +91 98000 00000
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-crema/70 transition-all hover:border-brass hover:bg-brass hover:text-espresso"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="overflow-hidden border-t border-white/[0.06]">
        <p
          aria-hidden
          className="select-none whitespace-nowrap text-center font-display text-[15vw] font-light italic leading-[0.85] text-transparent [-webkit-text-stroke:1px_rgba(201,162,122,0.25)]"
        >
          Brew District
        </p>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-8 text-xs text-crema/40 sm:flex-row sm:px-8">
        <p>© 2026 Brew District Coffee Co. All rights reserved.</p>
        <p>Roasted in Bengaluru · Served with love</p>
      </div>
    </footer>
  );
}
