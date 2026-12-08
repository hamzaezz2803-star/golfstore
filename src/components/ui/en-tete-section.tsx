import type { ReactNode } from "react";
import { NumeroTrou } from "@/components/ui/numero-trou";
import { cn } from "@/lib/utils";

interface EnTeteSectionProps {
  id: string;
  numero: number;
  total: number;
  titre: ReactNode;
  intro?: string;
  surSombre?: boolean;
  className?: string;
}

/** Numéro de trou, titre (h2 relié à la section) et phrase d'introduction. */
export function EnTeteSection({ id, numero, total, titre, intro, surSombre = false, className }: EnTeteSectionProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <NumeroTrou numero={numero} total={total} libelle={typeof titre === "string" ? titre : ""} surSombre={surSombre} />
      <h2 id={`${id}-titre`} className="titre-section revele mt-6">
        {titre}
      </h2>
      {intro && (
        <p className={cn("mt-6 max-w-xl text-[18px] md:text-[20px]", surSombre ? "text-craie/80" : "text-ardoise")}>
          {intro}
        </p>
      )}
    </div>
  );
}
