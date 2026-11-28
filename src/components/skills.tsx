import { ArrowUpRight } from "lucide-react";
import { credentials, lenses, skills, toolkit } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Section } from "./section";
import { LENS_STYLE } from "./lens-tag";
import { Reveal } from "./reveal";

// One column per lens. The terminal's `skills` command prints the same data as a tree.
export function Skills() {
  return (
    <Section
      id="skills"
      label="What I reach for"
      title="Three lenses."
      italic="One toolkit."
      intro="Grouped by the question each tool helps me answer, not by when I learned it."
    >
      <div className="grid border-t border-line lg:grid-cols-3">
        {toolkit.map(({ lens, groups }, i) => {
          const s = LENS_STYLE[lens];
          return (
            <Reveal key={lens} delay={i * 0.1} className={cn("border-b border-line py-10 lg:border-b-0 lg:px-8", i === 0 && "lg:pl-0", i > 0 && "lg:border-l")}>
              <p className="flex items-center gap-2">
                <span className="font-mono text-[0.78rem] text-phosphor">{String(i + 1).padStart(2, "0")}</span>
                <span aria-hidden="true" className={cn("ml-2 inline-block h-1.5 w-1.5", s.dot)} />
                <span className="slate text-cream">{lenses[lens].label}</span>
              </p>
              <h3 className="display mt-6 text-[2.2rem]">{lenses[lens].title}</h3>
              <p className="mt-3 text-[0.95rem] text-muted">{lenses[lens].blurb}</p>
              {groups.map((g) => (
                <div key={g} className="mt-7">
                  {groups.length > 1 && <p className="slate text-muted/80">{g}</p>}
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink">{skills[g].join(" · ")}</p>
                </div>
              ))}
            </Reveal>
          );
        })}
      </div>

      <div className="mt-20">
        <p className="slate text-muted">Certifications and achievements</p>
        <ul className="mt-4 grid gap-x-12 border-t border-line md:grid-cols-2">
          {credentials.map((c) => (
            <li key={c.name} className="border-b border-line">
              <a href={c.url} target="_blank" rel="noreferrer" className="group flex items-baseline justify-between gap-4 py-5">
                <span>
                  <span className="block text-bright group-hover:text-phosphor">{c.name}</span>
                  <span className="text-[0.88rem] text-muted">{c.issuer}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-phosphor" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
