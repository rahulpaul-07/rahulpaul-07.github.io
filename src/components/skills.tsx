import { credentials, lenses, skills, toolkit } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Section } from "./section";
import { LENS_STYLE } from "./lens-tag";

// One column per lens. The terminal's `skills` command prints the same data as a tree.
export function Skills() {
  return (
    <Section id="skills" command="tree skills/" title="Toolkit" intro="Grouped by the question each one helps me answer.">
      <div className="grid gap-4 lg:grid-cols-3">
        {toolkit.map(({ lens, groups }) => {
          const s = LENS_STYLE[lens];
          const Icon = s.icon;
          return (
            <div key={lens} className={cn("rounded-2xl border bg-panel/60 p-6", s.border)}>
              <div className="flex items-center gap-2">
                <Icon className={cn("h-4 w-4", s.text)} aria-hidden="true" />
                <h3 className={cn("font-mono text-[0.8rem] uppercase tracking-[0.12em]", s.text)}>{lenses[lens].label}</h3>
              </div>
              <p className="mt-2 text-[0.88rem] text-muted">{lenses[lens].blurb}</p>
              {groups.map((g) => (
                <div key={g} className="mt-5">
                  {groups.length > 1 && <p className="font-mono text-[0.68rem] text-muted/80">{g}/</p>}
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {skills[g].map((item) => (
                      <li key={item} className="rounded-md border border-line px-2 py-1 text-[0.82rem] text-ink">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      <div className="mt-14">
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">Certifications and achievements</p>
        <ul className="mt-4 grid gap-x-10 divide-y divide-line border-y border-line md:grid-cols-2 md:divide-y-0">
          {credentials.map((c) => (
            <li key={c.name} className="md:border-b md:border-line">
              <a href={c.url} target="_blank" rel="noreferrer" className="group flex items-baseline justify-between gap-4 py-4">
                <span>
                  <span className="block text-bright group-hover:text-phosphor">{c.name}</span>
                  <span className="text-[0.85rem] text-muted">{c.issuer}</span>
                </span>
                <span className="shrink-0 font-mono text-[0.7rem] text-phosphor-dim group-hover:text-phosphor">
                  {c.url.includes("leetcode") ? "profile" : "verify"}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
