import { test, expect } from '@playwright/test';

test.describe('Authentication End-to-End Tests', () => {
  test('should allow a doctor to log in and log out', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'doctor@example.com');
    await page.fill('input[name="password"]', 'securepassword');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
    await page.click('button[aria-label="Logout"]');
    await expect(page).toHaveURL('/login');
  });

  test('should prevent unauthorized access to the dashboard', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page).toHaveURL('/login');
  });
});