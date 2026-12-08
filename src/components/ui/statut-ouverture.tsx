"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { TEXTES } from "@/contenu/fr";
import { FUSEAU_HORAIRE_MAGASIN } from "@/lib/constantes";
import { calculerStatutOuverture, obtenirMomentLocal } from "@/lib/metier/horaires";
import { cn } from "@/lib/utils";
import type { PlageHoraire, StatutOuverture as Statut } from "@/types";

function decrireStatut(statut: Statut): string {
  const { statut: t, joursCourts } = TEXTES;
  if (statut.estOuvert) return `${t.ouvert} · ${t.fermeA} ${statut.prochainChangement}`;
  if (!statut.prochainChangement) return t.ferme;
  if (statut.jourProchainChangement === null) return `${t.ferme} · ${t.ouvreA} ${statut.prochainChangement}`;
  return `${t.ferme} · ${t.ouvre} ${joursCourts[statut.jourProchainChangement]} ${statut.prochainChangement}`;
}

/**
 * « Ouvert · ferme à 19:00 », calculé dans le navigateur à l'heure du magasin.
 * Calcul après le montage : l'heure ne peut pas être figée dans la page prérendue.
 */
export function StatutOuverture({ horaires, className }: { horaires: PlageHoraire[]; className?: string }) {
  const [statut, setStatut] = useState<Statut | null>(null);

  useEffect(() => {
    if (horaires.length === 0) return;
    const { jour, minutes } = obtenirMomentLocal(new Date(), FUSEAU_HORAIRE_MAGASIN);
    setStatut(calculerStatutOuverture(horaires, jour, minutes));
  }, [horaires]);

  if (!statut) return null;
  return (
    <p className={cn("chiffres inline-flex items-center gap-2 text-[15px]", className)}>
      <Clock aria-hidden="true" className="size-4" />
      <span>{decrireStatut(statut)}</span>
    </p>
  );
}
