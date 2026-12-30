const {test,expect}= require('@playwright/test'); 

test('@Web Browser Context playwright test',async({browser})=>
{
    const context= await browser.newContext();
    const page=await context.newPage();
    const username=page.locator("#username");
    const password=page.locator("#password");
    const signInBtn=page.locator("#signInBtn");
    const dropdown=page.locator("select.form-control");
    const userRadioBtn=page.locator("input[value='user']");
    const documentLink=page.locator("a[href*='documents-request']");
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());
    await username.fill("rahulshettyacademy");
   // await page.username.fill("");
    await password.fill("Learning@830$3mK2");
    await userRadioBtn.click();
    await page.locator("#okayBtn").click()
   await expect(userRadioBtn).toBeChecked();
   await dropdown.selectOption("consult");
   await page.locator("#terms").click();
   await expect(page.locator("#terms")).toBeChecked();
   await page.locator("#terms").uncheck();
   expect(await page.locator("#terms").isChecked()).toBeFalsy();
   await expect(documentLink).toHaveAttribute("class","blinkingText");
   await documentLink.click();
    //await signInBtn.click();
    
});
