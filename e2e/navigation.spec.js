const { test, expect } = require('@playwright/test');

test.describe('Navigation Tests', () => {
  test('should navigate to all pages from header', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/CADHOUSE/i);

    await page.click('.nav a[href="services.html"]');
    await expect(page).toHaveTitle(/Services/i);
    await expect(page.locator('h1.page-title')).toContainText('Nos services');

    await page.click('.nav a[href="realisations.html"]');
    await expect(page).toHaveTitle(/Réalisations/i);
    await expect(page.locator('h1.page-title')).toContainText('Réalisations');

    await page.click('.nav a[href="apropos.html"]');
    await expect(page).toHaveTitle(/À propos/i);
    await expect(page.locator('h1.page-title')).toContainText('À propos');

    await page.click('.nav .btn-contact');
    await expect(page).toHaveTitle(/Contact/i);
    await expect(page.locator('h1.page-title')).toContainText('Contactez-nous');

    await page.click('.logo');
    await expect(page).toHaveTitle(/CADHOUSE/i);
  });

  test('should navigate from footer links', async ({ page }) => {
    await page.goto('/');
    
    const footerServicesLink = page.locator('footer a[href="services.html"]').first();
    await footerServicesLink.click();
    await expect(page).toHaveTitle(/Services/i);

    await page.goto('/');
    const footerContactLink = page.locator('footer a[href="contact.html"]').first();
    await footerContactLink.click();
    await expect(page).toHaveTitle(/Contact/i);
  });

  test('should have working logo link on all pages', async ({ page }) => {
    const pages = [
      '/index.html',
      '/services.html',
      '/realisations.html',
      '/apropos.html',
      '/contact.html'
    ];

    for (const pagePath of pages) {
      await page.goto(pagePath);
      await page.click('.logo');
      await expect(page.url()).toContain('index.html');
    }
  });
});
