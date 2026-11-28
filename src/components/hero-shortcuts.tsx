"use client";

import { ArrowUpRight, Command, FileText, SquareTerminal } from "lucide-react";
import { FOCUS_TERMINAL_EVENT, OPEN_PALETTE_EVENT, requestResume } from "@/lib/events";

// The engineer's way in: a real shell and a command palette, one key away.
export function HeroShortcuts() {
  const btn =
    "inline-flex items-center gap-2 rounded-md border border-line px-2.5 py-1.5 font-mono text-[0.72rem] text-muted transition-colors hover:border-phosphor hover:text-phosphor";
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-5">
      <span className="mr-1 text-[0.8rem] text-muted">Prefer a keyboard?</span>
      <button type="button" className={btn} onClick={() => window.dispatchEvent(new Event(FOCUS_TERMINAL_EVENT))}>
        <SquareTerminal className="h-3.5 w-3.5" aria-hidden="true" />
        shell <kbd className="text-phosphor">/</kbd>
      </button>
      <button type="button" className={btn} onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}>
        <Command className="h-3.5 w-3.5" aria-hidden="true" />
        commands <kbd className="text-phosphor">ctrl k</kbd>
      </button>
    </div>
  );
}

export function RequestResumeButton({ className, withArrow }: { className?: string; withArrow?: boolean }) {
  return (
    <button type="button" onClick={requestResume} className={className}>
      {!withArrow && <FileText className="h-4 w-4" aria-hidden="true" />}
      Request my résumé
      {withArrow && <ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}
