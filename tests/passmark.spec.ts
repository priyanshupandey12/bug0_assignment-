import { test, expect } from '@playwright/test';
import { runSteps, configure } from 'passmark';

configure({
  ai: {
    gateway: 'openrouter'
  }
});

const generateRandomString = () => Math.random().toString(36).substring(2, 10);

test('Test Case 2 with Passmark', async ({ page }) => {
  test.setTimeout(120_000); // AI needs more time

  // First, create an account using standard Playwright to ensure we have a "correct email and password"
  const name = 'Test User ' + generateRandomString();
  const email = `test_${generateRandomString()}@example.com`;
  const password = 'password123';

  await test.step('Setup: Create Account', async () => {
    await page.goto('https://automationexercise.com/signup');
    await page.locator('[data-qa="signup-name"]').fill(name);
    await page.locator('[data-qa="signup-email"]').fill(email);
    await page.locator('[data-qa="signup-button"]').click();
    await page.locator('#id_gender1').check();
    await page.locator('[data-qa="password"]').fill(password);
    await page.locator('[data-qa="days"]').selectOption('1');
    await page.locator('[data-qa="months"]').selectOption('1');
    await page.locator('[data-qa="years"]').selectOption('2000');
    await page.locator('[data-qa="first_name"]').fill('First');
    await page.locator('[data-qa="last_name"]').fill('Last');
    await page.locator('[data-qa="address"]').fill('123 Test St');
    await page.locator('[data-qa="country"]').selectOption('United States');
    await page.locator('[data-qa="state"]').fill('NY');
    await page.locator('[data-qa="city"]').fill('New York');
    await page.locator('[data-qa="zipcode"]').fill('10001');
    await page.locator('[data-qa="mobile_number"]').fill('1234567890');
    await page.locator('[data-qa="create-account"]').click();
    await page.locator('[data-qa="continue-button"]').click();
    await page.getByRole('link', { name: 'Logout' }).click();
  });

  // Now perform Test Case 2 using Passmark
  await runSteps({
    page,
    userFlow: "Test Case 2: Login User with correct email and password",
    steps: [
      { description: "Navigate to http://automationexercise.com" },
      { description: "Click on 'Signup / Login' button" },
      { description: "Enter email address in the login form", data: { value: email } },
      { description: "Enter password in the login form", data: { value: password } },
      { description: "Click the login button" },
      { description: "Click Delete Account button" }
    ],
    assertions: [
      { assertion: "The message 'ACCOUNT DELETED!' is visible" }
    ],
    test,
    expect
  });
});
