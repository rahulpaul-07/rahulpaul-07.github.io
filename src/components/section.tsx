import { sections } from "@/data/portfolio";
import { cn } from "@/lib/utils";

// Every section opens with a numbered eyebrow (the number is its keyboard shortcut),
// a plain-language title and an optional one-line intro. The shell command that would
// "print" the section stays as a quiet nod for anyone who uses the terminal.
export function Section({
  id,
  command,
  title,
  intro,
  children,
  className,
}: {
  id: string;
  command?: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const index = sections.findIndex((s) => s.id === id);
  const label = sections[index]?.label ?? id;

  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative border-t border-line/70 py-20 sm:py-28", className)}>
      <div className="flex items-baseline justify-between gap-6 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">
        <p>
          {index >= 0 && <span className="text-phosphor">{String(index).padStart(2, "0")}</span>}
          <span className="mx-2 text-line">/</span>
          {label}
        </p>
        {command && (
          <p aria-hidden="true" className="hidden normal-case tracking-normal text-muted/60 md:block">
            <span className="text-phosphor-dim">$</span> {command}
          </p>
        )}
      </div>
      <h2
        id={`${id}-title`}
        className="mt-4 max-w-[24ch] font-display text-3xl font-semibold tracking-[-0.02em] text-bright sm:text-[2.6rem] sm:leading-[1.1]"
      >
        {title}
      </h2>
      {intro && <p className="mt-4 max-w-[62ch] text-[1.05rem] text-muted">{intro}</p>}
      <div className="mt-12">{children}</div>
    </section>
  );
}
