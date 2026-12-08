const {test}= require('@playwright/test'); 

test('childWindows playwright test',async({browser})=>
{
    const context= await browser.newContext();
    const page=await context.newPage();
    page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const documentLink=page.locator("a[href*='documents-request']");
    const username=page.locator("#username");
    const [newPage]=await Promise.all([
    context.waitForEvent('page'),
    documentLink.click(),
    ])
    const text=await newPage.locator(".red").textContent();
    const arraytext=text.split("@");
    const domain =arraytext[1].split(" ")[0];
    console.log(domain);
    await username.fill(domain);
    console.log(await page.locator("#username").inputValue());


});