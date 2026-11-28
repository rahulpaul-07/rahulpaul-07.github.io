"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { lenses, moreRepos, projects, type Lens, type Project } from "@/data/portfolio";
import { asset, cn } from "@/lib/utils";
import { Section } from "./section";
import { ReconDiagram } from "./recon-diagram";
import { Metric } from "./metric";
import { Safari } from "./ui/safari";
import { GithubActivity } from "./github-activity";
import { OPEN_PROJECT_EVENT } from "@/lib/events";
import { LensTag } from "./lens-tag";
import { Reveal } from "./reveal";

function Thumb({ src, name, className }: { src: string; name: string; className?: string }) {
  const [broken, setBroken] = useState(false);
  if (broken) return null;
  return (
    // Plain <img>: a static export has no image optimiser.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(src)}
      alt={`Screenshot of ${name}`}
      loading="lazy"
      onError={() => setBroken(true)}
      className={cn("w-full rounded-md border border-line object-cover object-top", className)}
    />
  );
}

// Media for a row: the live product's screenshot in a browser frame, the reconciliation
// flow diagram, or, when there is nothing to show, the headline number set large.
function Media({ p }: { p: Project }) {
  if (p.diagram === "recon")
    return (
      <div className="flex aspect-[16/10] items-center rounded-sm border border-line bg-panel/70 px-4">
        <ReconDiagram className="w-full" />
      </div>
    );
  if (p.image)
    return (
      <div className="overflow-hidden rounded-sm border border-line bg-panel">
        <div className="flex items-center justify-between border-b border-line px-3 py-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
          </span>
          <span className="font-mono text-[0.66rem] text-muted">{new URL(p.links[0].href).host}</span>
          <ArrowUpRight className="h-3 w-3 text-muted" aria-hidden="true" />
        </div>
        <Thumb src={p.image} name={p.name} className="aspect-[16/10] rounded-none border-0 opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
    );
  return (
    <div className="flex aspect-[16/10] flex-col justify-end rounded-sm border border-line bg-panel/70 p-6">
      {p.metric ? (
        <Metric metric={p.metric} size="xl" />
      ) : (
        <>
          <p className="display max-w-[18ch] text-[clamp(1.8rem,3vw,2.6rem)]">{p.tagline}</p>
          <p className="mt-5 font-mono text-[0.75rem] text-muted">{p.stack.join(" · ")}</p>
        </>
      )}
    </div>
  );
}

function Card({ p, index, onOpen }: { p: Project; index: number; onOpen: (p: Project, el: HTMLElement) => void }) {
  const flip = index % 2 === 1;
  return (
    <motion.li
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="list-none border-b border-line py-14 first:pt-4"
    >
      <button
        type="button"
        onClick={(e) => onOpen(p, e.currentTarget)}
        aria-haspopup="dialog"
        className="group grid w-full items-center gap-10 text-left lg:grid-cols-[1.15fr_1fr] lg:gap-16"
      >
        <Reveal className={cn(flip && "lg:order-2")}>
          <Media p={p} />
        </Reveal>
        <Reveal delay={0.1} className={cn("flex flex-col", flip && "lg:order-1")}>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono text-[0.78rem] text-phosphor">{String(index + 1).padStart(2, "0")}</span>
            {p.lenses.map((l) => (
              <LensTag key={l} lens={l} />
            ))}
            {p.period && <span className="slate ml-auto text-muted">{p.period}</span>}
          </span>
          <span className="display mt-5 text-[clamp(2.2rem,4vw,3.4rem)] transition-colors group-hover:text-phosphor">{p.name}</span>
          <span className="mt-4 text-ink">{p.problem}</span>
          <span className="mt-4 text-[0.9rem] text-muted">
            <span className="slate mr-2 text-cream">Built for</span>
            {p.builtFor}
          </span>
          <span className="mt-8 flex flex-wrap items-end justify-between gap-6">
            {p.metric && (p.image || p.diagram) ? <Metric metric={p.metric} /> : <span />}
            <span className="text-link text-[0.92rem]">
              Explore the story <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </span>
        </Reveal>
      </button>
    </motion.li>
  );
}

