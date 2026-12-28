import { expect, test, type Page } from "@playwright/test";

const button = (page: Page, name: string) => page.getByRole("button", { name, exact: true });

async function finish(page: Page) {
  await expect(page.getByRole("heading", { name: "How can we reach you?" })).toBeFocused();
  await page.getByLabel("Full name").fill("Ada Test");
  await page.getByLabel("Email", { exact: true }).last().fill("ada@example.com");
  await page.getByRole("checkbox", { name: /I agree/ }).check();
  await button(page, "Send enquiry").click();
  await expect(page.getByRole("heading", { name: "That's the end of the preview" })).toBeFocused();
}

test("a homeowner goes from the homepage to the end of the form", async ({ page }) => {
  await page.goto("/");
  await page.locator("section").first().getByRole("link", { name: "Request a quote" }).click();
  await button(page, "Continue").click();
  await expect(page.getByText("Choose what you need help with.")).toBeVisible();
  await page.getByText("Solar for a home").click();
  await button(page, "Continue").click();
  await expect(page.getByLabel("Bedrooms")).toBeVisible();
  await expect(page.getByLabel("Industry")).toHaveCount(0);
  await button(page, "Continue").click();
  await expect(page.getByText("Choose the state the property is in.")).toBeVisible();
  await expect(page.getByLabel("State")).toBeFocused();
  await page.getByLabel("State").selectOption("Lagos");
  await page.locator("form").getByText("Fridge or freezer").click();
  await button(page, "Continue").click();
  await button(page, "Back").click();
  await expect(page.getByLabel("State")).toHaveValue("Lagos");
  await expect(page.locator("form").getByLabel("Fridge or freezer")).toBeChecked();
  await button(page, "Continue").click();
  await finish(page);
});

test("after-dark choices on the homepage reach the quote form", async ({ page }) => {
  await page.goto("/");
  await page.getByText("TV and internet", { exact: true }).click();
  await page.getByText("Water pump", { exact: true }).click();
  await page.getByRole("link", { name: "Get a quote for this home" }).click();
  const form = page.locator("form");
  await expect(form.getByLabel("Fridge or freezer")).toBeChecked();
  await expect(form.getByLabel("Water pump")).toBeChecked();
  await expect(form.getByLabel("TV and internet")).not.toBeChecked();
  await expect(form.getByLabel("Air conditioning")).not.toBeChecked();
});

test("a business is asked business questions only", async ({ page }) => {
  await page.goto("/services/commercial");
  await page.getByRole("link", { name: "Request a commercial assessment" }).first().click();
  await expect(page.getByLabel("Industry")).toBeVisible();
  await expect(page.getByLabel("Bedrooms")).toHaveCount(0);
  await page.getByLabel("State").selectOption("FCT Abuja");
  await button(page, "Continue").click();
  await expect(page.getByRole("textbox", { name: "Company" })).toBeVisible();
  await finish(page);
});

test("a maintenance request can ask for a phone call", async ({ page }) => {
  await page.goto("/request-a-quote?type=maintenance");
  await page.getByText("Partly").click();
  await page.getByLabel("State").selectOption("Oyo");
  await button(page, "Continue").click();
  await page.getByLabel("Full name").fill("Ada Test");
  await page.getByText("Phone call").click();
  await button(page, "Send enquiry").click();
  await expect(page.getByText("Enter a phone number so we can reach you.")).toBeVisible();
  await expect(page.getByText("We need your consent")).toBeVisible();
  await page.getByRole("textbox", { name: "Phone" }).fill("0803 000 0000");
  await page.getByRole("checkbox", { name: /I agree/ }).check();
  await button(page, "Send enquiry").click();
  await expect(page.getByRole("heading", { name: "That's the end of the preview" })).toBeVisible();
});

test("the contact form sends a message", async ({ page }) => {
  await page.goto("/contact");
  await button(page, "Send message").click();
  await expect(page.getByText("Tell us how we can help.")).toBeVisible();
  await expect(page.getByLabel("How can we help?")).toBeFocused();
  await page.getByLabel("How can we help?").fill("Do you cover Ibadan?");
  await page.getByLabel("Full name").fill("Ada Test");
  await page.getByRole("textbox", { name: "Email" }).fill("ada@example.com");
  await page.getByRole("checkbox", { name: /I agree/ }).check();
  await button(page, "Send message").click();
  await expect(page.getByRole("heading", { name: "That's the end of the preview" })).toBeVisible();
});

test("the quote form works with the keyboard alone", async ({ page }) => {
  await page.goto("/request-a-quote");
  await page.getByRole("radio", { name: /Solar for a home/ }).focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("radio", { name: /Solar for a business/ })).toBeChecked();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Tell us about the project" })).toBeFocused();
});

test("a lost connection keeps the answers", async ({ page, context }) => {
  await page.goto("/contact");
  await page.getByLabel("How can we help?").fill("Hello");
  await page.getByLabel("Full name").fill("Ada Test");
  await page.getByRole("textbox", { name: "Email" }).fill("ada@example.com");
  await page.getByRole("checkbox", { name: /I agree/ }).check();
  await context.setOffline(true);
  await button(page, "Send message").click();
  await expect(page.getByText("Your answers are still here")).toBeVisible();
  await expect(page.getByLabel("Full name")).toHaveValue("Ada Test");
  await context.setOffline(false);
  await button(page, "Send message").click();
  await expect(page.getByRole("heading", { name: "That's the end of the preview" })).toBeVisible();
});

test("leaving and returning after sending shows a new form", async ({ page }) => {
  await page.goto("/request-a-quote?type=other");
  await page.getByLabel("State").selectOption("Kano");
  await page.getByLabel("How can we help?").fill("Hello");
  await button(page, "Continue").click();
  await finish(page);
  await page.getByRole("link", { name: "Contact" }).first().click();
  await expect(page.getByRole("heading", { name: "Send us a message" })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole("heading", { name: "Tell us about the project" })).toBeVisible();
  await expect(page.getByLabel("How can we help?")).toHaveValue("");
});
