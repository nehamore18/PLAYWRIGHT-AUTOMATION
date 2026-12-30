const {test,expect}= require('@playwright/test'); 

test('@Web More Validations',async ({page})=>
{
   await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  //await page.goto("https://google.com");
   //await page.goBack();
   //await page.goForward();
   
   await expect(page.locator("#displayed-text")).toBeVisible();
   await page.locator("#hide-textbox").click();
   await expect(page.locator("#displayed-text")).toBeHidden();
   page.on('dialog',dialog=>dialog.accept());
   await page.locator("#confirmbtn").click();
   await page.locator("#mousehover").hover();
   const framesPage=page.frameLocator("#courses-iframe");
   await framesPage.locator("li a[href*='lifetime-access']:visible").click();
   await page.pause();
   const text=await framesPage.locator("div.text span").textContent();
  console.log(text);
   

}); 


test('Screenshot Comparison',async ({page})=>
{
   await page.goto("https://rahulshettyacademy.com/AutomationPractice/");   
   await expect(page.locator("#displayed-text")).toBeVisible();
   await page.locator('#displayed-text').screenshot({path:'partialScreenshot.png'});
   await page.locator("#hide-textbox").click();
   await page.screenshot({path:'Pagescreenshot.png'});
   await expect(page.locator("#displayed-text")).toBeHidden();
});  

test('Visual screenshot comparison',async({page})=>
{
  await page.goto("https://www.flightaware.com/");
  expect(await page.screenshot()).toMatchSnapshot('landing.png');

});
