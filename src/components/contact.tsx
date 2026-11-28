"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { person } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { RequestResumeButton } from "./hero-shortcuts";
import { DotField } from "./dot-field";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  }

  const links = [
    { label: "LinkedIn", href: person.links.linkedin },
    { label: "GitHub", href: person.links.github },
    { label: "LeetCode", href: person.links.leetcode },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 sm:py-32">
      <div className="flex items-baseline justify-between gap-6 border-t border-line pt-6">
        <p className="slate flex items-center gap-2 text-cream">
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-phosphor" />
          07 / contact
        </p>
        <p className="slate hidden text-muted md:block">Let&apos;s make it count</p>
      </div>

      <div className="relative mt-10 overflow-hidden py-20 text-center">
        <DotField className="pointer-events-none absolute inset-0 h-full w-full opacity-70" />
        <Reveal className="relative">
          <p className="slate text-phosphor">Open to APM and engineering roles</p>
          <h2 id="contact-title" className="display mx-auto mt-6 max-w-[20ch] text-[clamp(3rem,7.5vw,6.4rem)]">
            Tell me the role.
            <br />
            <em>I&apos;ll send the résumé for it.</em>
          </h2>
          <p className="mx-auto mt-8 max-w-[52ch] text-ink">
            Associate Product Manager roles, and software, machine learning and security engineering roles.
            Internships from January to June 2027, full-time after I graduate in 2027.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            <RequestResumeButton className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-[0.95rem] text-void transition-colors hover:bg-phosphor" />
            <a href={`mailto:${person.email}`} className="text-link text-[0.95rem]">
              {person.email} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button type="button" onClick={copy} className="slate text-muted hover:text-phosphor">
              <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
            </button>
          </div>
        </Reveal>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6">
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer" className="text-link text-[0.9rem]">
                {l.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          ))}
          <li>
            <a href={`tel:${person.phone.replace(/\s/g, "")}`} className="text-link text-[0.9rem]">
              {person.phone}
            </a>
          </li>
        </ul>
        <p className="slate text-muted">Bengaluru, India · remote or on-site</p>
      </div>
    </section>
  );
}
