import { experience, writing } from "@/data/portfolio";
import { Section } from "./section";
import { SamsungPipeline } from "./samsung-pipeline";
import { LensTag } from "./lens-tag";

export function Work() {
  return (
    <Section id="work" command="tail experience.log" title="Experience">
      <ol className="max-w-4xl">
        {experience.map((job) => (
          <li key={job.org} className="border-l border-phosphor-dim pl-6 sm:pl-8">
            <p className="font-mono text-[0.75rem] text-phosphor">{job.period}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-bright">{job.role}</h3>
            <p className="text-muted">{job.org}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <LensTag lens="product" />
              <LensTag lens="engineering" />
            </div>
            {job.summary && (
              <p className="mt-6 max-w-[64ch] border-l-2 border-sky/50 pl-4 text-[1.02rem] text-bright">{job.summary}</p>
            )}
            <ul className="mt-6 space-y-4">
              {job.points.map((pt) => (
                <li key={pt.slice(0, 20)} className="flex max-w-[70ch] gap-3">
                  <span aria-hidden="true" className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-phosphor-dim" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <SamsungPipeline />
          </li>
        ))}
      </ol>

      <div className="mt-20 max-w-4xl">
        <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">Publication</p>
        {writing.map((w) => (
          <a
            key={w.title}
            href={w.url}
            target="_blank"
            rel="noreferrer"
            className="group mt-4 block rounded-2xl border border-line bg-panel/60 p-6 transition-colors hover:border-phosphor-dim"
          >
            <p className="font-mono text-[0.75rem] text-amber">{w.venue}</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-bright group-hover:text-phosphor">{w.title}</h3>
            <p className="mt-2 max-w-[65ch] text-muted">{w.desc}</p>
            <p className="mt-4 font-mono text-[0.75rem] text-phosphor underline underline-offset-4">Read on Springer</p>
          </a>
        ))}
      </div>
    </Section>
  );
}
