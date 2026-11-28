import { ArrowUpRight } from "lucide-react";
import { experience, writing } from "@/data/portfolio";
import { Section } from "./section";
import { SamsungPipeline } from "./samsung-pipeline";
import { Reveal } from "./reveal";

export function Work() {
  return (
    <Section id="work" label="Research to the phone in your hand" title="A model is a start." italic="Shipping it is the work.">
      {experience.map((job) => (
        <div key={job.org} className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <Reveal>
            <p className="slate text-phosphor">{job.period}</p>
            <h3 className="display mt-4 text-[2.6rem]">{job.role}</h3>
            <p className="mt-1 text-muted">{job.org}</p>
            {job.summary && <p className="mt-8 border-l border-phosphor/60 pl-4 text-[1.05rem] text-bright">{job.summary}</p>}
          </Reveal>
          <div>
            <ul className="space-y-5">
              {job.points.map((pt) => (
                <Reveal as="li" key={pt.slice(0, 20)} className="border-b border-line pb-5 text-ink">
                  {pt}
                </Reveal>
              ))}
            </ul>
            <SamsungPipeline />
          </div>
        </div>
      ))}

      <div className="mt-24">
        <p className="slate text-muted">Publication</p>
        {writing.map((w) => (
          <a
            key={w.title}
            href={w.url}
            target="_blank"
            rel="noreferrer"
            className="group mt-4 grid gap-4 border-y border-line py-8 md:grid-cols-[1fr_1.2fr] md:gap-12"
          >
            <span>
              <span className="slate block text-phosphor">{w.venue}</span>
              <span className="display mt-3 block text-[2rem] leading-[1.05] group-hover:text-phosphor">{w.title}</span>
            </span>
            <span className="self-end">
              <span className="block text-muted">{w.desc}</span>
              <span className="text-link mt-5 text-[0.9rem]">
                Read on Springer <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </span>
          </a>
        ))}
      </div>
    </Section>
  );
}
