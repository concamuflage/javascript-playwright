import { test, expect } from '@playwright/test';


//handle single window
test('handle single window', async ({ page }) => {
  await page.goto('https://manojkumar4636.github.io/Selenium_Practice_Hub/home.html');

  await page.getByText("Window").click();

  console.log(page.url());

  const [newWindow] = await Promise.all([
    page.waitForEvent("popup"),
    page.locator("#home").click()
  ])

  console.log(newWindow.url());
});


//handle multiple windows
test('handle multiple windows', async ({ page }) => {
  await page.goto('https://manojkumar4636.github.io/Selenium_Practice_Hub/home.html');

  await page.getByText("Window").click();


  const [multiPage] = await Promise.all([
    page.waitForEvent("popup"),
    page.locator("'Open Multiple Windows'").click()
  ])

  await multiPage.waitForLoadState();

  const pages = multiPage.context().pages();
  console.log("number of windows: " + pages.length);

  pages.forEach(page => {
    console.log(page.url())
  })
});