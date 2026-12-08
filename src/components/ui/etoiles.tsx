import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

const NOMBRE_ETOILES = 5;

/** Étoiles remplies selon la note (décorative : la note est toujours écrite en chiffres à côté). */
export function Etoiles({ note, className }: { note: number; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("relative inline-flex", className)}>
      <span className="flex gap-1 text-current/25">
        {Array.from({ length: NOMBRE_ETOILES }, (_, i) => (
          <Star key={i} className="size-6" />
        ))}
      </span>
      <span className="absolute inset-y-0 left-0 flex gap-1 overflow-hidden" style={{ width: `${(note / NOMBRE_ETOILES) * 100}%` }}>
        {Array.from({ length: NOMBRE_ETOILES }, (_, i) => (
          <Star key={i} className="size-6 shrink-0 fill-current" />
        ))}
      </span>
    </span>
  );
}
