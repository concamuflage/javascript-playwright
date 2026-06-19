import {expect, test} from "@playwright/test"


test.beforeEach(async ({ page }) => {
  await page.goto('http://www.webdriveruniversity.com/Dropdown-Checkboxes-RadioButtons/index.html');
});


//Dropdown
test('handle dropdowns', async ({ page }) => {
  //select by value
  await page.locator('#dropdowm-menu-1').selectOption('python');   
  await expect(page.locator('#dropdowm-menu-1')).toHaveValue('python');

  //select by label
  await page.locator('#dropdowm-menu-2').selectOption({ label: 'JUnit' });
  await expect(page.locator('#dropdowm-menu-2')).toHaveValue('junit');

  //select by index
  await page.locator('#dropdowm-menu-3').selectOption({ index: 2 });
  await expect(page.locator('#dropdowm-menu-3')).toHaveValue('javascript');

  await page.waitForTimeout(3000);
});


//Checkboxes
test('handle checkboxes', async ({ page }) => {
  const option1 = page.locator('input[value="option-1"]');
  const option3 = page.locator('input[value="option-3"]');

  await option1.check();
  await expect(option1).toBeChecked();

  await option3.uncheck();
  await expect(option3).not.toBeChecked();

  await page.waitForTimeout(3000);
});


//Radio buttons
test('handle radio buttons', async ({ page }) => {
  const greenRadio = page.locator('input[value="green"]');
  const blueRadio = page.locator('input[value="blue"]');

  await greenRadio.check();
  await expect(greenRadio).toBeChecked();
  await expect(blueRadio).not.toBeChecked();

  await page.waitForTimeout(3000);

  await blueRadio.check();
  await expect(blueRadio).toBeChecked();
  await expect(greenRadio).not.toBeChecked();

  await page.waitForTimeout(3000);
});