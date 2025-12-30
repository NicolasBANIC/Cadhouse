const { test, expect } = require('@playwright/test');

test.describe('Responsive Design Tests', () => {
  test('should display burger menu on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    const burger = page.locator('.burger');
    await expect(burger).toBeVisible();

    const nav = page.locator('.nav');
    await expect(nav).not.toBeVisible();
  });

  test('should toggle mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    const burger = page.locator('.burger');
    const mobileMenu = page.locator('.mobile-menu');

    await expect(mobileMenu).not.toHaveClass(/active/);

    await burger.click();
    await expect(mobileMenu).toHaveClass(/active/);
    await expect(burger).toHaveClass(/active/);

    await burger.click();
    await expect(mobileMenu).not.toHaveClass(/active/);
  });

  test('should navigate from mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    await page.click('.burger');
    await page.waitForTimeout(300);
    
    const servicesLink = page.locator('.mobile-nav a[href="services.html"]');
    await expect(servicesLink).toBeVisible();
    await servicesLink.click();

    await expect(page).toHaveTitle(/Services/i);
  });

  test('should display hero section on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    await expect(page.locator('.hero')).toBeVisible();
    await expect(page.locator('.hero-title-main')).toBeVisible();
    await expect(page.locator('.hero-images')).toBeVisible();
  });

  test('should stack content vertically on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/services.html');

    const serviceCards = page.locator('.service-card-full').first();
    await expect(serviceCards).toBeVisible();

    const box = await serviceCards.boundingBox();
    expect(box.width).toBeLessThan(400);
  });

  test('should display desktop navigation on large screens', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/');

    const nav = page.locator('.nav');
    await expect(nav).toBeVisible();

    const burger = page.locator('.burger');
    await expect(burger).not.toBeVisible();
  });
});
