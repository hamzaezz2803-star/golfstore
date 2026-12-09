import type { Metadata } from "next";
import { ListeProduits } from "@/components/sections/liste-produits";
import { CourbesNiveau } from "@/components/ui/courbes-niveau";
import { TEXTES } from "@/contenu/fr";
import { obtenirProduits } from "@/lib/donnees/catalogue";
import { obtenirMagasin } from "@/lib/donnees/magasin";

export const metadata: Metadata = {
  title: TEXTES.produits.titre,
  description: TEXTES.produits.description,
};

export default function PageProduits() {
  const { produits: textes } = TEXTES;
  const magasin = obtenirMagasin();
  return (
    <>
      <header className="relative overflow-hidden border-b border-encre/10 pt-40 pb-16 md:pt-48 md:pb-20">
        <CourbesNiveau className="absolute inset-0 size-full text-fairway/15" graine={5} />
        <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
          <h1 className="titre-section max-w-4xl">{textes.titre}</h1>
          <p className="mt-6 max-w-xl text-[18px] text-ardoise md:text-[20px]">{textes.intro}</p>
        </div>
      </header>
      <section aria-label={textes.titre} className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <ListeProduits produits={obtenirProduits()} whatsapp={magasin.whatsapp} telephone={magasin.telephone} />
      </section>
    </>
  );
}
