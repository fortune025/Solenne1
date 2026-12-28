import { expect, test } from "@playwright/test";

test("the services menu works with the keyboard", async ({ page }) => {
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Services", exact: true });
  const entry = page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Solar installation" });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(entry).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(entry).toBeHidden();
  await expect(menu).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(entry).toBeVisible();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(entry).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/solar-installation/);
});

test("the services menu stays open when a mouse clicks it", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Services", exact: true }).click();
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "All services" }).click();
  await expect(page).toHaveURL(/\/services$/);
});

test("the projects carousel goes round in both directions", async ({ page }) => {
  await page.goto("/");
  const carousel = page.getByRole("region", { name: "Sample projects" });
  const links = carousel.getByRole("listitem").getByRole("link");
  await expect(links).toHaveCount(1);
  const first = await links.getAttribute("href");
  await carousel.getByRole("button", { name: "Previous project" }).click();
  await expect(links).not.toHaveAttribute("href", first!);
  await carousel.getByRole("button", { name: "Next project" }).click();
  await expect(links).toHaveAttribute("href", first!);
  await links.click();
  await expect(page).toHaveURL(new RegExp(first!));
});
