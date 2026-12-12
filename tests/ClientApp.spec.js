const {test,expect}= require('@playwright/test'); 

test('client playwright test',async({page})=>
{
    const productName="ZARA COAT 3";
    const email="moreneha1891@gmail.com";
    const userName=page.locator("#userEmail");
    const password=page.locator("#userPassword");
    const signInBtn=page.locator("#login");
    const cardTitles=page.locator(".card-body h5");
    const products=page.locator(".card-body");
    const CartBtn=page.locator("button[routerlink*='cart']");
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await userName.fill(email);
    await password.fill('Harshada@12');
    await signInBtn.click();
   // console.log(await cardTitles.first().textContent());
   await page.waitForLoadState('networkidle');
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
     const orderDeatils=await page.locator(".col-text").textContent();
     expect (orderId.includes(orderDeatils)).toBeTruthy();
});

