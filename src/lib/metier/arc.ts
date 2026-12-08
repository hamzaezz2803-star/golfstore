/**
 * Géométrie de l'arc de la sélection : où placer chaque carte selon sa distance
 * à la carte centrale. Fonctions pures, sans DOM, pour pouvoir les tester.
 */

/** Écart horizontal (fraction de la largeur de scène) pour 0, 1, 2… cartes du centre. */
const ECARTS_BUREAU = [0, 0.215, 0.345, 0.432, 0.49, 0.52, 0.535, 0.545];
const ECARTS_MOBILE = [0, 0.36, 0.5, 0.56, 0.6, 0.62, 0.63, 0.64];

const DISTANCE_DEBUT_FONDU = 3.4;
const LONGUEUR_FONDU = 0.8;

export interface PlacementCarte {
  x: number;
  z: number;
  echelle: number;
  rotationY: number;
  opacite: number;
  flou: number;
  ordre: number;
}

export function ecartsArc(estMobile: boolean) {
  return estMobile ? ECARTS_MOBILE : ECARTS_BUREAU;
}

/** Distance signée la plus courte entre une carte et la position, sur un anneau de `total` cartes. */
export function distanceSurAnneau(index: number, position: number, total: number): number {
  const moitie = total / 2;
  return ((((index - position + moitie) % total) + total) % total) - moitie;
}

function interpolerEcart(distance: number, ecarts: number[]): number {
  const bas = Math.min(Math.floor(distance), ecarts.length - 1);
  const haut = Math.min(bas + 1, ecarts.length - 1);
  return ecarts[bas] + (ecarts[haut] - ecarts[bas]) * (distance - bas);
}

export function calculerPlacementCarte(
  decalage: number,
  largeurScene: number,
  estMobile: boolean,
): PlacementCarte {
  const distance = Math.abs(decalage);
  const sens = Math.sign(decalage);
  const x = sens * interpolerEcart(distance, ecartsArc(estMobile)) * largeurScene;

  // Derrière la vitrine centrale, la carte rapetisse et s'efface.
  if (distance < 1) {
    return {
      x,
      z: -260 * (1 - distance),
      echelle: 0.55 + 0.45 * distance,
      rotationY: -sens * 16 * distance,
      opacite: distance,
      flou: 0,
      ordre: 1,
    };
  }

  const auDela = distance - 1;
  const fonduBord =
    distance > DISTANCE_DEBUT_FONDU ? 1 - (distance - DISTANCE_DEBUT_FONDU) / LONGUEUR_FONDU : 1;
  return {
    x,
    z: -110 * auDela,
    echelle: 1 / (1 + 0.3 * Math.pow(auDela, 1.15)),
    rotationY: -sens * (16 + 9 * Math.min(2, auDela)),
    opacite: Math.max(0, fonduBord),
    flou: Math.max(0, distance - 1.6) * 2.4,
    ordre: Math.round(100 - 10 * distance),
  };
}

/** Index de produit (0..nombreProduits-1) correspondant à une position de l'arc. */
export function indexProduitPourPosition(position: number, nombreProduits: number): number {
  return ((Math.round(position) % nombreProduits) + nombreProduits) % nombreProduits;
}
