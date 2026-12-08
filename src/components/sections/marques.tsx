import Image from "next/image";
import { EnTeteSection } from "@/components/ui/en-tete-section";
import { TEXTES } from "@/contenu/fr";
import type { Marque } from "@/types";

interface MarquesProps {
  marques: Marque[];
  numero: number;
  total: number;
}

/** Grille fine de logos en monochrome ; ils reprennent leur couleur au survol. */
export function Marques({ marques, numero, total }: MarquesProps) {
  return (
    <section id="marques" data-trou aria-labelledby="marques-titre" className="border-t border-encre/10 py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <EnTeteSection id="marques" numero={numero} total={total} titre={TEXTES.marques.titre} intro={TEXTES.marques.intro} />
        <ul className="mt-14 grid grid-cols-2 border-t border-l border-encre/15 sm:grid-cols-3 lg:grid-cols-6">
          {marques.map((marque) => (
            <li key={marque.nom} className="flex aspect-[3/2] items-center justify-center border-r border-b border-encre/15 p-6">
              <Image
                src={marque.logo.src}
                alt={marque.logo.alt}
                width={marque.logo.largeur}
                height={marque.logo.hauteur}
                className="max-h-12 w-auto opacity-70 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
