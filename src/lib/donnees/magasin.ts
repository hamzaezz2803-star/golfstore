import type { Magasin } from "@/types";

/**
 * Informations du magasin. Les valeurs à null sont affichées « à compléter » :
 * rien n'est inventé (adresse, numéros, horaires, identifiants légaux).
 * Horaires : une ligne par plage, par exemple { jour: 1, ouverture: "10:00", fermeture: "19:00" }.
 */
const MAGASIN: Magasin = {
  nom: "Golf Store",
  adresse: null,
  ville: null,
  telephone: null,
  whatsapp: null,
  email: null,
  lienItineraire: null,
  horaires: [],
  raisonSociale: null,
  ice: null,
  rc: null,
};

export function obtenirMagasin(): Magasin {
  return MAGASIN;
}
