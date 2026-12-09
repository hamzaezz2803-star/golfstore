import { ListeProduits } from "@/components/sections/liste-produits";
import { EnTeteSection } from "@/components/ui/en-tete-section";
import { Etiquette } from "@/components/ui/etiquette";
import { LienBouton } from "@/components/ui/lien-bouton";
import { TEXTES } from "@/contenu/fr";
import type { Produit } from "@/types";

interface VitrineProduitsProps {
  produits: Produit[];
  whatsapp: string | null;
  telephone: string | null;
  numero: number;
  total: number;
}

const NOMBRE_ACCUEIL = 4;

/** Vitrine de l'accueil : onglets de catégories et une rangée de produits, puis la boutique complète. */
export function VitrineProduits({ produits, whatsapp, telephone, numero, total }: VitrineProduitsProps) {
  const { produits: textes, commun } = TEXTES;
  return (
    <section id="produits" data-trou aria-labelledby="produits-titre" className="py-16 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <EnTeteSection id="produits" numero={numero} total={total} titre={textes.titre} intro={textes.introAccueil} />
          {produits.some((p) => p.estExemple) && <Etiquette texte={commun.exemple} />}
        </div>
        <div className="mt-10 md:mt-12">
          <ListeProduits produits={produits} whatsapp={whatsapp} telephone={telephone} limite={NOMBRE_ACCUEIL} />
        </div>
        <LienBouton href="/produits" variante="contour" className="mt-12" avecFleche>
          {textes.voirTous}
        </LienBouton>
      </div>
    </section>
  );
}
