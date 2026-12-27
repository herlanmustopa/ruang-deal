import { expect, test, type Page } from "@playwright/test";

/** "Pemeriksaan singkat" from the demo README, plus checks from "01 · Portal investor". */

const rows = (page: Page) => page.getByRole("table", { name: "Daftar aset" }).locator("tbody tr");

test("forwards / to the investor portal", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/investor\/$/);
  await expect(page.getByRole("heading", { level: 1, name: "Peluang investasi" })).toBeVisible();
});

test("Bandung + Conditional lists two assets and survives a detail visit", async ({ page }) => {
  await page.goto("/investor/");
  await page.getByRole("searchbox", { name: "Cari aset atau lokasi" }).fill("Bandung");
  await page.getByRole("button", { name: /^Filter/ }).click();
  await page.getByRole("combobox", { name: "Kesiapan transaksi" }).selectOption("Conditional");
  await page.getByRole("button", { name: "Terapkan filter" }).click();

  await expect(rows(page)).toHaveCount(2);
  await expect(rows(page).first()).toContainText("Setiabudi Residence");
  await expect(rows(page).last()).toContainText("Braga Courtyard");

  await rows(page).first().getByRole("link").click();
  await expect(page.getByRole("heading", { level: 1, name: "Setiabudi Residence" })).toBeVisible();
  await page.getByRole("main").getByRole("link", { name: "Peluang", exact: true }).click();

  await expect(page.getByRole("searchbox", { name: "Cari aset atau lokasi" })).toHaveValue("Bandung");
  await expect(rows(page)).toHaveCount(2);

  // Switching to another list starts it afresh.
  await page.getByRole("navigation", { name: "Menu utama" }).getByRole("link", { name: "Tersimpan" }).click();
  await expect(page.getByRole("searchbox", { name: "Cari aset atau lokasi" })).toHaveValue("");
});

test("Dago base IRR is 16,8% and conservative 10,0%", async ({ page }) => {
  await page.goto("/aset/dago/");
  await page.getByRole("button", { name: "Arus kas" }).click();
  const panel = page.getByRole("region", { name: "Arus kas" });
  await expect(panel.getByText("IRR proyek").locator("..")).toContainText("16,8%");

  await page.getByRole("group", { name: "Skenario proyeksi" }).getByRole("button", { name: "Konservatif" }).click();
  await expect(panel.getByText("IRR proyek").locator("..")).toContainText("10,0%");
});

test("comparison keeps the conservative scenario when adding Cikarang", async ({ page }) => {
  await page.goto("/aset/dago/");
  await page.getByRole("button", { name: "Arus kas" }).click();
  await page.getByRole("group", { name: "Skenario proyeksi" }).getByRole("button", { name: "Konservatif" }).click();
  await page.getByRole("button", { name: "Bandingkan aset" }).click();
  await page.getByRole("dialog").getByRole("button", { name: /Cikarang Logistics Park/ }).click();

  await expect(page).toHaveURL(/\/investor\/bandingkan\/$/);
  const switcher = page.getByRole("group", { name: "Skenario proyeksi" });
  await expect(switcher.getByRole("button", { name: "Konservatif" })).toHaveAttribute("aria-pressed", "true");
  // Columns: label, Dago, Cikarang. Both conservative IRRs round to 10,0%.
  const cells = (label: string) => page.getByText(label, { exact: true }).locator("..").locator("> div");
  await expect(cells("Proyeksi IRR")).toHaveText(["Proyeksi IRR", "10,0%", "10,0%"]);
  await expect(cells("Kelipatan modal")).toHaveText(["Kelipatan modal", "1,54×", "1,76×"]);
});

test("theme and saved assets persist after reload", async ({ page }) => {
  await page.goto("/investor/");
  await page.getByRole("button", { name: "Gunakan mode gelap" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.getByRole("button", { name: "Simpan — Dago Hills Retreat" }).first().click();
  await expect(page.getByRole("status")).toHaveText("Aset disimpan");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("link", { name: "Tersimpan", exact: true }).click();
  await expect(rows(page)).toHaveCount(3);
  await expect(page.getByRole("table", { name: "Daftar aset" })).toContainText("Dago Hills Retreat");
});

test("unknown assets get the 404 page", async ({ page }) => {
  const res = await page.goto("/aset/tidak-ada/");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Halaman tidak ditemukan" })).toBeVisible();
});
