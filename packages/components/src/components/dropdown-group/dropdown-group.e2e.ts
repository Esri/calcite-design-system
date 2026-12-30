import { newE2EPage } from "@arcgis/lumina-compiler/puppeteerTesting";
import { expect, it } from "vitest";
import { html } from "../../tests/utils/formatting";
import { findAll } from "../../tests/utils/puppeteer";
import { mockConsole } from "../../tests/utils/logging";

mockConsole();

it("sets selectionMode on slotted dropdown item children", async () => {
  const page = await newE2EPage();

  await page.setContent(
    html`<calcite-dropdown-group>
      <calcite-dropdown-item>Mountain</calcite-dropdown-item>
      <calcite-dropdown-item>River</calcite-dropdown-item>
    </calcite-dropdown-group>`,
  );

  await page.waitForChanges();

  let items = await findAll(page, "calcite-dropdown-item");
  expect(items.length).toBe(2);
  for (const item of items) {
    expect(await item.getProperty("selectionMode")).toBe("single");
  }

  const dropdownGroup = await page.find("calcite-dropdown-group");
  dropdownGroup.setProperty("selectionMode", "none");
  await page.waitForChanges();

  items = await findAll(page, "calcite-dropdown-item");
  expect(items.length).toBe(2);
  for (const item of items) {
    expect(await item.getProperty("selectionMode")).toBe("none");
  }

  await page.evaluate(() => {
    const dropdownGroup = document.querySelector("calcite-dropdown-group")!;
    const newItem = document.createElement("calcite-dropdown-item");
    newItem.innerText = "Lake";
    dropdownGroup.appendChild(newItem);
  });

  items = await findAll(page, "calcite-dropdown-item");
  expect(items.length).toBe(3);
  for (const item of items) {
    expect(await item.getProperty("selectionMode")).toBe("none");
  }
});

it("does not throw if removed right after append", async () => {
  async function runTest(): Promise<void> {
    const page = await newE2EPage();
    // group needs to load early for error to occur
    await page.setContent(html`<calcite-dropdown-group></calcite-dropdown-group>`);

    await page.evaluate(() => {
      const dropdownGroup = document.createElement("calcite-dropdown-group");
      document.body.append(dropdownGroup);
      dropdownGroup.remove();
    });
    await page.waitForChanges();
  }

  await expect(runTest()).resolves.toBeUndefined();
});
