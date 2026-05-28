import { test, expect } from '@playwright/test';

const generateRandomString = () => Math.random().toString(36).substring(2, 10);

test.describe('Automation Exercise Top 5 Tests', () => {

  test('Test Case 1: Register User', async ({ page }) => {
    const randomName = 'Test User ' + generateRandomString();
    const randomEmail = `test_${generateRandomString()}@example.com`;

    await page.goto('https://automationexercise.com/');
    await expect(page.locator('body')).toBeVisible();
    
    await page.getByRole('link', { name: 'Signup / Login' }).click();
    await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();
    
    await page.locator('[data-qa="signup-name"]').fill(randomName);
    await page.locator('[data-qa="signup-email"]').fill(randomEmail);
    await page.locator('[data-qa="signup-button"]').click();
    
    await expect(page.getByText('ENTER ACCOUNT INFORMATION')).toBeVisible();
    
    await page.locator('#id_gender1').check();
    await page.locator('[data-qa="password"]').fill('password123');
    await page.locator('[data-qa="days"]').selectOption('1');
    await page.locator('[data-qa="months"]').selectOption('1');
    await page.locator('[data-qa="years"]').selectOption('2000');
    
    await page.locator('#newsletter').check();
    await page.locator('#optin').check();
    
    await page.locator('[data-qa="first_name"]').fill('First');
    await page.locator('[data-qa="last_name"]').fill('Last');
    await page.locator('[data-qa="company"]').fill('Company');
    await page.locator('[data-qa="address"]').fill('123 Test St');
    await page.locator('[data-qa="address2"]').fill('Apt 4');
    await page.locator('[data-qa="country"]').selectOption('United States');
    await page.locator('[data-qa="state"]').fill('NY');
    await page.locator('[data-qa="city"]').fill('New York');
    await page.locator('[data-qa="zipcode"]').fill('10001');
    await page.locator('[data-qa="mobile_number"]').fill('1234567890');
    
    await page.locator('[data-qa="create-account"]').click();
    await expect(page.getByText('ACCOUNT CREATED!')).toBeVisible();
    
    await page.locator('[data-qa="continue-button"]').click();
    
    // Ad blocker might intercept here, wait for 'Logged in as'
    await expect(page.getByText(`Logged in as ${randomName}`)).toBeVisible();
    
    await page.getByRole('link', { name: 'Delete Account' }).click();
    await expect(page.getByText('ACCOUNT DELETED!')).toBeVisible();
    await page.locator('[data-qa="continue-button"]').click();
  });

  // Helper to create a user for tests 2, 4, 5
  async function createAccount(page, name, email, password) {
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
  }

  test('Test Case 2: Login User with correct email and password', async ({ page }) => {
    const name = 'Test User ' + generateRandomString();
    const email = `test_${generateRandomString()}@example.com`;
    const password = 'password123';
    await createAccount(page, name, email, password);

    await page.goto('https://automationexercise.com/');
    await expect(page.locator('body')).toBeVisible();
    
    await page.getByRole('link', { name: 'Signup / Login' }).click();
    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
    
    await page.locator('[data-qa="login-email"]').fill(email);
    await page.locator('[data-qa="login-password"]').fill(password);
    await page.locator('[data-qa="login-button"]').click();
    
    await expect(page.getByText(`Logged in as ${name}`)).toBeVisible();
    
    await page.getByRole('link', { name: 'Delete Account' }).click();
    await expect(page.getByText('ACCOUNT DELETED!')).toBeVisible();
  });

  test('Test Case 3: Login User with incorrect email and password', async ({ page }) => {
    await page.goto('https://automationexercise.com/');
    await expect(page.locator('body')).toBeVisible();
    
    await page.getByRole('link', { name: 'Signup / Login' }).click();
    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
    
    await page.locator('[data-qa="login-email"]').fill('incorrect_email_999@example.com');
    await page.locator('[data-qa="login-password"]').fill('wrongpassword');
    await page.locator('[data-qa="login-button"]').click();
    
    await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
  });

  test('Test Case 4: Logout User', async ({ page }) => {
    const name = 'Test User ' + generateRandomString();
    const email = `test_${generateRandomString()}@example.com`;
    const password = 'password123';
    await createAccount(page, name, email, password);

    await page.goto('https://automationexercise.com/');
    await expect(page.locator('body')).toBeVisible();
    
    await page.getByRole('link', { name: 'Signup / Login' }).click();
    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
    
    await page.locator('[data-qa="login-email"]').fill(email);
    await page.locator('[data-qa="login-password"]').fill(password);
    await page.locator('[data-qa="login-button"]').click();
    
    await expect(page.getByText(`Logged in as ${name}`)).toBeVisible();
    
    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page.url()).toContain('/login');
  });

  test('Test Case 5: Register User with existing email', async ({ page }) => {
    const name = 'Test User ' + generateRandomString();
    const email = `test_${generateRandomString()}@example.com`;
    const password = 'password123';
    await createAccount(page, name, email, password);

    await page.goto('https://automationexercise.com/');
    await expect(page.locator('body')).toBeVisible();
    
    await page.getByRole('link', { name: 'Signup / Login' }).click();
    await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();
    
    await page.locator('[data-qa="signup-name"]').fill(name);
    await page.locator('[data-qa="signup-email"]').fill(email);
    await page.locator('[data-qa="signup-button"]').click();
    
    await expect(page.getByText('Email Address already exist!')).toBeVisible();
  });

});
