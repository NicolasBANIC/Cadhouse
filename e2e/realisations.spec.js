const { test, expect } = require('@playwright/test');

test.describe('Réalisations Page Tests', () => {
  test('should display portfolio projects', async ({ page }) => {
    await page.goto('/realisations.html');

    const projectCards = page.locator('.project-card');
    const projectCount = await projectCards.count();
    expect(projectCount).toBeGreaterThanOrEqual(8);

    await expect(projectCards.first()).toBeVisible();
  });

  test('should display project details', async ({ page }) => {
    await page.goto('/realisations.html');

    const firstProject = page.locator('.project-card').first();
    await expect(firstProject.getByText('Villa Lumière')).toBeVisible();
    await expect(firstProject.getByText('Strasbourg')).toBeVisible();
    await expect(firstProject.getByText('2023')).toBeVisible();
    await expect(firstProject.getByText('Résidentiel')).toBeVisible();
  });

  test('should display project images', async ({ page }) => {
    await page.goto('/realisations.html');

    const projectImages = page.locator('.project-image img');
    const imageCount = await projectImages.count();
    expect(imageCount).toBeGreaterThanOrEqual(8);

    for (let i = 0; i < Math.min(3, imageCount); i++) {
      await expect(projectImages.nth(i)).toBeVisible();
      const src = await projectImages.nth(i).getAttribute('src');
      expect(src).toBeTruthy();
    }
  });

  test('should display statistics section', async ({ page }) => {
    await page.goto('/realisations.html');

    await expect(page.locator('.stats-section')).toBeVisible();
    
    const statItems = page.locator('.stat-item');
    await expect(statItems).toHaveCount(4);

    await expect(page.locator('.stat-number').first()).toBeVisible();
  });

  test('should have working CTA button', async ({ page }) => {
    await page.goto('/realisations.html');

    const ctaButton = page.locator('.contact-cta .btn-primary');
    await expect(ctaButton).toBeVisible();
    await ctaButton.click();
    await expect(page).toHaveTitle(/Contact/i);
  });
});
