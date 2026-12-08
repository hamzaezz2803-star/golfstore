import { TEXTES } from "@/contenu/fr";
import { cn } from "@/lib/utils";

interface NumeroTrouProps {
  numero: number;
  total: number;
  libelle: string;
  surSombre?: boolean;
  className?: string;
}

/** Repère de section façon carnet de parcours : « Trou 03 / 08 · Catégories ». */
export function NumeroTrou({ numero, total, libelle, surSombre = false, className }: NumeroTrouProps) {
  const formater = (n: number) => String(n).padStart(2, "0");
  return (
    <p className={cn("libelle flex items-center gap-3", surSombre ? "text-sable" : "text-ardoise", className)}>
      <span className={cn("chiffres text-[15px]", surSombre ? "text-mousse" : "text-drapeau")}>
        {TEXTES.commun.trou} {formater(numero)}
        <span className="opacity-60"> / {formater(total)}</span>
      </span>
      <span aria-hidden="true" className="h-px w-8 bg-current opacity-40" />
      <span>{libelle}</span>
    </p>
  );
}
