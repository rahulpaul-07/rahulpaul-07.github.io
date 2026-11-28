import { Code2, ShieldCheck, Target } from "lucide-react";
import { lenses, type Lens } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export const LENS_STYLE: Record<Lens, { text: string; border: string; bg: string; icon: React.ComponentType<{ className?: string }> }> = {
  product: { text: "text-sky", border: "border-sky/35", bg: "bg-sky/[0.07]", icon: Target },
  engineering: { text: "text-phosphor", border: "border-phosphor/35", bg: "bg-phosphor/[0.07]", icon: Code2 },
  security: { text: "text-coral", border: "border-coral/35", bg: "bg-coral/[0.07]", icon: ShieldCheck },
};

export function LensTag({ lens, className }: { lens: Lens; className?: string }) {
  const s = LENS_STYLE[lens];
  const Icon = s.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.66rem] uppercase tracking-[0.08em]",
        s.text,
        s.border,
        s.bg,
        className
      )}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {lenses[lens].label}
    </span>
  );
}
