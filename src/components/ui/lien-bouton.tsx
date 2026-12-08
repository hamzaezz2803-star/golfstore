import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variante = "principal" | "contour" | "fantome" | "principal-sombre" | "contour-sombre";

const STYLES: Record<Variante, string> = {
  principal: "bg-fairway text-craie hover:bg-fairway-fonce",
  contour: "border border-encre/30 text-encre hover:border-encre",
  fantome: "text-encre underline-offset-[6px] hover:underline",
  "principal-sombre": "bg-mousse text-pin hover:bg-sable",
  "contour-sombre": "border border-craie/40 text-craie hover:border-craie",
};

interface LienBoutonProps extends Omit<ComponentProps<"a">, "href"> {
  href: string;
  variante?: Variante;
  avecFleche?: boolean;
  icone?: ReactNode;
}

/** Lien présenté comme un bouton (rayon 6 px, jamais en pilule). Liens externes ouverts dans un nouvel onglet. */
export function LienBouton({
  href,
  variante = "principal",
  avecFleche = false,
  icone,
  className,
  children,
  ...props
}: LienBoutonProps) {
  const estExterne = href.startsWith("http");
  const classes = cn(
    "group inline-flex min-h-11 items-center justify-center gap-2.5 rounded-md px-5 py-2.5 text-[15px] font-medium transition-colors duration-150",
    STYLES[variante],
    className,
  );
  const contenu = (
    <>
      {icone}
      {children}
      {avecFleche && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-150 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (estExterne) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {contenu}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {contenu}
    </Link>
  );
}
