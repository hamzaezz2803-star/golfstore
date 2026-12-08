import type { Avis, ResumeAvis } from "@/types";

/** Note et nombre d'avis relevés sur la fiche Google du magasin. À mettre à jour régulièrement. */
const RESUME: ResumeAvis = {
  note: 4.7,
  nombre: 17,
  source: "Google",
  dateReleve: "décembre 2026",
  lien: "https://www.google.com/maps/search/?api=1&query=Pro%20Golf%20Bouskoura%2C%20Centre%20Commercial%20les%20Cypr%C3%A8s",
};

/**
 * Avis publics de la fiche Google. L'avis de Noureddine et la réponse du magasin ont été écrits
 * en français : le texte ci-dessous est retraduit et doit être remplacé par l'original.
 */
const AVIS: Avis[] = [
  {
    auteur: "Noureddine E.",
    texte:
      "Mon fournisseur de matériel de golf depuis le début. J'ai trouvé un vrai expert et un conseiller impliqué, très attentif à l'équipement optimal selon le handicap, avec en plus un service après-vente personnalisé, très proche de ses clients.",
    anciennete: "il y a 1 an",
    mention: null,
    estAVerifier: true,
    reponseMagasin: null,
  },
  {
    auteur: "Michael B.",
    texte: "Un service fantastique et un excellent choix, même pour un gaucher ! Je recommande vivement !",
    anciennete: "il y a 2 ans",
    mention: "Traduit de l'anglais",
    estAVerifier: false,
    reponseMagasin: "Merci Michael, si vous avez d'autres besoins pour gaucher, nous pouvons aussi vous les commander.",
  },
];

export function obtenirResumeAvis(): ResumeAvis {
  return RESUME;
}

export function obtenirAvis(): Avis[] {
  return AVIS;
}
