import { describe, expect, it } from "vitest";
import { calculerStatutOuverture, obtenirMomentLocal } from "./horaires";
import type { PlageHoraire } from "@/types";

// Mardi et mercredi : 10:00 à 13:00 puis 15:00 à 19:00. Fermé les autres jours.
const HORAIRES_TEST: PlageHoraire[] = [
  { jour: 2, ouverture: "10:00", fermeture: "13:00" },
  { jour: 2, ouverture: "15:00", fermeture: "19:00" },
  { jour: 3, ouverture: "10:00", fermeture: "19:00" },
];

const heure = (h: number, m = 0) => h * 60 + m;

describe("calculerStatutOuverture", () => {
  it("indique ouvert avec l'heure de fermeture pendant une plage", () => {
    expect(calculerStatutOuverture(HORAIRES_TEST, 2, heure(11))).toEqual({
      estOuvert: true,
      prochainChangement: "13:00",
      jourProchainChangement: null,
    });
  });

  it("indique la réouverture du jour pendant la pause de midi", () => {
    expect(calculerStatutOuverture(HORAIRES_TEST, 2, heure(14))).toEqual({
      estOuvert: false,
      prochainChangement: "15:00",
      jourProchainChangement: null,
    });
  });

  it("considère l'heure de fermeture comme fermée", () => {
    expect(calculerStatutOuverture(HORAIRES_TEST, 2, heure(19)).estOuvert).toBe(false);
  });

  it("donne le prochain jour d'ouverture après la fermeture", () => {
    expect(calculerStatutOuverture(HORAIRES_TEST, 3, heure(20))).toEqual({
      estOuvert: false,
      prochainChangement: "10:00",
      jourProchainChangement: 2,
    });
  });

  it("ne renvoie aucun changement sans horaires", () => {
    expect(calculerStatutOuverture([], 1, heure(12)).prochainChangement).toBeNull();
  });
});

describe("obtenirMomentLocal", () => {
  it("utilise le fuseau du magasin et non celui du visiteur", () => {
    // Fuseau sans heure d'été pour un test stable : mardi 23:30 UTC = mercredi 08:30 à Tokyo.
    const moment = obtenirMomentLocal(new Date("2026-12-08T23:30:00Z"), "Asia/Tokyo");
    expect(moment).toEqual({ jour: 3, minutes: heure(8, 30) });
  });
});
