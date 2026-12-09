import type { PhotoGalerie } from "@/types";

/**
 * Photos du magasin. Pour la démo : photos Unsplash (voir docs/licences.md), à remplacer
 * par les vraies photos du magasin, déposées dans public/images/magasin/.
 */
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

export function obtenirGalerie(): PhotoGalerie[] {
  return GALERIE;
}
