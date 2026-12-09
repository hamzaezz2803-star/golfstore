/** Les règles du golf limitent un sac à 14 clubs (règle 4.1b). */
export const MAX_CLUBS_SAC = 14;

export interface LigneSac {
  nom: string;
  nombre: number;
}

export interface BilanSac {
  total: number;
  placesLibres: number;
  /** Une case par place du sac : true si un club l'occupe. */
  cases: boolean[];
}

/** Compte les clubs d'une composition et vérifie qu'elle respecte la limite des 14 clubs. */
export function calculerBilanSac(lignes: LigneSac[]): BilanSac {
  const total = lignes.reduce((somme, ligne) => somme + ligne.nombre, 0);
  if (lignes.some((ligne) => !Number.isInteger(ligne.nombre) || ligne.nombre < 1)) {
    throw new Error("Chaque ligne du sac doit compter au moins un club entier.");
  }
  if (total > MAX_CLUBS_SAC) {
    throw new Error(`Un sac ne peut pas dépasser ${MAX_CLUBS_SAC} clubs (${total} demandés).`);
  }
  return {
    total,
    placesLibres: MAX_CLUBS_SAC - total,
    cases: Array.from({ length: MAX_CLUBS_SAC }, (_, index) => index < total),
  };
}
