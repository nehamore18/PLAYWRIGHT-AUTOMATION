 const {test,expect,request}= require('@playwright/test');
 const loginpayload={userEmail:"moreneha1891@gmail.com",userPassword:"Harshada@12"};
 const orderCreatepayload={orders:[{country:"cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};
 let token;
 let orderId;

 test.beforeAll(async()=>
{
   const apiContext= await request.newContext();
   const loginResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
       data:loginpayload
    })
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson=await loginResponse.json();
    token=loginResponseJson.token;
    console.log(token);

    
    const orderResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
             data:orderCreatepayload,
             headers:{
                       'Authorization':token,
                       'Content-Type':'application/json',
                    }
        })
    const orderResponseJson=await orderResponse.json();
    console.log(orderResponseJson);
    orderId=orderResponseJson.orders[0];

});


test('client playwright testone',async({page})=>
{

  page.addInitScript(value=>
  {
    window.localStorage.setItem('token',value);
  },token);



    const productName="ZARA COAT 3";
    await page.goto('https://rahulshettyacademy.com/client');
    
       await page.locator("button[routerlink*='myorders']").click();
       await page.locator("tbody").waitFor();
       const rows= await page.locator("tbody tr").count();
       console.log(rows);
       for(let i=0;i<rows;i++)
      {       
          if(await page.locator("tbody tr").nth(i).locator("th").textContent()===orderId)
          {
            await page.locator("tbody tr").nth(i).locator("button").first().click();
            break;
          }
       }
      const orderDeatils=await page.locator(".col-text").textContent();
     expect (orderId.includes(orderDeatils)).toBeTruthy();
});

