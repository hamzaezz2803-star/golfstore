import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Etiquette } from "@/components/ui/etiquette";
import { LienBouton } from "@/components/ui/lien-bouton";
import { TEXTES } from "@/contenu/fr";
import { creerLienWhatsApp } from "@/lib/metier/contact";
import type { Produit } from "@/types";

interface FicheProduitProps {
  produit: Produit;
  numero: number;
  whatsapp: string | null;
}

/** Un produit de la liste, façon page de carnet : photo, nom, caractéristiques, demande en magasin. */
export function FicheProduit({ produit, numero, whatsapp }: FicheProduitProps) {
  const { selection, commun } = TEXTES;
  const lienDemande = creerLienWhatsApp(whatsapp, selection.messageWhatsApp + produit.nom) ?? "/#contact";

  return (
    <article className="flex h-full flex-col border-t border-encre/15 pt-5">
      <p className="chiffres flex justify-between text-[15px]">
        <span className="text-drapeau">{String(numero).padStart(2, "0")}</span>
        <span className="text-ardoise">{produit.categorie}</span>
      </p>
      <div className="relative mt-4 aspect-[4/5] overflow-hidden rounded-md bg-sable">
        <Image
          src={produit.photo.src}
          alt={produit.photo.alt}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transition-transform duration-200 ease-(--ease-golf) hover:scale-[1.03]"
        />
      </div>
      <h2 className="mt-5 font-titre text-[30px] leading-tight">{produit.nom}</h2>
      {produit.estExemple && <Etiquette texte={commun.exemple} className="mt-2 w-fit" />}
      <p className="mt-3 text-[16px] text-ardoise">{produit.description}</p>
      <dl className="mt-4 grid grid-cols-2 border-y border-encre/15">
        {produit.caracteristiques.map((c) => (
          <div key={c.libelle} className="py-3 pr-3">
            <dt className="libelle text-ardoise">{c.libelle}</dt>
            <dd className="chiffres mt-1 text-[19px]">{c.valeur}</dd>
          </div>
        ))}
      </dl>
      <LienBouton
        href={lienDemande}
        variante="contour"
        className="mt-6 self-start"
        icone={<MessageCircle aria-hidden="true" className="size-4" />}
      >
        {selection.demander}
      </LienBouton>
    </article>
  );
}
