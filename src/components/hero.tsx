import { ArrowDown, FileText } from "lucide-react";
import { glance, lenses, person, type Lens } from "@/data/portfolio";
import { asset } from "@/lib/utils";
import { LENS_STYLE } from "./lens-tag";
import { HeroShortcuts } from "./hero-shortcuts";

export function Hero() {
  return (
    <div id="top" className="relative">
      <div aria-hidden="true" className="hero-aura pointer-events-none absolute inset-y-0 left-1/2 w-screen -translate-x-1/2" />

      <div className="relative grid min-h-[100svh] items-center gap-14 pb-20 pt-28 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/5 px-3 py-1 font-mono text-[0.7rem] text-amber">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
            </span>
            {person.status}
          </p>

          <h1 className="mt-8 font-display font-semibold tracking-[-0.035em] text-bright">
            <span className="block text-[clamp(1rem,2vw,1.15rem)] font-medium tracking-normal text-muted">{person.name}</span>
            <span className="mt-3 block text-[clamp(2.5rem,6.2vw,4.25rem)] leading-[1.02]">{person.headline}</span>
          </h1>

          <p className="mt-6 max-w-[54ch] text-[1.1rem] leading-relaxed text-ink">{person.summary}</p>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="How I look at a problem">
            {(Object.keys(lenses) as Lens[]).map((l) => {
              const s = LENS_STYLE[l];
              const Icon = s.icon;
              return (
                <li key={l} className={`flex items-center gap-2 rounded-lg border ${s.border} ${s.bg} px-3 py-2`}>
                  <Icon className={`h-4 w-4 ${s.text}`} aria-hidden="true" />
                  <span className={`font-mono text-[0.75rem] ${s.text}`}>{lenses[l].label}</span>
                </li>
              );
            })}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-3 text-[0.9rem] font-medium">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-bright px-4 py-2.5 text-void transition-colors hover:bg-phosphor"
            >
              Read the case studies
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={asset(person.resume)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-ink transition-colors hover:border-phosphor hover:text-phosphor"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Résumé
            </a>
          </div>
        </div>

        <aside aria-label="At a glance" className="rounded-2xl border border-line bg-panel/80 p-6 shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)] backdrop-blur sm:p-7">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted">At a glance</p>
          <dl className="mt-5 divide-y divide-line">
            {glance.map((g) => (
              <div key={g.k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3 text-[0.92rem]">
                <dt className="text-muted">{g.k}</dt>
                <dd className="text-bright">{g.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 grid gap-2 border-t border-line pt-5">
            {(Object.keys(lenses) as Lens[]).map((l) => (
              <p key={l} className="text-[0.85rem] leading-snug text-muted">
                <span className={`font-mono text-[0.7rem] uppercase tracking-[0.08em] ${LENS_STYLE[l].text}`}>{lenses[l].label}</span>
                <span className="mx-2 text-line">·</span>
                {lenses[l].blurb}
              </p>
            ))}
          </div>
          <HeroShortcuts />
        </aside>
      </div>
    </div>
  );
}
