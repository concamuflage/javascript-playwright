import { test, expect } from '@playwright/test';

//Difference between frameLocator() and frame():
//page.frame() is eager. It immediately searches among the frames currently attached to the page. There is not await because it doesn't wait. If the frame isn't there yet, it will just simply return null.
//On the other hand, frameLocator() returns a locator. It participates in Playwirght's Locator engine (lazy evaluation + retrability + auto-waiting)

//use frameLocator()
test('handle iframe using frameLocator', async ({ page }) => {
  await page.goto('http://webdriveruniversity.com/IFrame/index.html');
  const frame = page.frameLocator('#frame'); //return a FrameLocator object, reocmmended way to handle frame

//   await page.frameLocator('frame').locator('#button-find-out-more').click();

  await expect(frame.locator('#button-find-out-more')).toBeVisible();

  await frame.locator('#button-find-out-more').click();

  await expect(frame.locator('.modal-title')).toContainText('Welcome to webdriveruniversity.com');
  await console.log("There is text: " + frame.locator('.modal-title').textContent);

  await frame.getByText('Close').evaluate((el: HTMLElement) => {
    el.click();
  });
});


//use frame()
test("Interact with frames", async({page}) => {
    await page.goto("https://letcode.in/frame");

    const allframes = page.frames();
    console.log("Number of frames: " + allframes.length);

    const myFrame = page.frame("firstFr");  //return a Frame object
    // page.frame("firstFr").click();

    await myFrame?.fill("input[name='fname']", "Paul") //need to handle the null situation
    await myFrame?.fill("input[name='lname']", "Smith")
})