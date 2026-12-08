"use client";

import { useSyncExternalStore } from "react";
import { FUSEAU_HORAIRE_MAGASIN } from "@/lib/constantes";
import { obtenirMomentLocal } from "@/lib/metier/horaires";

const INTERVALLE_MISE_A_JOUR_MS = 60_000;

type Moment = ReturnType<typeof obtenirMomentLocal>;
let dernierMoment: Moment | null = null;

/** Même objet tant que la minute ne change pas, comme l'exige useSyncExternalStore. */
function lireMoment(): Moment {
  const moment = obtenirMomentLocal(new Date(), FUSEAU_HORAIRE_MAGASIN);
  if (dernierMoment?.jour !== moment.jour || dernierMoment.minutes !== moment.minutes) {
    dernierMoment = moment;
  }
  return dernierMoment;
}

function sAbonner(prevenir: () => void) {
  const minuterie = setInterval(prevenir, INTERVALLE_MISE_A_JOUR_MS);
  return () => clearInterval(minuterie);
}

/**
 * Jour et minute actuels à l'heure du magasin, mis à jour chaque minute.
 * Null pendant le rendu serveur : l'heure ne doit pas être figée dans la page prérendue.
 */
export function useMomentMagasin(): Moment | null {
  return useSyncExternalStore(sAbonner, lireMoment, () => null);
}
