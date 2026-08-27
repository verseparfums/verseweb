import { expect, test } from "@playwright/test";

test("home loads with brand hero", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "La esencia de tu presencia." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Explorar catalogo" })).toBeVisible();
});

test("catalog shows products", async ({ page }) => {
  await page.goto("/catalog");
  await expect(page.getByText("Fragancias disponibles")).toBeVisible();
  await expect(page.getByRole("link", { name: "Ver detalle" }).first()).toBeVisible();
});

test("product detail has whatsapp CTA", async ({ page }) => {
  await page.goto("/product/azzaro-the-most-wanted");
  await expect(page.getByRole("button", { name: "Pedir por WhatsApp" })).toBeVisible();
});
