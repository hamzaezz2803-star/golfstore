import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("golfstore-intro-vue", "1"));
});

// Sans WebGL2, la carte ne peut pas être dessinée : le site affiche un plan de secours au lieu de planter.
test("sans WebGL2, un plan de secours remplace la carte", async ({ page }) => {
  const erreurs: string[] = [];
  page.on("pageerror", (erreur) => erreurs.push(erreur.message));
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...reste: unknown[]) {
      if (type === "webgl2") return null;
      return (original as (...args: unknown[]) => RenderingContext | null).call(this, type, ...reste);
    } as typeof original;
  });

  await page.goto("/");
  const carte = page.locator(".carte-magasin");
  await carte.scrollIntoViewIfNeeded();
  await expect(carte.getByText("La carte interactive ne peut pas s'afficher sur ce navigateur.", { exact: false })).toBeVisible();
  await expect(carte.getByRole("link", { name: "Itinéraire" })).toBeVisible();
  expect(erreurs).toEqual([]);
});
