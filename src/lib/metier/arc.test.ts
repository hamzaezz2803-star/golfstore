import { describe, expect, it } from "vitest";
import { calculerPlacementCarte, distanceSurAnneau, indexProduitPourPosition } from "./arc";

describe("distanceSurAnneau", () => {
  it("prend le chemin le plus court autour de l'anneau", () => {
    expect(distanceSurAnneau(13, 0, 14)).toBe(-1);
    expect(distanceSurAnneau(1, 0, 14)).toBe(1);
  });

  it("suit une position fractionnaire", () => {
    expect(distanceSurAnneau(2, 1.5, 14)).toBeCloseTo(0.5);
  });
});

describe("calculerPlacementCarte", () => {
  it("cache la carte centrale derrière la vitrine", () => {
    const placement = calculerPlacementCarte(0, 1000, false);
    expect(placement.opacite).toBe(0);
    expect(placement.x).toBe(0);
    expect(placement.ordre).toBe(1);
  });

  it("place symétriquement les cartes voisines", () => {
    const gauche = calculerPlacementCarte(-1, 1000, false);
    const droite = calculerPlacementCarte(1, 1000, false);
    expect(gauche.x).toBeCloseTo(-215);
    expect(droite.x).toBeCloseTo(215);
    expect(gauche.rotationY).toBe(-droite.rotationY);
  });

  it("efface les cartes au bord de l'arc", () => {
    expect(calculerPlacementCarte(4.2, 1000, false).opacite).toBe(0);
    expect(calculerPlacementCarte(2, 1000, false).opacite).toBe(1);
  });
});

describe("indexProduitPourPosition", () => {
  it("replie les positions négatives et au-delà du nombre de produits", () => {
    expect(indexProduitPourPosition(-1, 7)).toBe(6);
    expect(indexProduitPourPosition(9.4, 7)).toBe(2);
  });
});
