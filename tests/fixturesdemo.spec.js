const {expect,request}= require('@playwright/test');
const {customtest}=require("../utlis/fixture.js");

customtest('Fixture test', async({authenicatedPage,createOrder,testDataOrder})=>
{
  await authenicatedPage.goto("https://rahulshettyacademy.com/client");
  await authenicatedPage.locator("button[routerlink*='myorders']").click();
  await authenicatedPage.locator("tbody").waitFor(); 
  await expect(authenicatedPage.getByText(createOrder.orderId)).toBeVisible();
  console.log(testDataOrder.productName);
});
//login into applictaion-create order-and verify the order is created from the historypage.
