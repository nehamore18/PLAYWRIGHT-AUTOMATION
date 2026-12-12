const {customtest}=require("../utlis/fixture.js");
const fakePayLoad={data:[],message:"No Orders"};



customtest('Network response intercept',async({authenicatedPage})=>
{
  await authenicatedPage.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async route => {
      const response = await route.fetch();
      await route.fulfill({ response, json: fakePayLoad });
    }
  );
const responsePromise = authenicatedPage.waitForResponse(response =>
  response.url().includes("/api/ecom/order/get-orders-for-customer/")
);

await authenicatedPage.locator("button[routerlink*='myorders']").click();
await responsePromise;
   

    console.log(await authenicatedPage.locator(".mt-4").textContent());

  });  //browser 
