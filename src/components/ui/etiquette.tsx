import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

/** Petite mention « Exemple » ou « À confirmer » : signale un contenu provisoire, avec icône et texte. */
export function Etiquette({ texte, className }: { texte: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm border border-attention/40 bg-attention/10 px-2 py-1 text-[14px] font-medium leading-none text-attention",
        className,
      )}
    >
      <Info aria-hidden="true" className="size-3.5" />
      {texte}
    </span>
  );
}
