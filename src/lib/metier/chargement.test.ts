import { describe, expect, it } from "vitest";
import { calculerProgression, distanceRestante } from "./chargement";

const MIN = 2000;
const MAX = 5000;

describe("calculerProgression", () => {
  it("ne dépasse pas le rythme minimal même si tout est chargé", () => {
    expect(calculerProgression({ ecouleMs: 500, policesPretes: true, pagePrete: true }, MIN, MAX)).toBe(0.25);
  });

  it("attend le chargement réel une fois la durée minimale passée", () => {
    expect(calculerProgression({ ecouleMs: 3000, policesPretes: true, pagePrete: false }, MIN, MAX)).toBeCloseTo(0.6);
  });

  it("atteint 1 quand tout est prêt après la durée minimale", () => {
    expect(calculerProgression({ ecouleMs: 2000, policesPretes: true, pagePrete: true }, MIN, MAX)).toBe(1);
  });

  it("force la fin à la durée maximale", () => {
    expect(calculerProgression({ ecouleMs: 5000, policesPretes: false, pagePrete: false }, MIN, MAX)).toBe(1);
  });
});

describe("distanceRestante", () => {
  it("décompte du départ jusqu'au drapeau", () => {
    expect(distanceRestante(0, 150)).toBe(150);
    expect(distanceRestante(0.5, 150)).toBe(75);
    expect(distanceRestante(1, 150)).toBe(0);
  });

  it("borne les valeurs hors de 0 à 1", () => {
    expect(distanceRestante(1.4, 150)).toBe(0);
    expect(distanceRestante(-1, 150)).toBe(150);
  });
});
