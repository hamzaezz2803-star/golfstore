import { expect, test } from "@playwright/test";

// Parcours principal : découvrir le magasin, ses catégories, la sélection, puis le contact.
test("le visiteur parcourt le site vitrine jusqu'au contact", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Tout le matériel de golf");

  const clubs = page.getByRole("button", { name: /Clubs/ });
  await clubs.click();
  await expect(clubs).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("img", { name: "Deux wedges posés sur le gazon" })).toBeVisible();

  const selection = page.locator("#selection");
  await selection.scrollIntoViewIfNeeded();
  await expect(selection.getByRole("heading", { level: 3 })).toContainText("Série de fers");
  await selection.getByRole("button", { name: "Produit suivant" }).click();
  await expect(selection.getByRole("heading", { level: 3 })).toContainText("Wedge", { timeout: 10_000 });

  await expect(page.locator("#contact").getByRole("heading", { level: 2 })).toHaveText("Venir au magasin");
});

test("les pages légales sont reliées depuis le pied de page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("contentinfo").getByRole("link", { name: "Confidentialité" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Politique de confidentialité");
});

test("une adresse inconnue affiche la page 404", async ({ page }) => {
  const reponse = await page.goto("/page-inexistante");
  expect(reponse?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hors limites");
});
