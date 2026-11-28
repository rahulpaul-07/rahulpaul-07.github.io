"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { lenses, type Lens } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { DotField } from "./dot-field";

const ORDER = Object.keys(lenses) as Lens[];

// Three lenses, one way of working. Pick one to see the question it asks and where it shows up.
export function LensSwitcher() {
  const [active, setActive] = useState<Lens>("product");
  const i = ORDER.indexOf(active);
  const l = lenses[active];

  return (
    <div className="self-start lg:sticky lg:top-28">
      <div className="flex items-baseline justify-between border-t border-line pt-4">
        <p className="slate text-muted">Three lenses. One way of working.</p>
        <p className="slate text-phosphor">
          {String(i + 1).padStart(2, "0")} / {String(ORDER.length).padStart(2, "0")}
        </p>
      </div>

      <div className="relative mt-6 h-56 overflow-hidden rounded-sm border border-line/60">
        <DotField className="absolute inset-0 h-full w-full" />
        <AnimatePresence mode="wait">
          <motion.p
            key={active}
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(8px)" }}
            transition={{ duration: 0.35 }}
            className="slate absolute inset-x-0 bottom-4 text-center text-cream"
          >
            {l.label}
          </motion.p>
        </AnimatePresence>
      </div>

      <div role="tablist" aria-label="Lenses" className="mt-6 grid grid-cols-3 gap-2">
        {ORDER.map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={active === k}
            onClick={() => setActive(k)}
            className={cn(
              "flex items-center justify-between border-b px-1 pb-3 text-left text-[0.95rem] transition-colors",
              active === k ? "border-phosphor text-bright" : "border-line text-muted hover:text-bright"
            )}
          >
            {lenses[k].label}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          role="tabpanel"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="mt-8"
        >
          <h3 className="display text-[2.2rem]">{l.title}</h3>
          <p className="mt-3 text-muted">{l.blurb}</p>
          <p className="mt-4 border-l border-phosphor/60 pl-4 text-[0.95rem] text-ink">{l.example}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
