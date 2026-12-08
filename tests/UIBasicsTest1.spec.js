const {test,expect}= require('@playwright/test'); 

test('Browser Context playwright test',async({browser})=>
{
    const context= await browser.newContext();
    const page=await context.newPage();
    const username=page.locator("#username");
    const password=page.locator("#password");
    const signInBtn=page.locator("#signInBtn");
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("#password").fill("Learning@");
    await page.locator("#signInBtn").click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText("Incorrect");
   // await page.username.fill("");
    await page.username.fill("rahulshettyacademy");
   // await page.username.fill("");
    await page.password.fill("Learning@830$3mK2");
    await page.signInBtn.click();
});

test('Page playwright test',async({page})=>
{
    
    await page.goto('https://google.com');
    console.log(await page.title());
    await expect(page).toHaveTitle('Google');

});