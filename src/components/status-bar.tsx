"use client";

import { useEffect, useState } from "react";
import { sections } from "@/data/portfolio";
import { cn } from "@/lib/utils";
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
      const s = sections[Number(e.key)];
      if (s) document.getElementById(s.id)?.scrollIntoView({ block: "start" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/80 bg-void/80 backdrop-blur-md">
      <nav aria-label="Sections" className="mx-auto flex h-14 max-w-6xl items-center gap-5 px-5 sm:px-8">
        <a href="#top" className="shrink-0 font-display text-[0.98rem] font-semibold tracking-[-0.01em] text-bright">
          Rahul Paul
        </a>
        <ul className="flex min-w-0 gap-0.5 overflow-x-auto text-[0.84rem] [scrollbar-width:none]">
          {sections.map((s, i) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                className={cn(
                  "block whitespace-nowrap rounded-md px-2.5 py-1 transition-colors",
                  active === s.id ? "bg-line/60 text-bright" : "text-muted hover:text-ink"
                )}
              >
                <span aria-hidden="true" className="mr-1 font-mono text-[0.64rem] text-phosphor-dim">
                  {i}
                </span>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <span className="ml-auto hidden shrink-0 font-mono text-[0.7rem] text-muted lg:inline">
          blr {time || "--:--"} IST
        </span>
        <div className="ml-auto flex shrink-0 gap-1.5 font-mono text-[0.7rem] lg:ml-0">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(FOCUS_TERMINAL_EVENT))}
            className="hidden rounded border border-line px-2 py-0.5 text-muted transition-colors hover:border-phosphor hover:text-phosphor sm:block"
            aria-label="Open the terminal"
          >
            / shell
          </button>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
            className="rounded border border-line px-2 py-0.5 text-muted transition-colors hover:border-phosphor hover:text-phosphor"
            aria-label="Open command palette"
          >
            ctrl k
          </button>
        </div>
      </nav>
    </header>
  );
}
