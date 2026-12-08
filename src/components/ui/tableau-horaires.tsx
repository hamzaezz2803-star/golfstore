"use client";

import { useEffect, useState } from "react";
import { TEXTES } from "@/contenu/fr";
import { FUSEAU_HORAIRE_MAGASIN } from "@/lib/constantes";
import { obtenirMomentLocal } from "@/lib/metier/horaires";
import { cn } from "@/lib/utils";
import type { JourSemaine, PlageHoraire } from "@/types";

/** Ordre d'affichage : du lundi au dimanche. */
const ORDRE_JOURS: JourSemaine[] = [1, 2, 3, 4, 5, 6, 0];

/** Horaires en carte de score, jour courant surligné (calculé dans le navigateur). */
export function TableauHoraires({ horaires }: { horaires: PlageHoraire[] }) {
  const [aujourdHui, setAujourdHui] = useState<JourSemaine | null>(null);

  useEffect(() => {
    setAujourdHui(obtenirMomentLocal(new Date(), FUSEAU_HORAIRE_MAGASIN).jour);
  }, []);

  return (
    <table className="w-full border-collapse text-[16px]">
      <caption className="sr-only">{TEXTES.contact.horaires}</caption>
      <tbody>
        {ORDRE_JOURS.map((jour) => {
          const plages = horaires.filter((p) => p.jour === jour);
          const estAujourdHui = jour === aujourdHui;
          return (
            <tr key={jour} className={cn("border-b border-craie/15", estAujourdHui && "bg-craie/10")}>
              <th scope="row" className="py-2.5 pr-4 pl-2 text-left font-normal capitalize">
                {TEXTES.jours[jour]}
                {estAujourdHui && <span className="libelle ml-3 text-[14px] text-mousse">{TEXTES.contact.aujourdHui}</span>}
              </th>
              <td className="chiffres py-2.5 pr-2 text-right text-[17px]">
                {plages.length === 0
                  ? TEXTES.contact.ferme
                  : plages.map((p) => `${p.ouverture} – ${p.fermeture}`).join(" · ")}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