function Block({ label, tone = "text-muted", children }: { label: string; tone?: string; children: React.ReactNode }) {
  return (
    <div className="mt-8">
      <p className={cn("font-mono text-[0.7rem] uppercase tracking-[0.14em]", tone)}>{label}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Detail({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  // The beam diagram measures its nodes, so draw it only once the open animation has settled.
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setSettled(true), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  // Portal to <body> so the dialog sits above the dock and status bar.
  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6">
      <motion.div
        className="absolute inset-0 bg-void/80 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`dlg-${p.id}`}
        className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-sm border border-line bg-panel shadow-[0_40px_120px_-30px_rgb(0_0_0/0.9)]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-panel/95 px-5 py-3 font-mono text-[0.72rem] text-muted backdrop-blur sm:px-7">
          <span>
            <span className="text-phosphor-dim">$</span> cat case-studies/{p.id}.md
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="rounded p-1 text-muted hover:text-phosphor"
            aria-label="Close project details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-5 pb-7 pt-5 sm:px-7">
          <div className="flex flex-wrap items-center gap-2">
            {p.lenses.map((l) => (
              <LensTag key={l} lens={l} />
            ))}
            {p.period && <span className="ml-auto font-mono text-[0.72rem] text-muted">{p.period}</span>}
          </div>
          <h3 id={`dlg-${p.id}`} className="display mt-4 text-[3rem]">
            {p.name}
          </h3>
          <p className="mt-2 text-muted">{p.tagline}</p>

          <div className="mt-6 grid gap-4 rounded-sm border border-line bg-void/50 p-5 sm:grid-cols-[1fr_auto]">
            <div>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-phosphor">The problem</p>
              <p className="mt-2 text-bright">{p.problem}</p>
              <p className="mt-3 text-[0.88rem] text-muted">
                <span className="text-ink">Built for:</span> {p.builtFor}
              </p>
            </div>
            {p.metric && <Metric metric={p.metric} size="lg" className="sm:min-w-[11rem] sm:border-l sm:border-line sm:pl-5" />}
          </div>

          <Block label="Key product decisions" tone="text-cream">
            <ol className="space-y-3">
              {p.decisions.map((d, i) => (
                <li key={d.slice(0, 24)} className="flex gap-3">
                  <span className="mt-[0.1rem] font-mono text-[0.75rem] text-phosphor">{i + 1}.</span>
                  <span>{d}</span>
                </li>
              ))}
            </ol>
          </Block>

          {p.diagram === "recon" &&
            (settled ? (
              <ReconDiagram className="mt-6 rounded-lg border border-line" />
            ) : (
              <div className="mt-6 h-[252px] rounded-lg border border-line" />
            ))}
          {p.image && (
            <Safari
              className="mt-6"
              imageSrc={asset(p.image)}
              url={new URL(p.links[0].href).host}
              aria-label={`Screenshot of ${p.name}`}
              role="img"
            />
          )}

          <Block label="How it's built and measured" tone="text-phosphor">
          <ul className="space-y-3">
            {p.points.map((pt) => (
              <li key={pt.slice(0, 24)} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.3rem] font-mono text-[0.75rem] text-phosphor-dim">
                  &gt;
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          </Block>

          <ul className="mt-6 flex flex-wrap gap-2 font-mono text-[0.7rem]" aria-label="Tech stack">
            {p.stack.map((s) => (
              <li key={s} className="rounded border border-line px-2 py-1 text-muted">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-3 font-mono text-[0.78rem]">
            {p.links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  "inline-flex items-center gap-1 rounded-md px-3 py-2 transition-colors",
                  i === 0 ? "bg-phosphor text-void hover:shadow-[0_0_24px_rgb(255_140_89/0.5)]" : "border border-line text-ink hover:border-phosphor hover:text-phosphor"
                )}
              >
                {l.label}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  );
}

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const [filter, setFilter] = useState<"all" | Lens>("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.lenses.includes(filter));
  const opener = useRef<HTMLElement | null>(null);

  const open = useCallback((p: Project, el: HTMLElement | null) => {
    opener.current = el;
    setActive(p);
  }, []);

  const close = useCallback(() => {
    setActive(null);
    // hand focus back to the card that opened the dialog
    setTimeout(() => opener.current?.focus(), 0);
  }, []);

  // The terminal's `open <project>` command lands here.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const p = projects.find((x) => x.id === (e as CustomEvent<string>).detail);
      if (p) {
        setFilter("all");
        open(p, null);
      }
    };
    window.addEventListener(OPEN_PROJECT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_PROJECT_EVENT, onOpen);
  }, [open]);

  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 380, damping: 36 }}>
      <Section
        id="projects"
        label="Built, measured, put into the world"
        title="Ideas need users."
        italic="These found theirs."
        intro="Each one starts with who it's for and the problem it solves, then the decisions that shaped it, then the engineering and security work that makes it hold up."
      >
        <div role="group" aria-label="Filter case studies by lens" className="flex flex-wrap items-center gap-2">
          <span className="slate mr-3 text-muted">Choose a lens</span>
          {(["all", ...(Object.keys(lenses) as Lens[])] as const).map((f) => {
            const count = f === "all" ? projects.length : projects.filter((p) => p.lenses.includes(f)).length;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-[0.86rem] transition-colors",
                  filter === f ? "border-cream bg-cream text-void" : "border-line text-muted hover:border-muted hover:text-bright"
                )}
              >
                {f === "all" ? "All work" : lenses[f].label}
                <span className="ml-1.5 opacity-60">{count}</span>
              </button>
            );
          })}
        </div>
        <motion.ul layout className="mt-6 border-t border-line">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p, i) => (
              <Card key={p.id} p={p} index={i} onOpen={open} />
            ))}
          </AnimatePresence>
        </motion.ul>

        <div className="mt-16">
          <p className="slate text-muted">More ways I build</p>
          <ul className="mt-4 grid gap-x-10 divide-y divide-line border-y border-line md:grid-cols-2 md:divide-y-0">
            {moreRepos.map((r) => (
              <li key={r.name} className="md:border-b md:border-line">
                <a href={r.url} target="_blank" rel="noreferrer" className="group block py-4">
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="truncate font-mono text-[0.85rem] text-ink group-hover:text-phosphor">{r.name}</span>
                    <span className="shrink-0 font-mono text-[0.7rem] text-muted">{r.lang}</span>
                  </span>
                  <span className="mt-1 block text-[0.92rem] text-muted">{r.desc}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <GithubActivity />
      </Section>

      <AnimatePresence>{active && <Detail key={active.id} p={active} onClose={close} />}</AnimatePresence>
    </MotionConfig>
  );
}
