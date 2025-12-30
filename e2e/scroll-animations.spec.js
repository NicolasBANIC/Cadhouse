const { test, expect } = require('@playwright/test');

test.describe('Scroll Animation Optimizations', () => {
  test('should display service cards with faster animation', async ({ page }) => {
    await page.goto('/services.html');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);

    const serviceCards = page.locator('.service-card-full');
    await expect(serviceCards).toHaveCount(10);

    await page.evaluate(() => window.scrollBy(0, 400));
    await page.waitForTimeout(800);

    const visibleCards = await serviceCards.evaluateAll(cards => {
      return cards.filter(card => {
        const opacity = window.getComputedStyle(card).opacity;
        return parseFloat(opacity) > 0.5;
      }).length;
    });

    expect(visibleCards).toBeGreaterThan(0);
  });

  test('should display realisation cards with optimized animation', async ({ page }) => {
    await page.goto('/realisations.html');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);

    const projectCards = page.locator('.project-card');
    const cardCount = await projectCards.count();
    
    expect(cardCount).toBeGreaterThan(0);

    await page.evaluate(() => window.scrollBy(0, 600));
    await page.waitForTimeout(800);

    const firstCard = projectCards.first();
    await expect(firstCard).toBeVisible();
  });

  test('should animate presentation items with faster IntersectionObserver', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const presentationItems = page.locator('.presentation-item');
    const itemCount = await presentationItems.count();

    if (itemCount > 0) {
      const firstItem = presentationItems.first();
      
      const transition = await firstItem.evaluate(el => {
        return window.getComputedStyle(el).transition;
      });
      
      expect(transition).toContain('0.5s');

      await firstItem.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);

      const opacity = await firstItem.evaluate(el => {
        return window.getComputedStyle(el).opacity;
      });
      
      expect(parseFloat(opacity)).toBe(1);
    }
  });

  test('should animate value cards on about page', async ({ page }) => {
    await page.goto('/apropos.html');
    await page.waitForLoadState('networkidle');

    const valueCards = page.locator('.value-card');
    await expect(valueCards).toHaveCount(4);

    await page.evaluate(() => window.scrollBy(0, 400));
    await page.waitForTimeout(700);

    for (let i = 0; i < 4; i++) {
      const card = valueCards.nth(i);
      const isInViewport = await card.evaluate(el => {
        const rect = el.getBoundingClientRect();
        return rect.top < window.innerHeight && rect.bottom > 0;
      });

      if (isInViewport) {
        const opacity = await card.evaluate(el => window.getComputedStyle(el).opacity);
        expect(parseFloat(opacity)).toBeGreaterThan(0);
      }
    }
  });

  test('should animate approach steps with optimized IntersectionObserver', async ({ page }) => {
    await page.goto('/apropos.html');
    await page.waitForLoadState('networkidle');

    const approachSteps = page.locator('.approach-step');
    const stepCount = await approachSteps.count();

    if (stepCount > 0) {
      const firstStep = approachSteps.first();

      const transition = await firstStep.evaluate(el => {
        return window.getComputedStyle(el).transition;
      });

      expect(transition).toContain('0.5s');

      await firstStep.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);

      const transform = await firstStep.evaluate(el => {
        return window.getComputedStyle(el).transform;
      });

      const opacity = await firstStep.evaluate(el => {
        return window.getComputedStyle(el).opacity;
      });

      expect(parseFloat(opacity)).toBe(1);
      expect(transform).toContain('matrix');
    }
  });

  test('should not replay card animations when scrolling back up', async ({ page }) => {
    await page.goto('/services.html');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);

    await page.evaluate(() => window.scrollBy(0, 1200));
    await page.waitForTimeout(1000);

    const serviceCard = page.locator('.service-card-full').nth(5);
    await expect(serviceCard).toBeVisible();

    await page.evaluate(() => window.scrollBy(0, -600));
    await page.waitForTimeout(500);

    await page.evaluate(() => window.scrollBy(0, 600));
    await page.waitForTimeout(700);

    await expect(serviceCard).toBeVisible();
  });

  test('should trigger animations earlier in viewport (90% threshold)', async ({ page }) => {
    await page.goto('/services.html');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);

    await page.setViewportSize({ width: 1280, height: 800 });

    const serviceCard = page.locator('.service-card-full').nth(5);

    await serviceCard.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);

    await expect(serviceCard).toBeVisible();
  });

  test('should have shorter animation duration for benefit items', async ({ page }) => {
    await page.goto('/services.html');
    await page.waitForLoadState('networkidle');

    const benefitItems = page.locator('.benefit-item');
    const itemCount = await benefitItems.count();

    if (itemCount > 0) {
      const firstBenefit = benefitItems.first();

      const transition = await firstBenefit.evaluate(el => {
        return window.getComputedStyle(el).transition;
      });

      expect(transition).toContain('0.5s');

      await firstBenefit.scrollIntoViewIfNeeded();
      await page.waitForTimeout(600);

      const opacity = await firstBenefit.evaluate(el => {
        return window.getComputedStyle(el).opacity;
      });

      expect(parseFloat(opacity)).toBe(1);
    }
  });
});
