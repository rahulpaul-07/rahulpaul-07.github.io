"use client";

import { useEffect, useState } from "react";
import { sections } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { FOCUS_TERMINAL_EVENT, OPEN_PALETTE_EVENT } from "@/lib/events";

// Top navigation. Each section is numbered, and pressing its number on the keyboard
// jumps there (a leftover from the tmux-style bar this replaced).
export function StatusBar() {
  const [active, setActive] = useState("");
  const [time, setTime] = useState("");

  // Highlight whichever section is currently in the middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Clock in Bengaluru time. Rendered only after mount to avoid a hydration mismatch.
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kolkata",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const t = setInterval(tick, 30_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el?.tagName === "INPUT" || e.metaKey || e.ctrlKey || e.altKey) return;
      const s = sections[Number(e.key) - 1];
      if (s) document.getElementById(s.id)?.scrollIntoView({ block: "start" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Sections"
        className="pointer-events-auto mx-auto flex h-14 max-w-[78rem] items-center gap-4 rounded-2xl border border-line bg-panel/75 pl-5 pr-2 shadow-[0_20px_60px_-30px_rgb(0_0_0/0.9)] backdrop-blur-xl"
      >
        <a href="#top" className="shrink-0 font-display text-[1.45rem] leading-none tracking-[-0.01em] text-bright">
          Rahul Paul
        </a>
        <ul className="mx-auto hidden min-w-0 gap-1 text-[0.86rem] lg:flex">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                title={`Press ${i + 1}`}
                className={cn(
                  "block whitespace-nowrap rounded-full px-3 py-1.5 capitalize transition-colors",
                  active === s.id ? "text-bright" : "text-muted hover:text-bright"
                )}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="hidden shrink-0 font-mono text-[0.68rem] text-muted xl:inline">blr {time || "--:--"}</span>
        <div className="ml-auto flex shrink-0 items-center gap-1.5 lg:ml-0">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(FOCUS_TERMINAL_EVENT))}
            className="hidden rounded-lg px-2 py-1 font-mono text-[0.7rem] text-muted transition-colors hover:text-phosphor sm:block"
            aria-label="Open the terminal"
          >
            / shell
          </button>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
            className="rounded-lg px-2 py-1 font-mono text-[0.7rem] text-muted transition-colors hover:text-phosphor"
            aria-label="Open command palette"
          >
            ctrl k
          </button>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-white/[0.06] px-4 py-2 text-[0.86rem] text-bright transition-colors hover:border-phosphor"
          >
            Let&apos;s talk
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  );
}
