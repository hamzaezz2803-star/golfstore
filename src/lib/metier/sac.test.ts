import { describe, expect, it } from "vitest";
import { calculerBilanSac, MAX_CLUBS_SAC } from "./sac";
import { obtenirNiveaux } from "@/lib/donnees/guide-sac";

describe("calculerBilanSac", () => {
  it("compte les clubs et les places libres", () => {
    const bilan = calculerBilanSac([
      { nom: "Driver", nombre: 1 },
      { nom: "Fers 5 à 9", nombre: 5 },
    ]);
    expect(bilan.total).toBe(6);
    expect(bilan.placesLibres).toBe(8);
  });

  it("remplit une case par club, dans l'ordre", () => {
    const { cases } = calculerBilanSac([{ nom: "Putter", nombre: 3 }]);
    expect(cases).toHaveLength(MAX_CLUBS_SAC);
    expect(cases.filter(Boolean)).toHaveLength(3);
    expect(cases.slice(0, 3)).toEqual([true, true, true]);
  });

  it("refuse un sac de plus de 14 clubs", () => {
    expect(() => calculerBilanSac([{ nom: "Fers", nombre: 15 }])).toThrow();
  });

  it("refuse une ligne vide ou fractionnaire", () => {
    expect(() => calculerBilanSac([{ nom: "Wedge", nombre: 0 }])).toThrow();
    expect(() => calculerBilanSac([{ nom: "Wedge", nombre: 1.5 }])).toThrow();
  });

  it("chaque niveau du guide respecte la règle des 14 clubs", () => {
    for (const niveau of obtenirNiveaux()) {
      expect(calculerBilanSac(niveau.clubs).total).toBeLessThanOrEqual(MAX_CLUBS_SAC);
    }
  });
});
