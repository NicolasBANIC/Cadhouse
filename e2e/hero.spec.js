const { test, expect } = require('@playwright/test');

test.describe('Hero Section Tests', () => {
  test('should display hero section with all elements', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('.hero')).toBeVisible();
    await expect(page.locator('.hero-title-main')).toContainText('CADHOUSE');
    await expect(page.locator('.hero-title-sub')).toContainText("L'architecture pensée pour durer");
    await expect(page.locator('.hero-description')).toBeVisible();

    const primaryBtn = page.locator('.hero-cta .btn-primary');
    await expect(primaryBtn).toBeVisible();
    await expect(primaryBtn).toHaveAttribute('href', 'services.html');

    const secondaryBtn = page.locator('.hero-cta .btn-secondary');
    await expect(secondaryBtn).toBeVisible();
    await expect(secondaryBtn).toHaveAttribute('href', 'contact.html');
  });

  test('should display three image columns', async ({ page }) => {
    await page.goto('/');

    const imageColumns = page.locator('.image-column');
    await expect(imageColumns).toHaveCount(3);

    const images = page.locator('.hero-images img');
    const imageCount = await images.count();
    expect(imageCount).toBeGreaterThanOrEqual(3);

    for (let i = 0; i < imageCount; i++) {
      await expect(images.nth(i)).toBeVisible();
    }
  });

  test('should have scroll attributes on image columns', async ({ page }) => {
    await page.goto('/');

    const column1 = page.locator('.image-column').nth(0);
    const column2 = page.locator('.image-column').nth(1);
    const column3 = page.locator('.image-column').nth(2);

    await expect(column1).toHaveAttribute('data-speed', '2');
    await expect(column2).toHaveAttribute('data-speed', '-2');
    await expect(column3).toHaveAttribute('data-speed', '3');
  });

  test('should navigate from hero CTA buttons', async ({ page }) => {
    await page.goto('/');

    await page.click('.hero-cta .btn-primary');
    await expect(page).toHaveTitle(/Services/i);

    await page.goto('/');
    await page.click('.hero-cta .btn-secondary');
    await expect(page).toHaveTitle(/Contact/i);
  });
});
