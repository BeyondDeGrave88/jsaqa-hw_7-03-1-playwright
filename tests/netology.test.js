import { test, expect } from '@playwright/test';

const userData = require('../user');

test('Should enter with valid data', async ({ page }) => {
  await page.goto('https://netology.ru/');
  await page.getByRole('link', { name: 'Войти' }).click();
  await expect(page.getByText('Войти по почте')).toBeVisible();
  await page.getByText('Войти по почте').click();
  await page.getByRole('textbox', { name: 'Email' }).fill(userData.email);
  await page.getByRole('textbox', { name: 'Пароль' }).fill(userData.password);
  await page.getByTestId('login-submit-btn').click();
  await Promise.any([page.waitForSelector('text=SmartCaptcha'), page.waitForSelector('text=Моё обучение')]);
});

test('Should not enter with invalid data', async ({ page }) => {
  await page.goto('https://netology.ru/');
  await page.getByRole('link', { name: 'Войти' }).click();
  await expect(page.getByText('Войти по почте')).toBeVisible();
  await page.getByText('Войти по почте').click();
  await page.getByRole('textbox', { name: 'Email' }).fill(userData.wrongEmail);
  await page.getByRole('textbox', { name: 'Пароль' }).fill(userData.password);
  await page.getByTestId('login-submit-btn').click();
  await page.getByText('Неверный email').shouldBeVisible;
});
