 const {test,expect,request}= require('@playwright/test');
const {customtest} = require('../utlis/fixture');
 const loginpayload={userEmail:"moreneha1891@gmail.com",userPassword:"Harshada@12"};
 const orderCreatepayload={orders:[{country:"cuba",productOrderedId:"6960eac0c941646b7a8b3e68"}]};


 


customtest('@API Place the order',async({page,createOrder})=>
{

  page.addInitScript(value=>
  {
    window.localStorage.setItem('token',value);
  },createOrder.token);



    const productName="ZARA COAT 3";
    await page.goto('https://rahulshettyacademy.com/client');
    
       await page.locator("button[routerlink*='myorders']").click();
       await page.locator("tbody").waitFor();
       await page.locator("tbody tr").filter({hasText:createOrder.orderId})
       .getByRole("button",{name:"View"}).click();

       
      const orderDeatils=await page.locator(".col-text").textContent();
     expect (createOrder.orderId.includes(orderDeatils)).toBeTruthy();
});

