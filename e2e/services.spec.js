const { test, expect } = require('@playwright/test');

test.describe('Services Page Tests', () => {
  test('should display all 10 services with pricing', async ({ page }) => {
    await page.goto('/services.html');

    const serviceCards = page.locator('.service-card-full');
    await expect(serviceCards).toHaveCount(10);

    const expectedServices = [
      { name: 'Permis de construire maison individuelle', price: '579€' },
      { name: 'Déclaration préalable', price: '379€' },
      { name: 'Attestation thermique RE2020', price: '279€' },
      { name: 'Rendu 3D intérieur', price: '379€' },
      { name: 'Plan d\'aménagement intérieur', price: '279€' },
      { name: 'Aménagement paysager', price: '379€' },
      { name: 'Dossier ATERP', price: '979€' },
      { name: 'Dossier de consultation', price: '479€' },
      { name: 'Estimatif / Quantitatif', price: '379€' },
      { name: 'Permis de démolir', price: '279€' }
    ];

    for (let i = 0; i < expectedServices.length; i++) {
      const service = expectedServices[i];
      const serviceCard = serviceCards.nth(i);
      await expect(serviceCard.locator('h3')).toContainText(service.name);
      await expect(serviceCard.locator('.service-price')).toContainText(service.price);
    }
  });

  test('should display services intro section', async ({ page }) => {
    await page.goto('/services.html');

    await expect(page.locator('.services-intro')).toBeVisible();
    await expect(page.getByText('CADHOUSE vous accompagne')).toBeVisible();
  });

  test('should display benefits section', async ({ page }) => {
    await page.goto('/services.html');

    await expect(page.locator('.services-benefits')).toBeVisible();
    
    const benefits = page.locator('.benefit-item');
    await expect(benefits).toHaveCount(4);

    await expect(page.getByText('Expertise reconnue')).toBeVisible();
    await expect(page.getByText('Accompagnement personnalisé')).toBeVisible();
    await expect(page.getByText('Respect des délais')).toBeVisible();
    await expect(page.getByText('Maîtrise des coûts')).toBeVisible();
  });

  test('should have CTA to contact page', async ({ page }) => {
    await page.goto('/services.html');

    const ctaButton = page.locator('.contact-cta .btn-primary');
    await expect(ctaButton).toBeVisible();
    await ctaButton.click();
    await expect(page).toHaveTitle(/Contact/i);
  });
});
