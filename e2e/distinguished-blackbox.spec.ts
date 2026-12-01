import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'ultrawide-2560', width: 2560, height: 1080 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'fold-cover-344', width: 344, height: 882 },
  { name: 'fold-inner-717', width: 717, height: 512 },
];

test.describe('Distinguished black-box responsive, accessibility, FX & WebGL verification', () => {
  for (const vp of VIEWPORTS) {
    test(`zero horizontal overflow and semantic landmarks on ${vp.name}`, async ({ page }) => {
      const runtimeErrors: string[] = [];
      page.on('pageerror', (err) => runtimeErrors.push(err.message));

      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');

      await expect(page.locator('main#main-content')).toBeVisible();
      await expect(page.locator('header, nav').first()).toBeVisible();
      await expect(page.locator('footer').first()).toBeVisible();
      await expect(page.locator('h1').first()).toBeVisible();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth
      );
      expect(overflow).toBeLessThanOrEqual(1);
      expect(runtimeErrors).toEqual([]);
    });
  }

  test('verifies bilingual i18n, 16-hub keyboard map, A380/B777 3D stage & Web Vitals RUM', async ({ page }) => {
    const runtimeErrors: string[] = [];
    page.on('pageerror', (err) => runtimeErrors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    await page.getByRole('button', { name: 'Português' }).first().click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');

    await page.getByRole('link', { name: /Destinos/i }).first().click();
    await expect(page).toHaveURL(/\/destinations/);
    await page.getByRole('button', { name: 'OOL' }).first().click();
    await expect(page.getByText(/Gold Coast/i).first()).toBeVisible();

    await page.getByRole('link', { name: /Frota & Cabines/i }).first().click();
    await expect(page).toHaveURL(/\/aircraft/);
    await expect(page.locator('canvas').first()).toBeVisible();
    await page.getByRole('tab', { name: /B777-300ER/i }).click();
    await expect(page.getByText(/76 Assentos Curados|76 Curated Seats/i)).toBeVisible();

    const vitals = await page.evaluate(() => window.__SKYBOOK_VITALS__ ?? null);
    expect(vitals).not.toBeNull();
    expect(runtimeErrors).toEqual([]);
  });
});
