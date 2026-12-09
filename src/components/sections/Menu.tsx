import MenuTabs from "../MenuTabs";
import Reveal from "../Reveal";

export default function Menu() {
  return (
    <section id="menu" className="relative overflow-hidden bg-roast py-24 sm:py-36">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brass/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <Reveal>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-brass">The menu</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-4xl font-light leading-tight sm:text-6xl">
              Signature <span className="italic text-brass-light">pours</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-crema/60">
              A short menu, done properly. Every drink is built around beans roasted in the last
              week, with oat, almond and whole milk on hand.
            </p>
          </Reveal>
        </div>
        <Reveal delay={250}>
          <MenuTabs />
        </Reveal>
        <Reveal delay={100} className="mt-14 text-center">
          <a
            href="#visit"
            className="inline-flex items-center gap-2 text-sm font-medium text-brass-light underline decoration-brass/40 underline-offset-8 transition-colors hover:decoration-brass"
          >
            Full menu, pastries & brunch available in store →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
