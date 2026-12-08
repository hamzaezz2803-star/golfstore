/** Jour de la semaine au format de `Date.getDay()` : 0 = dimanche. */
export type JourSemaine = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Plage d'ouverture d'un jour, heures au format 24 h « HH:MM ». */
export interface PlageHoraire {
  jour: JourSemaine;
  ouverture: string;
  fermeture: string;
}

export interface Magasin {
  nom: string;
  adresse: string | null;
  ville: string | null;
  /** Format international sans espace, par exemple « +212612345678 ». */
  telephone: string | null;
  whatsapp: string | null;
  /** Adresse complète du compte, par exemple « https://www.instagram.com/… ». */
  instagram: string | null;
  /** Code de localisation Google (Plus Code). */
  codeLocalisation: string | null;
  email: string | null;
  lienItineraire: string | null;
  /** Adresse d'intégration de la carte Google Maps (iframe). */
  lienCarte: string | null;
  horaires: PlageHoraire[];
  raisonSociale: string | null;
  ice: string | null;
  rc: string | null;
}

export interface Photo {
  src: string;
  alt: string;
  largeur: number;
  hauteur: number;
}

export interface Categorie {
  id: string;
  nom: string;
  description: string;
  photo: Photo;
}

export interface Caracteristique {
  libelle: string;
  valeur: string;
}

export interface Produit {
  id: string;
  nom: string;
  categorie: string;
  description: string;
  caracteristiques: Caracteristique[];
  photo: Photo;
  /** Contenu d'exemple à remplacer par un vrai produit du magasin. */
  estExemple: boolean;
}

export interface Marque {
  nom: string;
  /** Logo officiel fourni par la marque ; sans logo, le nom est écrit en toutes lettres. */
  logo: Photo | null;
  /** Marque de présentation : à remplacer par une marque réellement distribuée. */
  estExemple: boolean;
}

export interface Service {
  titre: string;
  description: string;
  /** Service à confirmer par le magasin avant la mise en ligne. */
  estAConfirmer: boolean;
}

export interface PhotoGalerie extends Photo {
  legende: string;
}

export interface StatutOuverture {
  estOuvert: boolean;
  /** Heure du prochain changement (« 19:00 »), ou null si aucun cette semaine. */
  prochainChangement: string | null;
  /** Jour du prochain changement s'il n'a pas lieu aujourd'hui. */
  jourProchainChangement: JourSemaine | null;
}

export interface Avis {
  /** Prénom et initiale seulement, pour limiter les données personnelles affichées. */
  auteur: string;
  texte: string;
  /** Mention affichée sous l'avis, par exemple « Traduit de l'anglais ». */
  mention: string | null;
  /** Âge de l'avis tel qu'affiché par Google à la date du relevé, par exemple « il y a 2 ans ». */
  anciennete: string;
  /** Texte retraduit depuis une traduction : à remplacer par l'original avant la mise en ligne. */
  estAVerifier: boolean;
  reponseMagasin: string | null;
}

export interface ResumeAvis {
  note: number;
  nombre: number;
  source: string;
  dateReleve: string;
  lien: string;
}
