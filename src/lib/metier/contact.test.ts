import { describe, expect, it } from "vitest";
import { creerLienTelephone, creerLienWhatsApp, formaterTelephone } from "./contact";

describe("formaterTelephone", () => {
  it("affiche un numéro marocain au format national par paires", () => {
    expect(formaterTelephone("+212612345678")).toBe("06 12 34 56 78");
  });

  it("laisse un numéro étranger tel quel", () => {
    expect(formaterTelephone("+33612345678")).toBe("+33612345678");
  });
});

describe("creerLienTelephone", () => {
  it("retire les espaces", () => {
    expect(creerLienTelephone("+212 6 12 34 56 78")).toBe("tel:+212612345678");
  });
});

describe("creerLienWhatsApp", () => {
  it("encode le message et ne garde que les chiffres du numéro", () => {
    expect(creerLienWhatsApp("+212612345678", "Bonjour, des fers ?")).toBe(
      "https://wa.me/212612345678?text=Bonjour%2C%20des%20fers%20%3F",
    );
  });

  it("renvoie null sans numéro", () => {
    expect(creerLienWhatsApp(null, "Bonjour")).toBeNull();
  });
});
