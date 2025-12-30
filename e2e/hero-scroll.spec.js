const { test, expect } = require('@playwright/test');

test.describe('Hero Section Scroll Animation Tests', () => {
  test('should have image columns grouped together at page load', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);

    const columns = page.locator('.hero .image-column');
    await expect(columns).toHaveCount(3);

    for (let i = 0; i < 3; i++) {
      const column = columns.nth(i);
      const transform = await column.evaluate(el => window.getComputedStyle(el).transform);
      
      if (transform === 'none') {
        expect(transform).toBe('none');
      } else {
        const match = transform.match(/matrix\([\d.]+,\s*[\d.]+,\s*[\d.]+,\s*[\d.]+,\s*[\d.]+,\s*([-\d.]+)\)/);
        if (match) {
          const translateY = parseFloat(match[1]);
          expect(Math.abs(translateY)).toBeLessThan(50);
        }
      }
    }
  });

  test('should disperse image columns in correct directions after scrolling', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    const columns = page.locator('.hero .image-column');

    const scrollResults = await page.evaluate(() => {
      return new Promise((resolve) => {
        const getTranslateY = (el) => {
          const transform = window.getComputedStyle(el).transform;
          if (transform === 'none') return 0;
          const match = transform.match(/matrix\([\d.]+,\s*[\d.]+,\s*[\d.]+,\s*[\d.]+,\s*[\d.]+,\s*([-\d.]+)\)/);
          return match ? parseFloat(match[1]) : 0;
        };

        const cols = document.querySelectorAll('.hero .image-column');
        const initialY = Array.from(cols).map(col => getTranslateY(col));

        window.scrollTo(0, 1000);
        
        setTimeout(() => {
          if (window.ScrollTrigger) {
            window.ScrollTrigger.refresh();
          }
          
          setTimeout(() => {
            const scrolledY = Array.from(cols).map(col => getTranslateY(col));
            resolve({ initialY, scrolledY });
          }, 500);
        }, 800);
      });
    });

    const { initialY, scrolledY } = scrollResults;

    expect(scrolledY[0]).toBeGreaterThan(initialY[0] + 30);
    expect(scrolledY[1]).toBeLessThan(initialY[1] - 30);
    expect(scrolledY[2]).toBeGreaterThan(initialY[2] + 30);
    expect(Math.abs(scrolledY[2])).toBeGreaterThan(Math.abs(scrolledY[0]));
  });

  test('should have data-speed attributes on image columns', async ({ page }) => {
    await page.goto('/');
    
    const column1 = page.locator('.hero .image-column').nth(0);
    const column2 = page.locator('.hero .image-column').nth(1);
    const column3 = page.locator('.hero .image-column').nth(2);

    await expect(column1).toHaveAttribute('data-speed', '2');
    await expect(column2).toHaveAttribute('data-speed', '-2');
    await expect(column3).toHaveAttribute('data-speed', '3');
  });

  test('should animate smoothly without jank during scroll', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(500);

    const columns = page.locator('.hero .image-column');

    const getTranslateY = async (element) => {
      const transform = await element.evaluate(el => window.getComputedStyle(el).transform);
      if (transform === 'none') return 0;
      const match = transform.match(/matrix\([\d.]+,\s*[\d.]+,\s*[\d.]+,\s*[\d.]+,\s*[\d.]+,\s*([-\d.]+)\)/);
      return match ? parseFloat(match[1]) : 0;
    };

    const measurements = [];
    
    for (let i = 0; i < 5; i++) {
      await page.evaluate(() => window.scrollBy(0, 100));
      await page.waitForTimeout(150);
      measurements.push(await getTranslateY(columns.nth(0)));
    }

    for (let i = 1; i < measurements.length; i++) {
      expect(measurements[i]).toBeGreaterThanOrEqual(measurements[i - 1]);
    }
  });

  test('should not have data-scroll attributes on image columns', async ({ page }) => {
    await page.goto('/');
    
    const columns = page.locator('.hero .image-column');
    
    for (let i = 0; i < 3; i++) {
      const column = columns.nth(i);
      const hasDataScroll = await column.evaluate(el => el.hasAttribute('data-scroll'));
      expect(hasDataScroll).toBe(false);
    }
  });
});
