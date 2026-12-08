"use client";

import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import { EnTeteSection } from "@/components/ui/en-tete-section";
import { Etiquette } from "@/components/ui/etiquette";
import { TEXTES } from "@/contenu/fr";
import { cn } from "@/lib/utils";
import type { Marque } from "@/types";

interface MarquesProps {
  marques: Marque[];
  numero: number;
  total: number;
}

function ListeMarques({ marques, copie = false }: { marques: Marque[]; copie?: boolean }) {
  return (
    <ul aria-hidden={copie || undefined} className="flex shrink-0 items-center">
      {marques.map((marque) => (
        <li key={marque.nom} className="flex items-center gap-10 pr-10 md:gap-16 md:pr-16">
          {marque.logo ? (
            <Image src={marque.logo.src} alt={copie ? "" : marque.logo.alt} width={marque.logo.largeur} height={marque.logo.hauteur} className="h-10 w-auto opacity-80 grayscale" />
          ) : (
            <span className="font-titre text-[clamp(2.25rem,5vw,4rem)] leading-none tracking-[-0.02em] whitespace-nowrap">{marque.nom}</span>
          )}
          <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-drapeau" />
        </li>
      ))}
    </ul>
  );
}

/** Bandeau des marques qui défile en continu ; pause au survol, au clavier et par bouton. */
export function Marques({ marques, numero, total }: MarquesProps) {
  const [enPause, setEnPause] = useState(false);
  const { marques: textes, commun } = TEXTES;
  const sontDesExemples = marques.some((marque) => marque.estExemple);

  return (
    <section id="marques" data-trou aria-labelledby="marques-titre" className="border-t border-encre/10 py-24 md:py-32">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-5 md:px-10">
        <EnTeteSection id="marques" numero={numero} total={total} titre={textes.titre} intro={textes.intro} />
        <div className="flex items-center gap-4">
          {sontDesExemples && <Etiquette texte={commun.exemple} />}
          <button
            type="button"
            onClick={() => setEnPause((valeur) => !valeur)}
            aria-pressed={enPause}
            className="bandeau-bouton inline-flex size-11 items-center justify-center rounded-lg border border-encre/30 transition-colors hover:border-encre"
          >
            {enPause ? <Play aria-hidden="true" className="size-4" /> : <Pause aria-hidden="true" className="size-4" />}
            <span className="sr-only">{enPause ? textes.lecture : textes.pause}</span>
          </button>
        </div>
      </div>

      <div
        role="region"
        aria-label={textes.bandeau}
        className={cn("bandeau mt-14 overflow-hidden border-y border-encre/15 py-8 md:py-10", enPause && "bandeau-pause")}
      >
        <div className="bandeau-piste flex w-max">
          <ListeMarques marques={marques} />
          <ListeMarques marques={marques} copie />
        </div>
      </div>
    </section>
  );
}
