"use client";

import Image from "next/image";
import type { KeyboardEvent } from "react";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { TAILLES_IMAGE_PRODUIT, VitrineScan } from "@/components/sections/vitrine-scan";
import { Etiquette } from "@/components/ui/etiquette";
import { LienBouton } from "@/components/ui/lien-bouton";
import { TEXTES } from "@/contenu/fr";
import { useArc } from "@/hooks/use-arc";
import { creerLienWhatsApp } from "@/lib/metier/contact";
import type { Produit } from "@/types";

const CLASSE_FLECHE =
  "inline-flex size-12 shrink-0 items-center justify-center rounded-md border border-craie/30 text-craie transition-colors hover:border-craie hover:bg-craie/10";

/** L'arc de produits (adapté de « VirtualFit ») : on fait tourner l'anneau, la vitrine centrale scanne le produit. */
export function ArcSelection({ produits, whatsapp }: { produits: Produit[]; whatsapp: string | null }) {
  const { sceneRef, enregistrerCarte, gestionnaires, avancer, indexAffiche, total } = useArc(produits.length);
  const produit = produits[indexAffiche];
  const { selection, commun } = TEXTES;
  const lienDemande = creerLienWhatsApp(whatsapp, selection.messageWhatsApp + produit.nom) ?? "/#contact";

  const surClavier = (evenement: KeyboardEvent) => {
    if (evenement.key !== "ArrowLeft" && evenement.key !== "ArrowRight") return;
    evenement.preventDefault();
    avancer(evenement.key === "ArrowRight" ? 1 : -1);
  };

  return (
    <div role="region" aria-roledescription="carrousel" aria-label={selection.carrousel}>
      <div
        ref={sceneRef}
        tabIndex={0}
        onKeyDown={surClavier}
        {...gestionnaires}
        onPointerCancel={gestionnaires.onPointerUp}
        className="relative isolate h-[min(78svh,720px)] min-h-[440px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
      >
        {Array.from({ length: total }, (_, index) => {
          const p = produits[index % produits.length];
          return (
            <div
              key={index}
              ref={enregistrerCarte(index)}
              data-carte={index}
              aria-hidden="true"
              className="invisible absolute top-1/2 left-1/2 w-[min(30vw,150px)] will-change-transform md:w-[min(13vw,28vh)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-pin-clair ring-1 ring-craie/15">
                <Image src={p.photo.src} alt="" fill sizes={TAILLES_IMAGE_PRODUIT} className="pointer-events-none object-cover" draggable={false} />
              </div>
              <p className="mt-3 text-[14px] text-craie/90">{p.nom}</p>
              <p className="chiffres text-[14px] text-mousse">{p.categorie}</p>
            </div>
          );
        })}
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-[150] w-[min(58vw,260px)] -translate-x-1/2 -translate-y-1/2 md:w-[min(26vw,46vh,380px)]">
          <VitrineScan produit={produit} />
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-3xl items-start gap-4 md:gap-8">
        <button type="button" onClick={() => avancer(-1)} aria-label={selection.precedent} className={CLASSE_FLECHE}>
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <div className="flex-1 text-center" aria-live="polite">
          <p className="chiffres text-[15px] text-mousse">
            {String(indexAffiche + 1).padStart(2, "0")} / {String(produits.length).padStart(2, "0")} · {produit.categorie}
          </p>
          <h3 className="mt-2 font-titre text-[32px] leading-tight md:text-[40px]">
            <span className="sr-only">{selection.annonce}</span>
            {produit.nom}
          </h3>
          {produit.estExemple && <Etiquette texte={commun.exemple} className="mt-3 border-sable/40 bg-sable/10 text-sable" />}
          <p className="mx-auto mt-4 max-w-md text-craie/80">{produit.description}</p>
          <dl className="mx-auto mt-5 flex max-w-md justify-center divide-x divide-craie/20 border-y border-craie/20">
            {produit.caracteristiques.map((c) => (
              <div key={c.libelle} className="px-5 py-3">
                <dt className="libelle text-[14px] text-sable">{c.libelle}</dt>
                <dd className="chiffres mt-1 text-[20px]">{c.valeur}</dd>
              </div>
            ))}
          </dl>
          <LienBouton href={lienDemande} variante="principal-sombre" className="mt-7" icone={<MessageCircle aria-hidden="true" className="size-4" />}>
            {selection.demander}
          </LienBouton>
        </div>
        <button type="button" onClick={() => avancer(1)} aria-label={selection.suivant} className={CLASSE_FLECHE}>
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}
