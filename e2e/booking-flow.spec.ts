import { expect, test } from '@playwright/test';

test.describe('Skybook full-stack booking flow', () => {
  test('registers user, discovers destination, searches flight, locks seat, pays sandbox, and receives pass', async ({
    page,
  }) => {
    const uniqueEmail = `e2e-${Date.now()}@skybook.io`;

    await page.goto('/auth/register');
    await page.getByLabel('Full Name').fill('Elena Vance');
    await page.getByLabel('Email').fill(uniqueEmail);
    await page.getByLabel('Password').fill('SkybookPass123!');
    await page.getByRole('button', { name: /Create Account/i }).click();

    await expect(page).toHaveURL('/');
    await expect(page.getByRole('heading', { name: /Beyond the Destination/i })).toBeVisible();

    await page.getByRole('link', { name: 'Flights' }).first().click();
    await expect(page).toHaveURL(/\/flights/);
    await expect(page.getByText('SB 215')).toBeVisible();

    await page.getByRole('button', { name: /Explore 3D Cabin/i }).first().click();
    await expect(page).toHaveURL(/\/flights\/.*\/seats/);

    await page.getByRole('tab', { name: /2D Deck Map/i }).click();
    await page.getByRole('button', { name: /Seat 12A AVAILABLE/i }).click();
    await page.getByRole('button', { name: /Lock Seats & Enter Passengers/i }).click();

    await expect(page).toHaveURL(/\/flights\/.*\/passengers/);
    await page.getByPlaceholder('e.g. BR8839201').fill('US99887766');
    await page.locator('input[type="date"]').fill('1994-08-15');
    await page.getByPlaceholder('e.g. Brazilian').fill('American');
    await page.getByRole('button', { name: /Continue to Checkout/i }).click();

    await expect(page).toHaveURL(/\/checkout\//);
    await expect(page.getByText(/Journey Preview/i)).toBeVisible();
    await page.getByRole('button', { name: /Confirm & Pay/i }).click();

    await expect(page).toHaveURL(/\/boarding-passes\//);
    await expect(page.getByText('DIGITAL BOARDING PASS')).toBeVisible();
    await expect(page.getByText('12A')).toBeVisible();
  });
});
