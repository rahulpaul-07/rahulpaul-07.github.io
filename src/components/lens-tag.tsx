import { Code2, ShieldCheck, Target } from "lucide-react";
import { lenses, type Lens } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export const LENS_STYLE: Record<Lens, { text: string; dot: string; border: string; icon: React.ComponentType<{ className?: string }> }> = {
  product: { text: "text-sky", dot: "bg-sky", border: "border-sky/30", icon: Target },
  engineering: { text: "text-sage", dot: "bg-sage", border: "border-sage/30", icon: Code2 },
  security: { text: "text-coral", dot: "bg-coral", border: "border-coral/30", icon: ShieldCheck },
};

// A quiet label: a coloured square and the lens name, in the same slate style as the section labels.
export function LensTag({ lens, className }: { lens: Lens; className?: string }) {
  const s = LENS_STYLE[lens];
  return (
    <span className={cn("slate inline-flex items-center gap-1.5 text-cream", className)}>
      <span aria-hidden="true" className={cn("inline-block h-1.5 w-1.5", s.dot)} />
      {lenses[lens].label}
    </span>
  );
}
