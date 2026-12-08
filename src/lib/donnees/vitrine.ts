import type { PhotoGalerie, Service } from "@/types";

/** Services à confirmer par le magasin ; seuls les services réellement proposés restent. */
const SERVICES: Service[] = [
  { titre: "Conseil personnalisé", description: "On regarde votre niveau, votre jeu et votre budget avant de proposer un équipement.", estAConfirmer: true },
  { titre: "Essai avant achat", description: "Prendre le club en main et comparer plusieurs modèles avant de choisir.", estAConfirmer: true },
  { titre: "Entretien et grips", description: "Changement de grips et petites réparations sur vos clubs.", estAConfirmer: true },
  { titre: "Commande sur demande", description: "Un modèle, une taille ou une couleur absente du magasin peut être commandé.", estAConfirmer: true },
];

/* Images extraites des vidéos du site et photos Unsplash (voir docs/licences.md). */
const GALERIE: PhotoGalerie[] = [
  { src: "/images/parcours/swing-1.jpg", alt: "Golfeuse à l'adresse sur l'aire de départ", legende: "L'adresse", largeur: 2400, hauteur: 1266 },
  { src: "/images/parcours/sac-1.jpg", alt: "Sac de golf et ses clubs vus du dessus sur le gazon", legende: "Le sac complet", largeur: 1280, hauteur: 720 },
  { src: "/images/parcours/swing-2.jpg", alt: "Golfeuse au moment de l'impact", legende: "L'impact", largeur: 2400, hauteur: 1266 },
  { src: "/images/parcours/joueur.jpg", alt: "Golfeur qui suit sa balle du regard en fin de swing", legende: "Suivre la balle", largeur: 1600, hauteur: 2400 },
  { src: "/images/parcours/sac-2.jpg", alt: "Têtes de clubs et balle sur le gazon", legende: "Les clubs", largeur: 1280, hauteur: 720 },
  { src: "/images/parcours/swing-3.jpg", alt: "Golfeuse en fin de swing", legende: "Le finish", largeur: 2400, hauteur: 1266 },
  { src: "/images/parcours/sac-3.jpg", alt: "Sac de golf posé sur le fairway", legende: "Sur le fairway", largeur: 1280, hauteur: 720 },
  { src: "/images/parcours/swing-4.jpg", alt: "Golfeuse qui regarde sa balle partir, arbres en arrière-plan", legende: "Le départ", largeur: 2400, hauteur: 1266 },
];

export function obtenirServices(): Service[] {
  return SERVICES;
}

export function obtenirGalerie(): PhotoGalerie[] {
  return GALERIE;
}
