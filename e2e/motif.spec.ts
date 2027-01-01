import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("invoicing works across theme changes", async ({ page }, testInfo) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-motif", "dark");
  const button = (name: string) => page.getByRole("button", { name, exact: true });
  await page.getByRole("link", { name: "Clients" }).click();
  await button("New client").first().click();
  await page.getByLabel("Name", { exact: true }).fill("Example Studio");
  await button("Add client").click();
  await expect(button("Edit Example Studio")).toBeVisible();
  await page.getByRole("link", { name: "Invoices", exact: true }).click();
  await page.getByRole("link", { name: "New invoice", exact: true }).first().click();
  await page.getByLabel("Client", { exact: true }).click();
  await page.getByRole("option", { name: "Example Studio" }).click();
  await page.locator("#date").fill("2027-01-15");
  await page.getByLabel("Line 1 title").fill("Design");
  await page.getByLabel("Line 1 amount").fill("225");
  await button("Add item").click();
  await page.getByLabel("Line 2 title").fill("Development");
  await page.getByLabel("Line 2 amount").fill("375");
  await button("Save").click();
  await page.waitForURL(/invoices\/\d+$/);
  await expect(page.getByText("$600.00", { exact: true })).toBeVisible();
  await expect(page.locator("#date")).toHaveValue("2027-01-15");
  for (const mode of ["dark", "light"]) {
    if (mode === "light") {
      await button("Appearance, dark").click();
      await page.getByRole("menuitemradio", { name: "Light" }).click();
      await page.reload();
      await expect(root).toHaveAttribute("data-motif", "light");
    }
    const download = page.waitForEvent("download");
    await button("Download PDF").click();
    const file = testInfo.outputPath(mode + ".pdf");
    await (await download).saveAs(file);
    expect((await readFile(file)).subarray(0, 5).toString()).toBe("%PDF-");
  }
  await page.getByRole("link", { name: "Invoices", exact: true }).click();
  await page.getByRole("button", { name: /^Paid/ }).click();
  await expect(page.getByText("No invoices match this filter.")).toBeVisible();
  await page.getByRole("button", { name: /^Draft/ }).click();
  await expect(page.getByRole("link", { name: /Example Studio/ })).toBeVisible();
  await page.getByRole("combobox", { name: "Search invoices" }).fill("Example");
  await page.getByRole("option", { name: /Example Studio/ }).click();
  await expect(page.getByLabel("Line 2 amount")).toHaveValue("375.00");
  await page.getByRole("link", { name: "Settings", exact: true }).click();
  await page.getByLabel("PDF filename prefix").fill("Test");
  await button("Save").click();
  await expect(page.getByText("Settings saved")).toBeVisible();
  await button("Appearance, light").click();
  await page.getByRole("menuitemradio", { name: "System" }).click();
  await page.reload();
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(root).toHaveAttribute("data-motif", "dark");
  await page.setViewportSize({ width: 375, height: 760 });
  await page.getByRole("link", { name: "Invoices", exact: true }).click();
  await expect(page.getByText("Example Studio", { exact: true }).filter({ visible: true })).toBeVisible();
  expect(await page.evaluate("document.documentElement.scrollWidth")).toBe(375);
  await page.getByRole("link", { name: /Example Studio/ }).click();
  const remove = button("Hold to delete invoice");
  await remove.press("Space");
  await expect(remove).toBeVisible();
  expect(await page.evaluate("document.documentElement.scrollWidth")).toBe(375);
  await remove.press("Space", { delay: 1400 });
  await expect(page.getByText("No invoices yet. Create your first one.")).toBeVisible();
});

test("an unavailable invoice list can be retried", async ({ page }) => {
  let unblock!: () => void;
  const loading = new Promise<void>((resolve) => {
    unblock = resolve;
  });
  await page.route(
    "**/api/invoices",
    async (route) => {
      await loading;
      await route.fulfill({ status: 503, json: { error: "Temporary outage" } });
    },
    { times: 1 },
  );
  await page.goto("/");
  await expect(page.locator(".mf-skeleton").first()).toBeVisible();
  unblock();
  await expect(page.getByRole("alert")).toContainText("Temporary outage");
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByRole("heading", { name: "Invoices", exact: true })).toBeVisible();
  await expect(page.getByRole("alert")).toHaveCount(0);
});
