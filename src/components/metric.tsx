import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { NumberTicker } from "./ui/number-ticker";

// A project's headline number, set in the display serif. It counts from `from` to `to`
// the first time it scrolls into view. Screen readers get the plain text.
export function Metric({ metric, className, size = "md" }: { metric: NonNullable<Project["metric"]>; className?: string; size?: "md" | "lg" | "xl" }) {
  const down = metric.from !== undefined && metric.from > metric.to;
  return (
    <span className={cn("block", className)}>
      <span className="sr-only">{metric.text}</span>
      <span
        aria-hidden="true"
        className={cn(
          "display block leading-none text-bright",
          size === "xl" ? "text-[clamp(3.5rem,7vw,5.5rem)]" : size === "lg" ? "text-[2.8rem]" : "text-[2.2rem]"
        )}
      >
        {metric.before}
        <NumberTicker
          value={down ? metric.from! : metric.to}
          startValue={down ? metric.to : (metric.from ?? 0)}
          direction={down ? "down" : "up"}
          decimalPlaces={metric.decimals ?? 0}
          delay={0.15}
          className="text-phosphor"
        />
        {metric.after && <span className="text-phosphor">{metric.after}</span>}
      </span>
      <span className="mt-2 block text-[0.8rem] text-muted">{metric.label}</span>
    </span>
  );
}
