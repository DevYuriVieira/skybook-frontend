import { expect, test } from '@playwright/test';

test.describe('Skybook editorial discovery, currency, i18n, and fleet switcher', () => {
  test('switches language, currency, explores global route map, and toggles A380/B777 fleet models', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: /Beyond the Destination/i })).toBeVisible();

    await page.getByRole('tab', { name: /Doha/i }).click();
    await expect(page.getByRole('heading', { level: 1, name: /Sculpted Limestone/i })).toBeVisible();

    await page.getByRole('button', { name: 'Português' }).first().click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');

    await page.getByRole('button', { name: 'Currency BRL' }).first().click();

    await page.getByRole('link', { name: /Destinos/i }).first().click();
    await expect(page).toHaveURL(/\/destinations/);
    await page.getByRole('button', { name: 'OOL' }).first().click();
    await expect(page.getByText(/Gold Coast/i).first()).toBeVisible();
    await page.getByRole('button', { name: 'ICN' }).first().click();
    await expect(page.getByText(/Seoul|Seul/i).first()).toBeVisible();

    await page.getByRole('link', { name: /Frota & Cabines/i }).first().click();
    await expect(page).toHaveURL(/\/aircraft/);
    await expect(page.getByText(/66 Assentos Curados|66 Curated Seats/i)).toBeVisible();
    await page.getByRole('tab', { name: /B777-300ER/i }).click();
    await expect(page.getByText(/76 Assentos Curados|76 Curated Seats/i)).toBeVisible();
  });
});
