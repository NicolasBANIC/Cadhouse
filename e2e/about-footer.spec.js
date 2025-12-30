const { test, expect } = require('@playwright/test');

test.describe('À Propos Page Tests', () => {
  test('should display about page content', async ({ page }) => {
    await page.goto('/apropos.html');

    await expect(page.locator('h1.page-title')).toContainText('À propos');
    await expect(page.getByText('Notre philosophie')).toBeVisible();
    await expect(page.getByText('CADHOUSE est née d\'une conviction')).toBeVisible();
  });

  test('should display company approach section', async ({ page }) => {
    await page.goto('/apropos.html');

    await expect(page.locator('.approach')).toBeVisible();
    await expect(page.getByText('Notre démarche')).toBeVisible();

    const approachSteps = page.locator('.approach-step');
    await expect(approachSteps).toHaveCount(4);

    await expect(page.getByText('Écoute & analyse')).toBeVisible();
    await expect(page.getByText('Conception créative')).toBeVisible();
    await expect(page.getByText('Accompagnement administratif')).toBeVisible();
    await expect(page.getByText('Suivi de chantier')).toBeVisible();
  });

  test('should display company values', async ({ page }) => {
    await page.goto('/apropos.html');

    await expect(page.locator('.values')).toBeVisible();
    await expect(page.getByText('Nos valeurs')).toBeVisible();

    const valueCards = page.locator('.value-card');
    await expect(valueCards).toHaveCount(4);

    await expect(page.locator('.value-card h3').filter({ hasText: 'Excellence' })).toBeVisible();
    await expect(page.locator('.value-card h3').filter({ hasText: 'Durabilité' })).toBeVisible();
    await expect(page.locator('.value-card h3').filter({ hasText: 'Innovation' })).toBeVisible();
    await expect(page.locator('.value-card h3').filter({ hasText: 'Transparence' })).toBeVisible();
  });

  test('should display founder information', async ({ page }) => {
    await page.goto('/apropos.html');

    await expect(page.locator('.founder')).toBeVisible();
    await expect(page.locator('.founder h2')).toContainText('Mathieu HUBER');
    await expect(page.locator('.founder-title')).toContainText('Architecte DPLG');
    await expect(page.locator('.founder-image img')).toBeVisible();
  });

  test('should display certifications section', async ({ page }) => {
    await page.goto('/apropos.html');

    await expect(page.locator('.certifications')).toBeVisible();
    
    const certItems = page.locator('.cert-item');
    await expect(certItems).toHaveCount(4);

    await expect(page.locator('.cert-item h3').filter({ hasText: 'Architecte DPLG' })).toBeVisible();
    await expect(page.locator('.cert-item h3').filter({ hasText: 'Assurance RC Pro' })).toBeVisible();
    await expect(page.locator('.cert-item h3').filter({ hasText: 'Formé RE2020' })).toBeVisible();
  });
});

test.describe('Footer Tests', () => {
  test('should display footer on all pages', async ({ page }) => {
    const pages = ['/index.html', '/services.html', '/realisations.html', '/apropos.html', '/contact.html'];

    for (const pagePath of pages) {
      await page.goto(pagePath);
      await expect(page.locator('.footer')).toBeVisible();
    }
  });

  test('should display footer content', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('.footer')).toBeVisible();
    await expect(page.locator('.footer-col h4').first()).toContainText('CADHOUSE');
    
    await expect(page.locator('footer').getByText('4 Rue Simone de Beauvoir')).toBeVisible();
    await expect(page.locator('footer').getByText('67380 Lingolsheim')).toBeVisible();
    await expect(page.locator('footer a[href="tel:0610963689"]')).toBeVisible();
    await expect(page.locator('footer a[href="mailto:contact.microcad@gmail.com"]')).toBeVisible();
  });

  test('should display footer navigation links', async ({ page }) => {
    await page.goto('/');

    const footerNav = page.locator('.footer-col').nth(1);
    await expect(footerNav).toBeVisible();

    await expect(footerNav.locator('a[href="index.html"]')).toBeVisible();
    await expect(footerNav.locator('a[href="services.html"]')).toBeVisible();
    await expect(footerNav.locator('a[href="realisations.html"]')).toBeVisible();
    await expect(footerNav.locator('a[href="apropos.html"]')).toBeVisible();
    await expect(footerNav.locator('a[href="contact.html"]')).toBeVisible();
  });

  test('should display copyright and legal links', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('.footer-bottom')).toBeVisible();
    await expect(page.getByText('© 2025 CADHOUSE')).toBeVisible();
    await expect(page.getByText('Mentions légales')).toBeVisible();
    await expect(page.getByText('Politique de confidentialité')).toBeVisible();
  });
});
