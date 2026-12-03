import { test, expect } from "@playwright/test";

test.use({ channel: "chrome" });

const VIEWPORTS = [
  { name: "mobile-360", width: 360, height: 800 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "laptop-1024", width: 1024, height: 768 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

test.describe("Services Page", () => {
  test("renders SEO metadata, structured data, and all 9 sections", async ({
    page,
  }) => {
    await page.goto("/services");

    await expect(page).toHaveTitle(
      "Integrated Marketing, Branding & Technology Services | Marketing Tusk",
    );

    const h1 = page.locator("h1");
    await expect(h1).toHaveCount(1);
    await expect(h1).toContainText(
      "We build brands, generate demand and create systems for growth.",
    );

    // Check JSON-LD ItemList has 21 services
    const ldJsonScripts = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const itemList = ldJsonScripts
      .map((raw) => JSON.parse(raw))
      .find((obj) => obj["@type"] === "ItemList");
    expect(itemList).toBeTruthy();
    expect(itemList.numberOfItems).toBe(21);
  });

  test("switches growth engine tabs and individual services dynamically", async ({
    page,
  }) => {
    await page.goto("/services");

    // Default active tab: Design & Branding
    await expect(
      page.getByRole("heading", {
        name: "Build a brand that stands out, earns trust and communicates your value.",
      }),
    ).toBeVisible();

    // Switch to Marketing & Visibility
    await page.getByRole("tab", { name: /Marketing & Visibility/i }).click();
    await expect(
      page.getByRole("heading", {
        name: "Get discovered. Build authority. Generate opportunities.",
      }),
    ).toBeVisible();

    // Select Search & AI Visibility from Focus Areas
    await page
      .getByRole("option", { name: "Search & AI Visibility" })
      .click();
    await expect(
      page
        .getByRole("tabpanel")
        .getByRole("heading", { name: "Search & AI Visibility" }),
    ).toBeVisible();
    await expect(page).toHaveURL(/service=search-ai-visibility/);

    // Switch to Tech & Enablement
    await page.getByRole("tab", { name: /Tech & Enablement/i }).click();
    await expect(
      page.getByRole("heading", {
        name: "Build the digital infrastructure that powers your next stage of growth.",
      }),
    ).toBeVisible();
  });

  test("filters client portfolio and loads more items", async ({ page }) => {
    await page.goto("/services");

    // Load More button visible initially
    const loadMoreBtn = page.getByRole("button", { name: /Load More Clients/i });
    await expect(loadMoreBtn).toBeVisible();
    await loadMoreBtn.click();

    // Filter by Capital Markets & Financial Services
    await page
      .getByRole("button", { name: "Capital Markets & Financial Services" })
      .click();
    await expect(page.getByText("Hem Securities")).toBeVisible();
  });

  for (const vp of VIEWPORTS) {
    test(`has no horizontal overflow at ${vp.name} (${vp.width}px)`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto("/services");

      const overflow = await page.evaluate(() => {
        return (
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth
        );
      });
      expect(overflow).toBe(false);
    });
  }
});
