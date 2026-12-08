import type { Magasin } from "@/types";

/**
 * Informations du magasin, relevées sur sa fiche Google (décembre 2026).
 * Les valeurs à null sont affichées « à compléter » : rien n'est inventé.
 * Horaires : une ligne par plage (0 = dimanche). Du mardi au dimanche de 10 h à 20 h, fermé le lundi.
 */
const JOURS_OUVERTS = [2, 3, 4, 5, 6, 0] as const;
const MAGASIN: Magasin = {
  nom: "Pro Golf Bouskoura",
  adresse: "Centre Commercial les Cyprès",
  ville: "Bouskoura",
  telephone: "+212771421441",
  whatsapp: null,
  instagram: null,
  email: null,
  codeLocalisation: "F9GW+PC Bouskoura",
  lienItineraire: "https://www.google.com/maps/search/?api=1&query=Pro%20Golf%20Bouskoura%2C%20Centre%20Commercial%20les%20Cypr%C3%A8s",
  lienCarte: "https://www.google.com/maps?q=Pro%20Golf%20Bouskoura%2C%20Centre%20Commercial%20les%20Cypr%C3%A8s%2C%20Bouskoura&hl=fr&z=16&output=embed",
  horaires: JOURS_OUVERTS.map((jour) => ({ jour, ouverture: "10:00", fermeture: "20:00" })),
  raisonSociale: null,
  ice: null,
  rc: null,
};

export function obtenirMagasin(): Magasin {
  return MAGASIN;
}
