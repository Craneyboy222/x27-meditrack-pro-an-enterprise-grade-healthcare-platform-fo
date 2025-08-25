import { test, expect } from '@playwright/test';

test.describe('End-to-End Database Tests', () => {
  test('User can log in and view dashboard', async ({ page }) => {
    await page.goto('http://localhost:3000/login');
    await page.fill('input[name="email"]', 'johndoe@example.com');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');

    await expect(page).toHaveURL('http://localhost:3000/dashboard');
    await expect(page.locator('h1')).toContainText('Welcome Dr. John Doe');
  });

  test('Patient can schedule an appointment', async ({ page }) => {
    await page.goto('http://localhost:3000/appointments');
    await page.click('button#new-appointment');
    await page.selectOption('select#doctor', 'Dr. John Doe');
    await page.fill('input#date', new Date().toISOString());
    await page.click('button#save-appointment');

    await expect(page.locator('table#appointments')).toContainText('Dr. John Doe');
  });
});