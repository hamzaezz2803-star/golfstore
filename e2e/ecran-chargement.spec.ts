import { expect, test } from "@playwright/test";

test("l'écran de chargement s'affiche au lancement puis laisse place au site", async ({ page }) => {
  await page.goto("/");
  const ecran = page.getByRole("status", { name: "Chargement du site" });
  await expect(ecran).toBeVisible();
  await expect(ecran).toBeHidden({ timeout: 10_000 });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

  // Une seule fois par session.
  await page.reload();
  await expect(ecran).toBeHidden();
});

test.describe("avec les animations réduites", () => {
  test.use({ reducedMotion: "reduce" });

  test("l'écran de chargement n'apparaît pas", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("status", { name: "Chargement du site" })).toBeHidden();
  });
});
