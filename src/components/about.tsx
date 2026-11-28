import { ArrowUpRight } from "lucide-react";
import { about, education, glance } from "@/data/portfolio";
import { Section } from "./section";
import { LensSwitcher } from "./lens-switcher";
import { Reveal } from "./reveal";

export function About() {
  return (
    <Section id="about" label="The person behind the work" title="Engineer by training." italic="Product person by habit.">
      <div className="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <LensSwitcher />

        <div>
          <Reveal className="space-y-5 text-[1.05rem] leading-relaxed">
            {about.map((p) => (
              <p key={p.slice(0, 16)}>{p}</p>
            ))}
          </Reveal>
          <a href="#approach" className="text-link mt-8">
            How I build <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <dl className="mt-14 border-t border-line">
            {glance.map((g) => (
              <div key={g.k} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-3.5 text-[0.95rem]">
                <dt className="slate self-center text-muted">{g.k}</dt>
                <dd className="text-bright">{g.v}</dd>
              </div>
            ))}
          </dl>

          <p className="slate mt-12 text-muted">Education</p>
          <ul className="mt-3 border-t border-line">
            {education.map((e) => (
              <li key={e.school} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-4">
                <span>
                  <span className="block text-bright">{e.school}</span>
                  <span className="text-[0.92rem] text-muted">{e.detail}</span>
                </span>
                <span className="font-mono text-[0.75rem] text-muted">
                  {e.period} <span className="ml-2 text-phosphor">{e.score}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
