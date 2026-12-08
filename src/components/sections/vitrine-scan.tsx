"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ARC_DUREE_SCAN_MS } from "@/lib/constantes";
import type { Produit } from "@/types";

export const TAILLES_IMAGE_PRODUIT = "(max-width: 767px) 60vw, 380px";
const COURBE_SCAN = "cubic-bezier(.65,0,.35,1)";

/** Lance les trois animations du scan ; renvoie la promesse de fin de la révélation. */
function lancerScan(suivant: HTMLElement, grille: HTMLElement, ligne: HTMLElement) {
  // Animations réduites : le produit change sans scan.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return { fin: Promise.resolve(), annuler: () => undefined };
  }
  const revelation = suivant.animate(
    [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }],
    { duration: ARC_DUREE_SCAN_MS, easing: COURBE_SCAN, fill: "forwards" },
  );
  const animations = [
    revelation,
    grille.animate(
      [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0 0)", offset: 0.5 }, { clipPath: "inset(100% 0 0 0)" }],
      { duration: ARC_DUREE_SCAN_MS * 1.15, easing: COURBE_SCAN },
    ),
    ligne.animate(
      [
        { top: "0%", transform: "scaleX(.2)", opacity: 0 },
        { top: "6%", transform: "scaleX(1)", opacity: 1, offset: 0.08 },
        { top: "94%", transform: "scaleX(1)", opacity: 1, offset: 0.92 },
        { top: "100%", transform: "scaleX(.2)", opacity: 0 },
      ],
      { duration: ARC_DUREE_SCAN_MS, easing: COURBE_SCAN },
    ),
  ];
  return { fin: revelation.finished, annuler: () => animations.forEach((a) => a.cancel()) };
}

/** Grand cadre central : chaque nouveau produit est révélé par une ligne de scan descendante. */
export function VitrineScan({ produit }: { produit: Produit }) {
  const [actuel, setActuel] = useState<Produit | null>(null);
  const [suivant, setSuivant] = useState<Produit | null>(null);
  const [produitDemande, setProduitDemande] = useState<Produit | null>(null);
  const suivantRef = useRef<HTMLDivElement>(null);
  const grilleRef = useRef<HTMLDivElement>(null);
  const ligneRef = useRef<HTMLDivElement>(null);

  // Nouveau produit choisi : il devient la couche « suivante », révélée par le scan.
  if (produit !== produitDemande) {
    setProduitDemande(produit);
    setSuivant(produit);
  }

  useEffect(() => {
    if (!suivant || !suivantRef.current || !grilleRef.current || !ligneRef.current) return;
    const scan = lancerScan(suivantRef.current, grilleRef.current, ligneRef.current);
    let estAnnule = false;
    scan.fin
      .then(() => {
        if (estAnnule) return;
        setActuel(suivant);
        setSuivant(null);
      })
      .catch(() => undefined);
    return () => {
      estAnnule = true;
      scan.annuler();
    };
  }, [suivant]);

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-pin-clair shadow-[0_40px_80px_-40px_rgb(0_0_0/0.7)]">
      {actuel && (
        <Image src={actuel.photo.src} alt={actuel.photo.alt} fill sizes={TAILLES_IMAGE_PRODUIT} className="object-cover" />
      )}
      {suivant && (
        <div ref={suivantRef} className="absolute inset-0" style={{ clipPath: "inset(0 0 100% 0)" }}>
          <Image src={suivant.photo.src} alt="" fill sizes={TAILLES_IMAGE_PRODUIT} className="object-cover" />
        </div>
      )}
      <div ref={grilleRef} aria-hidden="true" className="grille-scan absolute inset-0" style={{ clipPath: "inset(0 0 100% 0)" }} />
      <div ref={ligneRef} aria-hidden="true" className="ligne-scan absolute -inset-x-[14%] h-0.5 opacity-0" />
    </div>
  );
}
