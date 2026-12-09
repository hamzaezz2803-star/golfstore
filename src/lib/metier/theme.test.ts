import { describe, expect, it } from "vitest";
import { basculerTheme, resoudreTheme } from "./theme";

describe("resoudreTheme", () => {
  it("garde le choix enregistré du visiteur", () => {
    expect(resoudreTheme("dark", false)).toBe("dark");
    expect(resoudreTheme("light", true)).toBe("light");
  });

  it("suit l'appareil sans choix enregistré", () => {
    expect(resoudreTheme(null, true)).toBe("dark");
    expect(resoudreTheme(null, false)).toBe("light");
  });

  it("ignore une valeur enregistrée inconnue", () => {
    expect(resoudreTheme("violet", true)).toBe("dark");
  });
});

describe("basculerTheme", () => {
  it("passe d'un thème à l'autre", () => {
    expect(basculerTheme("dark")).toBe("light");
    expect(basculerTheme("light")).toBe("dark");
  });
});
