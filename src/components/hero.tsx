import { ArrowDown, ArrowUpRight } from "lucide-react";
import { lenses, person, stats, type Lens } from "@/data/portfolio";
import { DotField } from "./dot-field";
import { Reveal } from "./reveal";
import { RequestResumeButton } from "./hero-shortcuts";

export function Hero() {
  return (
    <div id="top" className="relative">
      <div className="relative flex min-h-[100svh] flex-col pb-8 pt-28">
        <DotField className="pointer-events-none absolute left-1/2 top-0 h-full w-screen -translate-x-1/2" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-full w-screen -translate-x-1/2 bg-[radial-gradient(50%_45%_at_50%_45%,rgb(255_140_89/0.07),transparent_70%)]"
        />

        <div className="relative flex items-start justify-between gap-6">
          <p className="slate flex items-center gap-2 text-cream">
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-phosphor" />
            Product. Engineering. Security.
          </p>
          <p className="slate hidden text-right text-muted sm:block">
            {person.location} · {person.status}
          </p>
        </div>

        <div className="relative mt-16 hidden xl:block xl:absolute xl:left-0 xl:top-[38%]">
          <p className="slate text-phosphor">01 / Lenses</p>
          <ul className="slate mt-4 space-y-1.5 text-muted">
            {(Object.keys(lenses) as Lens[]).map((l) => (
              <li key={l}>{lenses[l].label}</li>
            ))}
          </ul>
        </div>

        <div className="relative my-auto flex flex-col items-center py-16 text-center">
          <Reveal>
            <p className="slate text-muted">{person.headline}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="display mt-6 text-[clamp(4.2rem,15vw,12.5rem)] leading-[0.9]">
              Rahul <em>Paul</em>
            </h1>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mx-auto mt-8 max-w-[44ch] text-[1.12rem] leading-relaxed text-ink">
              I find the person a product fails, decide what &ldquo;working&rdquo; means,
              <br className="hidden sm:block" /> and ship it with the failure modes designed in.
            </p>
          </Reveal>
          <Reveal delay={0.35} className="mt-10 flex flex-wrap items-center justify-center gap-6">
            <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-full border border-line bg-white/[0.06] px-6 py-3 text-[0.95rem] text-bright transition-colors hover:border-phosphor"
            >
              Explore my work
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <RequestResumeButton className="text-link text-[0.95rem]" withArrow />
          </Reveal>
        </div>

        <div className="relative flex items-center justify-between gap-6 border-t border-line/60 pt-5">
          <a href="#about" className="slate flex items-center gap-2 text-muted hover:text-bright">
            Scroll to discover <ArrowDown className="h-3 w-3" aria-hidden="true" />
          </a>
          <p className="slate hidden text-muted md:block">B.E. CSE (Cyber Security), MSRIT · 2027</p>
          <p className="slate hidden text-muted sm:block">
            Press <span className="text-phosphor">/</span> for a shell
          </p>
        </div>
      </div>

      <ul className="relative grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <li key={s.label} className="bg-void py-8 sm:px-6 first:sm:pl-0">
            <Reveal delay={i * 0.08}>
              <p className="display text-[clamp(2.6rem,4.5vw,3.6rem)] leading-none">
                {s.value}
                {s.accent && <span className="text-phosphor">{s.accent}</span>}
              </p>
              <p className="mt-3 max-w-[26ch] text-[0.9rem] text-muted">{s.label}</p>
            </Reveal>
          </li>
        ))}
      </ul>
      <a href="#projects" className="slate mt-5 flex items-center justify-end gap-2 text-muted hover:text-bright">
        The work, and how it was measured <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}
