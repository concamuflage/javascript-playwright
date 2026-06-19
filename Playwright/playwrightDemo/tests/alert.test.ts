import {expect, test} from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto('http://www.webdriveruniversity.com/Popup-Alerts/index.html');
});


test('handle alert popup', async ({ page }) => {
  await page.on('dialog', async dialog => {
    console.log(dialog.type()); // alert
    console.log(dialog.message());

    await dialog.accept();
  });

  await page.locator('#button1').click();
  await page.waitForTimeout(3000)
});


test('accept confirm dialog', async ({ page }) => {
  page.on('dialog', async dialog => {
    expect(dialog.type()).toBe('confirm');

    await dialog.accept();
  });

  await page.locator('#button4').click();

  await expect(
    page.locator('#confirm-alert-text')
  ).toContainText('You pressed OK!');
});


test('dismiss confirm dialog', async ({ page }) => {
  page.on('dialog', async dialog => {
    expect(dialog.type()).toBe('confirm');

    await dialog.dismiss();
  });

  await page.locator('#button4').click();

  await expect(
    page.locator('#confirm-alert-text')
  ).toContainText('You pressed Cancel!');
});