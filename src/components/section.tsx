import { sections } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

// Every section opens with a slate (orange square, number, name; the number is its
// keyboard shortcut), a small label on the right, and a two-line serif headline whose
// second line is italic. An optional intro sits to the right of the headline.
export function Section({
  id,
  label,
  title,
  italic,
  intro,
  children,
  className,
}: {
  id: string;
  label?: string;
  title: string;
  italic?: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const index = sections.findIndex((s) => s.id === id);
  const name = sections[index]?.label ?? id;

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative py-24 sm:py-32", className)}>
      <div className="flex items-baseline justify-between gap-6 border-t border-line pt-6">
        <p className="slate flex items-center gap-2 text-cream">
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-phosphor" />
          {index >= 0 && <span>{String(index + 1).padStart(2, "0")} /</span>}
          {name}
        </p>
        {label && <p className="slate hidden text-muted md:block">{label}</p>}
      </div>

      <div className={cn("mt-14 grid items-end gap-8", intro && "lg:grid-cols-[1.4fr_1fr]")}>
        <Reveal>
          <h2 id={`${id}-title`} className="display text-[clamp(2.8rem,6.4vw,5.4rem)]">
            {title}
            {italic && (
              <>
                <br />
                <em>{italic}</em>
              </>
            )}
          </h2>
        </Reveal>
        {intro && (
          <Reveal delay={0.15} className="max-w-[40ch] text-[1.02rem] leading-relaxed text-ink lg:justify-self-end">
            {intro}
          </Reveal>
        )}
      </div>
      <div className="mt-16">{children}</div>
    </section>
  );
}
