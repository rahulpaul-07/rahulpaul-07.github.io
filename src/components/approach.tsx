"use client";

import { ArrowUpRight } from "lucide-react";
import { principles, projects } from "@/data/portfolio";
import { openProject } from "@/lib/events";
import { Section } from "./section";

// "How I build": product principles, each tied to the project that proves it.
export function Approach() {
  return (
    <Section
      id="approach"
      command="cat principles.md"
      title="How I build"
      intro="Five habits I'd bring to a product team. Each one is backed by a decision in something I shipped, not by a course I took."
    >
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {principles.map((p, i) => {
          const project = projects.find((x) => x.id === p.project);
          return (
            <li key={p.title} className="flex flex-col rounded-2xl border border-line bg-panel/60 p-6">
              <span className="font-mono text-[0.72rem] text-sky">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.01em] text-bright">{p.title}</h3>
              <p className="mt-3 text-[0.95rem] text-muted">{p.body}</p>
              <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                <p className="font-mono text-[0.78rem] text-amber">{p.proof}</p>
                {project && (
                  <button
                    type="button"
                    onClick={() => openProject(project.id)}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-[0.72rem] text-phosphor-dim transition-colors hover:text-phosphor"
                  >
                    <span className="sr-only">Open the {project.name} case study</span>
                    <span aria-hidden="true">case study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </li>
          );
        })}
        <li className="flex flex-col justify-center rounded-2xl border border-dashed border-line p-6">
          <p className="text-[0.95rem] text-muted">
            The common thread: pick the metric that matters to the user, make it visible, and let it decide.
          </p>
          <a href="#projects" className="mt-4 font-mono text-[0.78rem] text-phosphor hover:underline">
            See the case studies →
          </a>
        </li>
      </ol>
    </Section>
  );
}
