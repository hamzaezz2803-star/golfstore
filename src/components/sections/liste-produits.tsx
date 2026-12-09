"use client";

import { useState } from "react";
import { PackageSearch } from "lucide-react";
import { FicheProduit } from "@/components/sections/fiche-produit";
import { TEXTES } from "@/contenu/fr";
import { cn } from "@/lib/utils";
import type { Produit } from "@/types";

interface ListeProduitsProps {
  produits: Produit[];
  whatsapp: string | null;
  telephone: string | null;
  /** Nombre maximal de cartes affichées (vitrine de l'accueil). */
  limite?: number;
}

/** Onglets de catégories et grille de produits ; seules les catégories présentes ont un onglet. */
export function ListeProduits({ produits, whatsapp, telephone, limite }: ListeProduitsProps) {
  const { produits: textes } = TEXTES;
  const [categorie, setCategorie] = useState<string | null>(null);
  const categories = [...new Set(produits.map((p) => p.categorie))];
  const filtres = categorie ? produits.filter((p) => p.categorie === categorie) : produits;
  const visibles = limite ? filtres.slice(0, limite) : filtres;

  const onglet = (libelle: string, valeur: string | null) => (
    <button
      key={libelle}
      type="button"
      aria-pressed={categorie === valeur}
      onClick={() => setCategorie(valeur)}
      className={cn(
        "-mb-px inline-flex min-h-11 shrink-0 items-center border-b-2 px-1 text-[16px] transition-colors duration-150",
        categorie === valeur ? "border-drapeau text-encre" : "border-transparent text-ardoise hover:text-encre",
      )}
    >
      {libelle}
    </button>
  );

  return (
    <>
      <div className="md:flex md:items-end md:justify-between md:gap-8 md:border-b md:border-encre/15">
        <div role="group" aria-label={textes.filtrer} className="-mx-5 flex gap-6 overflow-x-auto overflow-y-hidden border-b border-encre/15 px-5 [scrollbar-width:none] md:mx-0 md:border-b-0 md:px-0">
          {onglet(textes.tous, null)}
          {categories.map((c) => onglet(c, c))}
        </div>
        <p className="chiffres mt-4 shrink-0 text-[15px] text-ardoise md:mt-0 md:pb-3" aria-live="polite">
          {filtres.length} {filtres.length > 1 ? textes.resultats : textes.resultat}
        </p>
      </div>

      {visibles.length === 0 ? (
        <div className="mt-10 flex flex-col items-start gap-5">
          <PackageSearch aria-hidden="true" className="size-8 text-ardoise" />
          <p>{textes.aucun}</p>
        </div>
      ) : (
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {visibles.map((produit) => (
            <li key={produit.id}>
              <FicheProduit produit={produit} whatsapp={whatsapp} telephone={telephone} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
