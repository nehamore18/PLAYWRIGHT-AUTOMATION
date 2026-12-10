const {test,expect}= require('@playwright/test');
let webContext; 

test.beforeAll(async({browser})=>
{
    const context=await browser.newContext();
    const page= await context.newPage();
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator("#userEmail").fill("moreneha1891@gmail.com")
    await page.locator("#userPassword").fill("Harshada@12");
    await page.locator("#login").click();
       await page.waitForLoadState('networkidle');
    await context.storageState({path:'state.json'});
    webContext=await browser.newContext({storageState:'state.json'});
})

test('client playwright test',async({})=>
{
    const productName="ZARA COAT 3";
    const page= await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    const cardTitles=page.locator(".card-body h5");
    const products=page.locator(".card-body");
    const CartBtn=page.locator("button[routerlink*='cart']");
  
   // console.log(await cardTitles.first().textContent());

   await page.locator(".card-body h5").first().waitFor();
    const allCardTitles=await cardTitles.allTextContents();
    console.log(allCardTitles);
    const count=await products.count();
    for(let i=0;i<count;i++)
    {
        if(await products.nth(i).locator("b").textContent()==productName)
        {
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await CartBtn.click();
    await page.locator("div li").first().waitFor();
    const bool=await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click();
    await page.locator("input[placeholder*='Country']").pressSequentially("ind");
    const dropdown=await page.locator("section.ta-results");
    await dropdown.waitFor();
    const optionsCount=await dropdown.locator("button").count();
    for(let i=0;i<optionsCount;i++)
    {
       const text =await dropdown.locator("button").nth(i).textContent();
       if(text===" India")
       {
        await dropdown.locator("button").nth(i).click();
        break;
       }
    }
       await expect(page.locator("div.user__name [type='text']").first()).toHaveText(email);
       await page.locator(".action__submit").click();
       await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
       const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
       console.log(orderId);

       await page.locator("button[routerlink*='myorders']").click();
       await page.locator("tbody").waitFor();
       const rows= await page.locator("tbody tr").count();
       console.log(rows);
       for(let i=0;i<rows;i++)
      {       
          if(await page.locator("tbody tr").nth(i).locator("th").textContent()===orderId);
          {
            await page.locator("tbody tr").nth(i).locator("button").first().click();
            break;
          }
       }
     await page.pause();
});

