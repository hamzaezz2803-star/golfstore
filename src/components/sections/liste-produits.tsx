"use client";

import { useState } from "react";
import { PackageSearch } from "lucide-react";
import { FicheProduit } from "@/components/sections/fiche-produit";
import { TEXTES } from "@/contenu/fr";
import { cn } from "@/lib/utils";
import type { Produit } from "@/types";

const CLASSE_FILTRE = "inline-flex min-h-11 items-center rounded-md border px-4 text-[15px] transition-colors duration-150";

/** Liste filtrable des produits ; le filtre ne garde que les catégories présentes. */
export function ListeProduits({ produits, whatsapp }: { produits: Produit[]; whatsapp: string | null }) {
  const { produits: textes } = TEXTES;
  const [categorie, setCategorie] = useState<string | null>(null);
  const categories = [...new Set(produits.map((p) => p.categorie))];
  const visibles = categorie ? produits.filter((p) => p.categorie === categorie) : produits;

  const filtre = (libelle: string, valeur: string | null) => (
    <button
      key={libelle}
      type="button"
      aria-pressed={categorie === valeur}
      onClick={() => setCategorie(valeur)}
      className={cn(
        CLASSE_FILTRE,
        categorie === valeur ? "border-encre bg-encre text-craie" : "border-encre/20 hover:border-encre",
      )}
    >
      {libelle}
    </button>
  );

  return (
    <>
      <div role="group" aria-label={textes.filtrer} className="flex flex-wrap gap-2">
        {filtre(textes.tous, null)}
        {categories.map((c) => filtre(c, c))}
      </div>
      <p className="chiffres mt-6 text-[15px] text-ardoise" aria-live="polite">
        {visibles.length} {visibles.length > 1 ? textes.resultats : textes.resultat}
      </p>

      {visibles.length === 0 ? (
        <div className="mt-10 flex flex-col items-start gap-5 border-t border-encre/15 pt-10">
          <PackageSearch aria-hidden="true" className="size-8 text-ardoise" />
          <p>{textes.aucun}</p>
          <button type="button" onClick={() => setCategorie(null)} className={cn(CLASSE_FILTRE, "border-encre/20 hover:border-encre")}>
            {textes.afficherTout}
          </button>
        </div>
      ) : (
        <ul className="mt-10 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((produit) => (
            <li key={produit.id}>
              <FicheProduit produit={produit} numero={produits.indexOf(produit) + 1} whatsapp={whatsapp} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
