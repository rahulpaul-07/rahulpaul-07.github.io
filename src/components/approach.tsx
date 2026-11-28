"use client";

import { ArrowUpRight } from "lucide-react";
import { principles, projects } from "@/data/portfolio";
import { openProject } from "@/lib/events";
import { Section } from "./section";
import { Reveal } from "./reveal";

// "How I build": product habits, each tied to the project that proves it.
export function Approach() {
  return (
    <Section
      id="approach"
      label="Depth meets judgement"
      title="How I build."
      italic="From user to metric."
      intro="Five habits I'd bring to a product team. Each one is backed by a decision in something I shipped, not by a course I took."
    >
      <ol className="border-t border-line">
        {principles.map((p, i) => {
          const project = projects.find((x) => x.id === p.project);
          return (
            <Reveal as="li" key={p.title} className="grid gap-4 border-b border-line py-10 md:grid-cols-[6rem_1fr_1.1fr] md:gap-10">
              <span className="font-mono text-[0.8rem] text-phosphor">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.05]">{p.title}</h3>
              <div>
                <p className="text-ink">{p.body}</p>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <p className="slate text-phosphor">{p.proof}</p>
                  {project && (
                    <button type="button" onClick={() => openProject(project.id)} className="text-link text-[0.9rem]">
                      <span className="sr-only">Open the {project.name} case study: </span>
                      {project.name.length > 22 ? "Read the case study" : project.name}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          );
        })}
      </ol>
      <Reveal className="mt-16 text-center">
        <p className="slate text-muted">The common thread</p>
        <p className="display mx-auto mt-5 max-w-[22ch] text-[clamp(2rem,4vw,3.2rem)]">
          Pick the metric that matters to the user. <em>Make it visible, and let it decide.</em>
        </p>
      </Reveal>
    </Section>
  );
}
