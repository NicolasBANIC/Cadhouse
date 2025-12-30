const { test, expect } = require('@playwright/test');

test.describe('Contact Form Tests', () => {
  test('should display contact form with all fields', async ({ page }) => {
    await page.goto('/contact.html');

    await expect(page.locator('#contactForm')).toBeVisible();
    await expect(page.locator('#nom')).toBeVisible();
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.locator('#telephone')).toBeVisible();
    await expect(page.locator('#type-projet')).toBeVisible();
    await expect(page.locator('#localisation')).toBeVisible();
    await expect(page.locator('#budget')).toBeVisible();
    await expect(page.locator('#delai')).toBeVisible();
    await expect(page.locator('#message')).toBeVisible();
    await expect(page.locator('input[name="rgpd"]')).toBeVisible();
  });

  test('should validate required fields', async ({ page }) => {
    await page.goto('/contact.html');

    await page.click('button[type="submit"]');

    const nomField = page.locator('#nom');
    const emailField = page.locator('#email');
    const telephoneField = page.locator('#telephone');
    const typeProjetField = page.locator('#type-projet');
    const messageField = page.locator('#message');

    await expect(nomField).toHaveAttribute('required');
    await expect(emailField).toHaveAttribute('required');
    await expect(telephoneField).toHaveAttribute('required');
    await expect(typeProjetField).toHaveAttribute('required');
    await expect(messageField).toHaveAttribute('required');
  });

  test('should submit form successfully', async ({ page }) => {
    await page.goto('/contact.html');

    await page.fill('#nom', 'Jean Dupont');
    await page.fill('#email', 'jean.dupont@example.com');
    await page.fill('#telephone', '0612345678');
    await page.selectOption('#type-projet', 'construction');
    await page.fill('#localisation', 'Strasbourg');
    await page.selectOption('#budget', '100k-200k');
    await page.selectOption('#delai', 'moyen');
    await page.fill('#message', 'Je souhaite construire une maison contemporaine.');
    await page.check('input[name="rgpd"]');

    await page.click('button[type="submit"]');

    await expect(page.locator('#formSuccess')).toBeVisible({ timeout: 2000 });
    await expect(page.locator('#formSuccess h3')).toContainText('Message envoyé avec succès');
  });

  test('should display contact information', async ({ page }) => {
    await page.goto('/contact.html');

    await expect(page.locator('.contact-info')).toBeVisible();
    await expect(page.locator('.contact-info').getByText('4 Rue Simone de Beauvoir')).toBeVisible();
    await expect(page.locator('.contact-info').getByText('67380 Lingolsheim')).toBeVisible();
    await expect(page.locator('.contact-info a[href="tel:0610963689"]')).toBeVisible();
    await expect(page.locator('.contact-info a[href="mailto:contact.microcad@gmail.com"]')).toBeVisible();
  });

  test('should display map section', async ({ page }) => {
    await page.goto('/contact.html');

    await expect(page.locator('.map-section')).toBeVisible();
    await expect(page.locator('.map-wrapper iframe')).toBeVisible();
  });
});
