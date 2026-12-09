import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('signs in with a known account', async ({ page }) => {
  await page.getByLabel('Email').fill('taylor@acme.test');
  await page.getByLabel('Password').fill('Correct1');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page.getByRole('status')).toHaveText(
    'Signed in as taylor@acme.test.',
  );
});

test('rejects an unknown email address', async ({ page }) => {
  await page.getByLabel('Email').fill('nobody@acme.test');
  await page.getByLabel('Password').fill('Correct1');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page.getByRole('status')).toHaveText(
    'We do not recognise that email address.',
  );
});

test('asks for both fields when one is empty', async ({ page }) => {
  await page.getByLabel('Email').fill('taylor@acme.test');
  await page.getByLabel('Password').fill('');
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page.getByRole('status')).toHaveText(
    'Enter both an email address and a password.',
  );
});
