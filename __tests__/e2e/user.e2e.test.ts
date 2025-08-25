import { test, expect } from '@playwright/test';

test.describe('User Management End-to-End Tests', () => {
  test('should create a new patient record', async ({ page }) => {
    // Login as admin
    await page.goto('/login');
    await page.fill('input[name="email"]', 'admin@example.com');
    await page.fill('input[name="password"]', 'securepassword');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');

    // Navigate to user management
    await page.click('nav >> text=Patients');
    await page.click('button[aria-label="Add Patient"]');

    // Fill out patient form
    await page.fill('input[name="firstName"]', 'John');
    await page.fill('input[name="lastName"]', 'Doe');
    await page.fill('input[name="dob"]', '1980-01-01');
    await page.click('button[type="submit"]');

    // Verify patient creation
    await expect(page).toHaveText('Patient added successfully');
  });
});