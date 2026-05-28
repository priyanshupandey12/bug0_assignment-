# Automation Exercise - Playwright & Passmark

This repository contains the automated tests for the top 5 test cases from [Automation Exercise](https://automationexercise.com/test_cases).

## Test Cases Automated

1. Register User
2. Login User with correct email and password
3. Login User with incorrect email and password
4. Logout User
5. Register User with existing email

## Playwright Tests

The tests are written in Playwright and can be run using the following command:

```bash
pnpm dlx playwright test tests/automation-exercise.spec.ts --project=chromium
```

### Test Results

Below is the screenshot showing that all 5 tests passed successfully:

![Playwright Tests Passed](public/assets/bug0.png)

## AI Automation with Passmark

Test Case 2 has also been automated using Bug0's open-source AI library, **Passmark**, allowing natural language execution.

To run the Passmark test, ensure you have an `.env` file with your `OPENROUTER_API_KEY`:

```bash
OPENROUTER_API_KEY=your_api_key_here
```

Then run the Passmark test:

```bash
pnpm dlx playwright test tests/passmark.spec.ts --project=chromium
```
