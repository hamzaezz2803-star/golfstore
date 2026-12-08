import { ArcSelection } from "@/components/sections/arc-selection";
import { EnTeteSection } from "@/components/ui/en-tete-section";
import { LienBouton } from "@/components/ui/lien-bouton";
import { VideoFond } from "@/components/ui/video-fond";
import { TEXTES } from "@/contenu/fr";
import type { Produit } from "@/types";

interface SelectionProps {
  produits: Produit[];
  whatsapp: string | null;
  numero: number;
  total: number;
}

/** Trou 04 : bandeau vidéo du sac, puis l'arc de la sélection, sur fond sombre. */
export function Selection({ produits, whatsapp, numero, total }: SelectionProps) {
  return (
    <section id="selection" data-trou aria-labelledby="selection-titre" className="sur-sombre relative overflow-hidden bg-pin text-craie">
      <div className="relative h-[46svh] min-h-[320px] overflow-hidden">
        <VideoFond
          sources={[{ src: "/videos/sac-1280.mp4" }]}
          affiche="/videos/sac-affiche.webp"
          classeBouton="right-5 bottom-5 md:right-10"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-pin/55" />
        <p className="absolute inset-x-0 bottom-10 mx-auto max-w-[1440px] px-5 font-titre text-[clamp(1.8rem,4.4vw,4rem)] leading-tight italic md:px-10">
          {TEXTES.selection.bandeau}
        </p>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-24 md:px-10 md:pt-28 md:pb-32">
        <EnTeteSection
          id="selection"
          numero={numero}
          total={total}
          titre={TEXTES.selection.titre}
          intro={TEXTES.selection.intro}
          surSombre
        />
        <div className="mt-6 md:-mt-10">
          <ArcSelection produits={produits} whatsapp={whatsapp} />
        </div>
        <div className="mt-14 flex justify-center border-t border-craie/15 pt-10">
          <LienBouton href="/produits" variante="contour-sombre" avecFleche>
            {TEXTES.produits.voirTous}
          </LienBouton>
        </div>
      </div>
    </section>
  );
}
