import type { Categorie, Marque, Produit } from "@/types";

/* Photos : Unsplash (licence Unsplash), voir docs/licences.md. */

const CATEGORIES: Categorie[] = [
  { id: "clubs", nom: "Clubs", description: "Drivers, bois, hybrides, fers, wedges et putters.", photo: { src: "/images/categories/clubs.jpg", alt: "Deux wedges posés sur le gazon", largeur: 1600, hauteur: 2400 } },
  { id: "balles", nom: "Balles", description: "Balles de jeu et d'entraînement, à l'unité ou par boîte.", photo: { src: "/images/categories/balles.jpg", alt: "Un tas de balles de golf blanches", largeur: 1600, hauteur: 1604 } },
  { id: "sacs", nom: "Sacs", description: "Sacs trépied, sacs chariot et housses de voyage.", photo: { src: "/images/categories/sacs.jpg", alt: "Un sac de golf sur un chariot au bord du parcours", largeur: 1600, hauteur: 2400 } },
  { id: "chaussures", nom: "Chaussures", description: "Avec ou sans crampons, pour le parcours et l'entraînement.", photo: { src: "/images/categories/chaussures.jpg", alt: "Chaussures de golf blanches sur le green", largeur: 1600, hauteur: 1067 } },
  { id: "vetements", nom: "Vêtements", description: "Polos, pantalons, couches chaudes et vêtements de pluie.", photo: { src: "/images/categories/vetements.jpg", alt: "Gant de golf glissé dans la poche d'un pantalon", largeur: 1600, hauteur: 1220 } },
  { id: "accessoires", nom: "Accessoires", description: "Gants, casquettes, tees, marqueurs et housses de clubs.", photo: { src: "/images/categories/accessoires.jpg", alt: "Casquette, gant et tees posés sur l'herbe", largeur: 1600, hauteur: 1067 } },
  { id: "entrainement", nom: "Entraînement", description: "Tapis de putting, filets et aides au swing.", photo: { src: "/images/categories/entrainement.jpg", alt: "Quatre balles de golf au fond d'un trou", largeur: 1600, hauteur: 1200 } },
];

/** Produits d'exemple, à remplacer par la vraie sélection du magasin (estExemple: false). */
const PRODUITS: Produit[] = [
  { id: "fers", nom: "Série de fers", categorie: "Clubs", description: "Une série complète, du fer 5 au pitching wedge.", caracteristiques: [{ libelle: "Composition", valeur: "5 à PW" }, { libelle: "Tige", valeur: "Acier" }], photo: { src: "/images/produits/fers.jpg", alt: "Têtes de fers rangées dans un sac", largeur: 1600, hauteur: 1067 }, estExemple: true },
  { id: "wedge", nom: "Wedge", categorie: "Clubs", description: "Pour les approches, les sorties de bunker et le petit jeu.", caracteristiques: [{ libelle: "Loft", valeur: "56°" }, { libelle: "Usage", valeur: "Bunker" }], photo: { src: "/images/produits/wedge.jpg", alt: "Wedge posé derrière une balle sur le gazon", largeur: 1600, hauteur: 1033 }, estExemple: true },
  { id: "balle", nom: "Balles de jeu", categorie: "Balles", description: "Une balle à choisir selon la vitesse de swing et le toucher recherché.", caracteristiques: [{ libelle: "Conditionnement", valeur: "Boîte de 12" }], photo: { src: "/images/produits/balle.jpg", alt: "Balle de golf posée sur un tee", largeur: 1600, hauteur: 1096 }, estExemple: true },
  { id: "sac-trepied", nom: "Sac trépied", categorie: "Sacs", description: "Léger, à porter sur le parcours, avec pieds dépliables.", caracteristiques: [{ libelle: "Séparations", valeur: "14" }], photo: { src: "/images/produits/sac-trepied.jpg", alt: "Sac de golf avec ses clubs et leurs housses", largeur: 1600, hauteur: 1067 }, estExemple: true },
  { id: "chaussures", nom: "Chaussures de golf", categorie: "Chaussures", description: "Une semelle sans crampons, du parcours au practice.", caracteristiques: [{ libelle: "Semelle", valeur: "Sans crampons" }], photo: { src: "/images/produits/chaussures.jpg", alt: "Chaussures de golf blanches à côté d'un sac", largeur: 1600, hauteur: 2400 }, estExemple: true },
  { id: "gant", nom: "Gant de golf", categorie: "Accessoires", description: "Pour une prise de club stable, même par temps chaud.", caracteristiques: [{ libelle: "Matière", valeur: "Cuir" }], photo: { src: "/images/produits/gant.jpg", alt: "Gant de golf blanc et noir suspendu", largeur: 1600, hauteur: 1067 }, estExemple: true },
  { id: "putting", nom: "Kit de putting", categorie: "Entraînement", description: "Pour travailler le putting à la maison ou au bureau.", caracteristiques: [{ libelle: "Usage", valeur: "Intérieur" }], photo: { src: "/images/produits/putting.jpg", alt: "Putter et balles sur un tapis d'entraînement", largeur: 1600, hauteur: 1143 }, estExemple: true },
];

/**
 * Marques du bandeau. Pour la présentation : liste d'exemple, à remplacer par les marques
 * réellement distribuées (estExemple: false) et, si possible, leurs logos officiels.
 */
const MARQUES: Marque[] = ["Titleist", "Callaway", "TaylorMade", "Ping", "Cobra", "Cleveland", "FootJoy", "Mizuno"].map((nom) => ({
  nom,
  logo: null,
  estExemple: true,
}));

export function obtenirCategories(): Categorie[] {
  return CATEGORIES;
}

export function obtenirProduits(): Produit[] {
  return PRODUITS;
}

/** Produits mis en avant dans l'arc de l'accueil (pour l'instant, toute la liste). */
export function obtenirProduitsSelection(): Produit[] {
  return PRODUITS;
}

export function obtenirMarques(): Marque[] {
  return MARQUES;
}
