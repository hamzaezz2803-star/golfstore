import type { PhotoGalerie, Service } from "@/types";

/**
 * Services. Confirmés : ceux de la fiche Google (achat, retrait, livraison), la commande sur demande
 * (réponse du magasin à un avis) et le conseil (avis clients). Les autres restent à confirmer.
 */
const SERVICES: Service[] = [
  { titre: "Conseil personnalisé", description: "Un équipement choisi selon votre niveau, votre handicap et votre jeu, avec un suivi après l'achat.", estAConfirmer: false },
  { titre: "Commande sur demande", description: "Un modèle absent du magasin, y compris pour gaucher, peut être commandé pour vous.", estAConfirmer: false },
  { titre: "Retrait en magasin et livraison", description: "Passez récupérer votre commande au magasin ou faites-vous livrer.", estAConfirmer: false },
  { titre: "Essai avant achat", description: "Prendre le club en main et comparer plusieurs modèles avant de choisir.", estAConfirmer: true },
  { titre: "Entretien et grips", description: "Changement de grips et petites réparations sur vos clubs.", estAConfirmer: true },
];

/* Images extraites des vidéos du site et photos Unsplash (voir docs/licences.md). */
const GALERIE: PhotoGalerie[] = [
  { src: "/images/galerie/depart-driver.jpg", alt: "Golfeur au sommet de son swing au driver, balle sur le tee, étang en contrebas", legende: "Le départ", largeur: 2000, hauteur: 1333 },
  { src: "/images/galerie/coucher-soleil.jpg", alt: "Golfeuse en fin de swing au coucher du soleil, son sac posé à côté", legende: "Dernière lumière", largeur: 2000, hauteur: 3000 },
  { src: "/images/galerie/balle-trou.jpg", alt: "Balle de golf au bord du trou sur un green", legende: "Au bord du trou", largeur: 2000, hauteur: 1333 },
  { src: "/images/galerie/fers.jpg", alt: "Têtes de fers et de wedges rangées dans un sac", legende: "Les fers", largeur: 2000, hauteur: 1333 },
  { src: "/images/galerie/swing-sous-bois.jpg", alt: "Golfeur en fin de swing devant une rangée d'arbres", legende: "Le finish", largeur: 2000, hauteur: 2501 },
  { src: "/images/galerie/backswing.jpg", alt: "Golfeur en montée de swing sur un fairway ensoleillé", legende: "La montée", largeur: 2000, hauteur: 1333 },
  { src: "/images/galerie/balle-drapeau.jpg", alt: "Balle de golf posée contre le mât du drapeau", legende: "Au drapeau", largeur: 2000, hauteur: 1334 },
  { src: "/images/galerie/parcours-links.jpg", alt: "Parcours de links avec bunkers sous un ciel nuageux", legende: "Le parcours", largeur: 2000, hauteur: 3555 },
];

export function obtenirServices(): Service[] {
  return SERVICES;
}

export function obtenirGalerie(): PhotoGalerie[] {
  return GALERIE;
}
