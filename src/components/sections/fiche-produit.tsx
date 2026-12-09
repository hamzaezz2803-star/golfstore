import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { TEXTES } from "@/contenu/fr";
import { creerLienWhatsApp, creerLienTelephone } from "@/lib/metier/contact";
import type { Produit } from "@/types";

interface FicheProduitProps {
  produit: Produit;
  whatsapp: string | null;
  telephone: string | null;
}

/** Carte produit façon boutique de golf : photo carrée sur fond neutre, catégorie, nom, point clé, demande. */
export function FicheProduit({ produit, whatsapp, telephone }: FicheProduitProps) {
  const { selection, produits } = TEXTES;
  const lienDemande =
    creerLienWhatsApp(whatsapp, selection.messageWhatsApp + produit.nom) ?? (telephone ? creerLienTelephone(telephone) : "/#contact");
  const pointCle = produit.caracteristiques[0];

  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-[#e9e6dc]">
        <Image
          src={produit.photo.src}
          alt={produit.photo.alt}
          fill
          sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.05]"
        />
        <span className="absolute top-3 left-3 rounded-md bg-craie px-2.5 py-1 text-[14px] text-encre">{produit.categorie}</span>
      </div>
      <h3 className="mt-4 font-titre text-[21px] leading-snug md:text-[23px]">{produit.nom}</h3>
      <p className="mt-1 line-clamp-2 text-[16px] text-ardoise">{produit.description}</p>
      {pointCle && (
        <p className="chiffres mt-2 text-[15px] text-ardoise">
          {pointCle.libelle} : <span className="text-encre">{pointCle.valeur}</span>
        </p>
      )}
      <div className="mt-auto pt-4">
        <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-encre/10 pt-2">
          <span className="text-[15px] font-medium">{produits.prixEnMagasin}</span>
          <a
            href={lienDemande}
            className="inline-flex min-h-11 items-center gap-2 text-[15px] text-fairway underline-offset-4 hover:underline"
            aria-label={`${selection.demander} : ${produit.nom}`}
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            {selection.demander}
          </a>
        </div>
      </div>
    </article>
  );
}
