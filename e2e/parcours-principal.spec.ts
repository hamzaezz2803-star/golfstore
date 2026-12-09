import { expect, test } from "@playwright/test";

// L'écran de chargement a son propre test : ici, on fait comme s'il avait déjà été vu.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("golfstore-intro-vue", "1"));
});

// Parcours principal : découvrir le magasin, filtrer la vitrine produits, puis le contact.
test("le visiteur parcourt le site vitrine jusqu'au contact", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Tout le matériel de golf");

  const vitrine = page.locator("#produits");
  await vitrine.scrollIntoViewIfNeeded();
  await expect(vitrine.getByRole("article")).toHaveCount(4);
  await vitrine.getByRole("button", { name: "Clubs", exact: true }).click();
  await expect(vitrine.getByRole("article")).toHaveCount(2);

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

test("la vitrine mène à la boutique, filtrable par catégorie", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Voir toute la boutique" }).click();
  await expect(page).toHaveURL(/\/produits$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nos produits");
  await expect(page.getByRole("article")).toHaveCount(7);

  await page.getByRole("button", { name: "Clubs", exact: true }).click();
  await expect(page.getByRole("article")).toHaveCount(2);
  await expect(page.getByText("2 produits")).toBeVisible();
});

test("le guide compose un sac selon le profil choisi", async ({ page }) => {
  await page.goto("/");
  const guide = page.locator("#guide");
  await guide.scrollIntoViewIfNeeded();
  await expect(guide.getByText("11", { exact: true })).toBeVisible();
  await guide.getByText("Je joue en compétition").click();
  await expect(guide.getByText("14", { exact: true })).toBeVisible();
  await expect(guide.getByText("Wedges 52°, 56° et 60°")).toBeVisible();
});

test("le visiteur passe en thème sombre et le choix est gardé", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/\blight\b/);
  await page.getByRole("button", { name: "Passer au thème sombre" }).click();
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  await expect(page.getByRole("button", { name: "Passer au thème clair" })).toBeVisible();
});
